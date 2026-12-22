import type { Field } from 'payload'
import { isLocaleValidated } from './translationStatus'

const countWords = (text: string) => text.trim().split(/\s+/).filter(Boolean).length

/**
 * Encadré « En bref » (AEO) : réponse autonome de 40 à 60 mots sous le H1.
 * Obligatoire pour publier (les brouillons peuvent être enregistrés sans).
 */
export const enBrefField = (overrides: Partial<{ name: string; label: string; description: string }> = {}): Field => ({
  name: overrides.name ?? 'enBref',
  label: overrides.label ?? 'En bref',
  type: 'textarea',
  localized: true,
  admin: {
    description:
      overrides.description ??
      'Réponse directe à la question du titre, 40 à 60 mots, compréhensible hors contexte. Obligatoire pour publier une langue validée.',
    rows: 4,
  },
  validate: (value: unknown, args: Parameters<typeof isLocaleValidated>[0]) => {
    if (!value || typeof value !== 'string') {
      return isLocaleValidated(args) ? 'Le champ « En bref » est obligatoire avant publication.' : true
    }
    const n = countWords(value)
    if (n < 40 || n > 60) return `« En bref » doit faire entre 40 et 60 mots (actuellement ${n}).`
    return true
  },
})
