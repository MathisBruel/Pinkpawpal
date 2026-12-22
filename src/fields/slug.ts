import type { Field, FieldHook } from 'payload'
import { slugify } from '@/lib/slugify'

/**
 * Slug traduit (un par langue). Rempli automatiquement depuis `fromField` à la création
 * de la langue, puis librement modifiable. Tout changement crée une redirection 301
 * (voir hooks/slugRedirects.ts).
 */
export const slugField = (fromField = 'title'): Field => {
  const format: FieldHook = ({ value, siblingData, originalDoc }) => {
    if (typeof value === 'string' && value.trim()) return slugify(value)
    const source = siblingData?.[fromField] ?? originalDoc?.[fromField]
    return typeof source === 'string' && source.trim() ? slugify(source) : value
  }
  return {
    name: 'slug',
    label: 'Slug (adresse de la page)',
    type: 'text',
    localized: true,
    index: true,
    admin: {
      description:
        'Partie de l’adresse propre à cette langue, en minuscules et sans accents. Rempli automatiquement depuis le titre. Si vous le modifiez après publication, une redirection 301 est créée automatiquement.',
    },
    hooks: { beforeValidate: [format] },
    validate: (value: unknown) => {
      if (value == null || value === '') return true
      return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(String(value)) || 'Lettres minuscules, chiffres et tirets uniquement.'
    },
  }
}
