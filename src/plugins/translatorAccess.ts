import type { Config, Field, FieldAccess } from 'payload'
import { getRole, translatorCanEditLocale } from '@/access/roles'

/**
 * Applique la règle « traducteur » à tous les champs de toutes les collections et globals :
 * - champ traduit (localized) : modifiable si la langue en cours fait partie des langues du traducteur ;
 * - champ non traduit : jamais modifiable par un traducteur.
 * Les autres rôles ne sont pas concernés (l’accès existant du champ reste appliqué).
 */
const localizedUpdate: FieldAccess = ({ req }) => translatorCanEditLocale(req)
const sharedUpdate: FieldAccess = ({ req }) => getRole(req) !== 'translator'

const combine =
  (rule: FieldAccess, existing?: FieldAccess): FieldAccess =>
  async (args) =>
    (await rule(args)) && (existing ? await existing(args) : true)

const hasLocalizedDescendant = (fields: Field[]): boolean =>
  fields.some((f) => {
    if ('localized' in f && f.localized) return true
    if ('fields' in f && Array.isArray(f.fields)) return hasLocalizedDescendant(f.fields)
    if (f.type === 'tabs') return f.tabs.some((t) => hasLocalizedDescendant(t.fields))
    if (f.type === 'blocks') return (f.blocks ?? []).some((b) => hasLocalizedDescendant(b.fields))
    return false
  })

const walk = (fields: Field[], inLocalized: boolean): Field[] =>
  fields.map((field) => {
    const localized = inLocalized || ('localized' in field && Boolean(field.localized))

    // Conteneurs sans données propres : on descend.
    if (field.type === 'row' || field.type === 'collapsible') {
      return { ...field, fields: walk(field.fields, localized) }
    }
    if (field.type === 'tabs') {
      return { ...field, tabs: field.tabs.map((t) => ({ ...t, fields: walk(t.fields, localized) })) }
    }
    if (field.type === 'ui') return field

    // Conteneurs non traduits contenant des champs traduits : on laisse passer, la règle s’applique aux enfants.
    if (!localized && (field.type === 'group' || field.type === 'array' || field.type === 'blocks')) {
      const children = field.type === 'blocks' ? field.blocks.flatMap((b) => b.fields) : field.fields
      if (hasLocalizedDescendant(children)) {
        if (field.type === 'blocks') {
          return { ...field, blocks: field.blocks.map((b) => ({ ...b, fields: walk(b.fields, false) })) }
        }
        return { ...field, fields: walk(field.fields, false) }
      }
    }

    if (!('name' in field)) return field
    const rule = localized ? localizedUpdate : sharedUpdate
    const access = field.access ?? {}
    return {
      ...field,
      access: { ...access, create: combine(rule, access.create), update: combine(rule, access.update) },
    } as Field
  })

export const translatorAccessPlugin = (config: Config): Config => ({
  ...config,
  collections: config.collections?.map((c) => (c.slug === 'users' ? c : { ...c, fields: walk(c.fields, false) })),
  globals: config.globals?.map((g) => ({ ...g, fields: walk(g.fields, false) })),
})
