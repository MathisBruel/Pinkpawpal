export const locales = ['fr', 'en', 'it', 'es', 'de'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'fr'

/** Nom de la langue en toutes lettres (sélecteur de langue, lecteurs d’écran). */
export const localeNames: Record<Locale, string> = {
  fr: 'Français',
  en: 'English',
  it: 'Italiano',
  es: 'Español',
  de: 'Deutsch',
}

/** Code hreflang / Open Graph. */
export const localeTags: Record<Locale, { hreflang: string; og: string }> = {
  fr: { hreflang: 'fr', og: 'fr_FR' },
  en: { hreflang: 'en', og: 'en_GB' },
  it: { hreflang: 'it', og: 'it_IT' },
  es: { hreflang: 'es', og: 'es_ES' },
  de: { hreflang: 'de', og: 'de_DE' },
}

export const isLocale = (value: unknown): value is Locale =>
  typeof value === 'string' && (locales as readonly string[]).includes(value)
