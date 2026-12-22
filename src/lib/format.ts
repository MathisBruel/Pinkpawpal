import type { Locale } from '@/i18n/locales'

const intlLocale: Record<Locale, string> = { fr: 'fr-FR', en: 'en-IE', it: 'it-IT', es: 'es-ES', de: 'de-DE' }

/** 21 → « 21,00 € » (format de la langue). */
export const formatPrice = (value: number | null | undefined, locale: Locale) =>
  value == null ? '' : new Intl.NumberFormat(intlLocale[locale], { style: 'currency', currency: 'EUR' }).format(value)

/** Date longue : « 12 décembre 2026 ». */
export const formatDate = (iso: string | null | undefined, locale: Locale) =>
  iso ? new Intl.DateTimeFormat(intlLocale[locale], { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso)) : ''

/** Remplace {n}, {amount}… dans un texte commun. */
export const fill = (text: string | null | undefined, values: Record<string, string | number>) =>
  (text ?? '').replace(/\{(\w+)\}/g, (_, k) => String(values[k] ?? ''))

/** Temps de lecture (200 mots / minute). */
export const readingMinutes = (text: string) => Math.max(1, Math.round(text.trim().split(/\s+/).length / 200))

/** Texte brut d’un état Lexical (temps de lecture, extraits). */
export const lexicalText = (state: unknown): string => {
  const out: string[] = []
  const walk = (node: unknown) => {
    if (!node || typeof node !== 'object') return
    const n = node as { text?: string; children?: unknown[]; root?: unknown }
    if (typeof n.text === 'string') out.push(n.text)
    if (n.root) walk(n.root)
    n.children?.forEach(walk)
  }
  walk(state)
  return out.join(' ')
}

/** Texte lisible d’une valeur quelconque (blocs d’article) : chaînes de contenu et texte Lexical. */
export const plainText = (value: unknown): string => {
  const out: string[] = []
  const skip = new Set(['id', 'blockType', 'blockName', 'type', 'format', 'mode', 'style', 'direction', 'tag', 'listType', 'url'])
  const walk = (v: unknown, key?: string) => {
    if (typeof v === 'string') {
      if (!key || !skip.has(key)) out.push(v)
    } else if (Array.isArray(v)) v.forEach((x) => walk(x))
    else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!skip.has(k)) walk(x, k)
  }
  walk(value)
  return out.join(' ')
}
