import type { CollectionAfterChangeHook } from 'payload'
import { buildPath, type PageType, type RoutedCollection } from '@/lib/routes'
import { isLocale } from '@/i18n/locales'

/**
 * Changement de slug d’un contenu publié → redirection 301 de l’ancienne URL vers la nouvelle.
 * Évite les chaînes : les redirections qui pointaient vers l’ancienne URL sont mises à jour,
 * et une redirection qui partirait de la nouvelle URL est supprimée.
 */
export const slugRedirects =
  (collection: RoutedCollection): CollectionAfterChangeHook =>
  async ({ doc, previousDoc, req, operation }) => {
    if (operation !== 'update' || req.context?.skipSlugRedirects) return doc
    const locale = req.locale
    if (!isLocale(locale)) return doc
    if (doc._status && doc._status !== 'published') return doc
    if (previousDoc?._status && previousDoc._status !== 'published') return doc

    const oldPath = buildPath(collection, locale, previousDoc?.slug, previousDoc?.pageType as PageType)
    const newPath = buildPath(collection, locale, doc.slug, doc.pageType as PageType)
    if (!previousDoc?.slug || oldPath === newPath) return doc

    const { payload } = req
    // 1. Redirections qui menaient à l’ancienne URL → nouvelle URL (pas de chaîne).
    const pointing = await payload.find({
      collection: 'redirects',
      where: { 'to.url': { equals: oldPath } },
      limit: 500,
      depth: 0,
      req,
    })
    for (const r of pointing.docs) {
      await payload.update({
        collection: 'redirects',
        id: r.id,
        data: { to: { type: 'custom', url: newPath } },
        req,
      })
    }
    // 2. Pas de boucle : rien ne doit partir de la nouvelle URL.
    await payload.delete({ collection: 'redirects', where: { from: { equals: newPath } }, req })
    // 3. Ancienne → nouvelle.
    const existing = await payload.find({ collection: 'redirects', where: { from: { equals: oldPath } }, limit: 1, req })
    if (existing.docs[0]) {
      await payload.update({
        collection: 'redirects',
        id: existing.docs[0].id,
        data: { to: { type: 'custom', url: newPath }, type: '301' },
        req,
      })
    } else {
      await payload.create({
        collection: 'redirects',
        data: { from: oldPath, to: { type: 'custom', url: newPath }, type: '301' },
        req,
      })
    }
    payload.logger.info(`Redirection 301 créée : ${oldPath} → ${newPath}`)
    return doc
  }
