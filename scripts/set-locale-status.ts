/**
 * Change le statut de traduction de TOUS les contenus d’une langue, sans toucher aux textes :
 *   npm run locale:status -- --locale=it --status=validated   → la langue passe en ligne
 *   npm run locale:status -- --locale=it --status=machine     → retour en « Pré-traduit »
 */
import 'dotenv/config'
import { getPayload } from 'payload'
import config from '@payload-config'
import { isLocale } from '@/i18n/locales'

/* eslint-disable @typescript-eslint/no-explicit-any -- parcours générique des collections */
const arg = (n: string) => process.argv.find((a) => a.startsWith(`--${n}=`))?.split('=')[1]
const locale = arg('locale')
const status = arg('status')

async function main() {
  if (!isLocale(locale) || locale === 'fr') throw new Error('--locale=en|it|es|de requis')
  if (!['validated', 'machine', 'todo'].includes(status ?? '')) throw new Error('--status=validated|machine|todo requis')
  const payload = await getPayload({ config })
  const p = payload as any
  const collections = ['pages', 'products', 'problems', 'articles', 'faqs', 'authors', 'article-categories']
  for (const collection of collections) {
    const { docs } = await p.find({ collection, limit: 1000, depth: 0, locale, draft: true })
    for (const doc of docs) {
      const drafts = ['pages', 'products', 'problems', 'articles'].includes(collection)
      await p.update({
        collection,
        id: doc.id,
        locale,
        data: { translationStatus: status, ...(drafts ? { _status: 'published' } : {}) },
        context: { skipSlugRedirects: true },
      })
    }
    payload.logger.info(`${collection} : ${docs.length}`)
  }
  try {
    const url = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '') + '/api/revalidate/'
    await fetch(url, { method: 'POST', headers: { 'x-revalidate-secret': process.env.PAYLOAD_SECRET || '' } })
  } catch {
    /* site arrêté */
  }
  payload.logger.info(`[${locale}] statut : ${status}`)
  process.exit(0)
}

main().catch((err) => {
  console.error(err?.data?.errors ? JSON.stringify(err.data.errors, null, 2) : err)
  process.exit(1)
})
