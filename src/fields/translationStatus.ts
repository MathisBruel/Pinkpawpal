import type { Field } from 'payload'

/**
 * Statut de traduction, par langue. Une page n’est servie et déclarée en hreflang
 * dans une langue que si ce statut vaut « Validé » ET que le contenu est publié.
 * Aucun repli sur le français.
 */
export const translationStatusField: Field = {
  name: 'translationStatus',
  label: 'Statut de la traduction (langue en cours)',
  type: 'select',
  localized: true,
  defaultValue: ({ locale }: { locale?: string }) => (locale === 'fr' ? 'validated' : 'todo'),
  options: [
    { label: 'À traduire', value: 'todo' },
    { label: 'Pré-traduit (à relire)', value: 'machine' },
    { label: 'Validé — en ligne dans cette langue', value: 'validated' },
  ],
  admin: {
    position: 'sidebar',
    description: 'Seules les langues « Validé » sont publiées et déclarées en hreflang.',
  },
}

type ValidateArgs = { data?: Record<string, unknown>; req?: { locale?: string | null } }

/** La langue en cours est-elle « Validé » ? (le français est validé par défaut) */
export const isLocaleValidated = (args: ValidateArgs) => {
  const status = args.data?.translationStatus
  if (status === undefined || status === null) return args.req?.locale === 'fr'
  return status === 'validated'
}

/**
 * Champ traduit obligatoire seulement pour une langue « Validé » : une langue encore
 * à traduire peut être enregistrée partiellement, sans bloquer les autres.
 */
export const requiredIfValidated =
  (label: string) =>
  (value: unknown, args: ValidateArgs): true | string => {
    const empty = value === undefined || value === null || (typeof value === 'string' && !value.trim())
    return empty && isLocaleValidated(args) ? `« ${label} » est obligatoire pour une langue validée.` : true
  }
