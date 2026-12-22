import type { CollectionAfterChangeHook, CollectionAfterDeleteHook, GlobalAfterChangeHook } from 'payload'
import { isLocale } from '@/i18n/locales'
import { pingIndexNow } from '@/lib/indexnow'
import { buildPath, type PageType, type RoutedCollection } from '@/lib/routes'

const routed = ['pages', 'products', 'problems', 'articles', 'authors', 'article-categories']

/**
 * Régénération à la publication (ISR à la demande). Les pages publiques utilisent des tags :
 * « collection:<slug> », « doc:<slug>:<id> », « global:<slug> », et « site » pour tout invalider
 * (menus, réglages…). Le sitemap, robots.txt et llms.txt utilisent aussi le tag « site ».
 */
const revalidate = async (tags: string[]) => {
  try {
    const { revalidateTag } = await import('next/cache')
    // expire: 0 : la visite suivante voit déjà la nouvelle version (pas de contenu périmé servi).
    for (const tag of tags) revalidateTag(tag, { expire: 0 })
  } catch {
    // Hors contexte Next.js (scripts, seed) : rien à faire.
  }
}

export const revalidateCollection =
  (slug: string): CollectionAfterChangeHook =>
  async ({ doc, previousDoc, req }) => {
    if (req.context?.disableRevalidate) return doc
    if (doc?._status === 'draft' && previousDoc?._status !== 'published') return doc
    await revalidate([`collection:${slug}`, `doc:${slug}:${doc.id}`, 'sitemap'])
    // Moteurs IndexNow : l’URL publiée de la langue en cours (si elle est en ligne).
    if (routed.includes(slug) && isLocale(req.locale) && doc?.slug !== undefined && doc?._status !== 'draft' && doc?.translationStatus === 'validated') {
      void pingIndexNow(req.payload, [buildPath(slug as RoutedCollection, req.locale, doc.slug, doc.pageType as PageType)])
    }
    return doc
  }

export const revalidateCollectionDelete =
  (slug: string): CollectionAfterDeleteHook =>
  async ({ doc, req }) => {
    if (req.context?.disableRevalidate) return doc
    await revalidate([`collection:${slug}`, `doc:${slug}:${doc.id}`, 'sitemap'])
    return doc
  }

export const revalidateGlobal: GlobalAfterChangeHook = async ({ doc, req }) => {
  if (req.context?.disableRevalidate) return doc
  await revalidate(['site'])
  return doc
}
