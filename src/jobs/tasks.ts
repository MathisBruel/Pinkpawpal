import type { TaskConfig } from 'payload'
import { PrestaShopClient } from '@/lib/prestashop'

/**
 * Synchronisation nocturne avec Pet Beauty Store.
 * - Prix : les écarts sont SIGNALÉS (champ « Écart de prix signalé »), jamais appliqués d’office.
 * - Disponibilité : mise à jour automatiquement (en stock / rupture), car elle alimente le JSON-LD.
 */
export const syncPricesTask: TaskConfig<'syncPrices'> = {
  slug: 'syncPrices',
  label: 'Vérification des prix Pet Beauty Store',
  schedule: [{ cron: '0 3 * * *', queue: 'nightly' }],
  retries: 1,
  outputSchema: [{ name: 'checked', type: 'number' }, { name: 'alerts', type: 'number' }],
  handler: async ({ req }) => {
    if (!process.env.PRESTASHOP_API_KEY) return { output: { checked: 0, alerts: 0 } }
    const client = new PrestaShopClient()
    const { docs } = await req.payload.find({ collection: 'products', limit: 100, depth: 0, locale: 'fr', req })
    let alerts = 0
    for (const product of docs) {
      try {
        const remote = await client.product(product.pbsId)
        const gaps: string[] = []
        const sizes = (product.sizes ?? []).map((size) => {
          const r = remote.sizes.find((s) => s.combinationId === size.combinationId)
          const remotePrice = r?.price ?? (remote.sizes.length ? undefined : remote.price)
          if (remotePrice != null && Math.abs(remotePrice - size.price) >= 0.01) {
            gaps.push(`${size.label} : site ${size.price.toFixed(2)} € / boutique ${remotePrice.toFixed(2)} €`)
          }
          return { ...size, available: r ? r.inStock : remote.inStock }
        })
        if (!remote.active) gaps.push('Produit désactivé sur Pet Beauty Store')
        const alert = gaps.join(' · ')
        if (alert) alerts++
        await req.payload.update({
          collection: 'products',
          id: product.id,
          locale: 'fr',
          data: {
            sizes,
            inStock: remote.inStock,
            priceSyncAlert: alert || '',
            priceCheckedAt: new Date().toISOString(),
          },
          context: { skipSlugRedirects: true },
          req,
        })
      } catch (err) {
        req.payload.logger.error({ err }, `Synchronisation du produit ${product.pbsId} impossible`)
      }
    }
    return { output: { checked: docs.length, alerts } }
  },
}
