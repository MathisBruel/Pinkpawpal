import type { Locale } from '@/i18n/locales'
import { buildPath, routeSegments, type PageType, type RoutedCollection } from './routes'

export const siteUrl = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
export const absolute = (path: string) => `${siteUrl}${path}`

type SlugDoc =
  | { slug?: string | null; pageType?: string | null; _status?: string | null; translationStatus?: string | null }
  | number
  | null
  | undefined

/** Le document lié est-il en ligne (publié et « Validé ») ? Sinon, pas de lien (évite les 404). */
const isLive = (doc: Exclude<SlugDoc, number | null | undefined>) =>
  doc._status !== 'draft' && (doc.translationStatus == null || doc.translationStatus === 'validated')

/** Chemin public d’un document (relation peuplée). */
export const docPath = (collection: RoutedCollection, locale: Locale, doc: SlugDoc): string | null => {
  if (!doc || typeof doc === 'number' || !isLive(doc)) return null
  if (collection === 'pages') return buildPath('pages', locale, doc.slug, (doc.pageType ?? 'standard') as PageType)
  if (!doc.slug) return null
  return buildPath(collection, locale, doc.slug)
}

/** Lien de menu / de bloc (champ « link »). */
export type LinkValue = {
  type?: 'internal' | 'custom' | null
  url?: string | null
  label?: string | null
  reference?: { relationTo: string; value: SlugDoc } | null
}

export const linkHref = (link: LinkValue | null | undefined, locale: Locale): string | null => {
  if (!link) return null
  if (link.type === 'custom') return link.url || null
  const ref = link.reference
  if (!ref) return null
  return docPath(ref.relationTo as RoutedCollection, locale, ref.value)
}

/** Lien d’achat Pet Beauty Store, avec les paramètres UTM. */
export const buyUrl = (
  buyPath: string | null | undefined,
  locale: Locale,
  settings: { shopBaseUrl?: string | null; utmSource?: string | null; utmMedium?: string | null },
): string | null => {
  if (!buyPath) return null
  const base = (settings.shopBaseUrl || 'https://www.petbeautystore.com').replace(/\/$/, '')
  const url = new URL(base + buyPath)
  url.searchParams.set('utm_source', settings.utmSource || 'pinkpawpal-site')
  url.searchParams.set('utm_medium', settings.utmMedium || 'referral')
  url.searchParams.set('utm_campaign', locale)
  return url.toString()
}

export const searchSegment: Record<Locale, string> = {
  fr: 'recherche',
  en: 'search',
  it: 'ricerca',
  es: 'buscar',
  de: 'suche',
}

export { buildPath, routeSegments }
