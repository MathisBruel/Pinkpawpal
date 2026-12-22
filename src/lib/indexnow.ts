import type { Payload } from 'payload'

/**
 * Notifie IndexNow (Bing, Yandex, Seznam…) qu’une URL a changé. Production uniquement.
 * Clé : Réglages du site → Robots et IA, ou variable INDEXNOW_KEY.
 */
export async function pingIndexNow(payload: Payload, urls: string[]) {
  if (process.env.SITE_ENV !== 'production' || !urls.length) return
  const site = (process.env.SITE_URL || '').replace(/\/$/, '')
  if (!site) return
  try {
    const settings = await payload.findGlobal({ slug: 'site-settings', depth: 0 })
    const key = settings?.indexNowKey || process.env.INDEXNOW_KEY
    if (!key) return
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: new URL(site).host,
        key,
        keyLocation: `${site}/indexnow-key.txt`,
        urlList: urls.map((u) => (u.startsWith('http') ? u : site + u)),
      }),
    })
    payload.logger.info(`IndexNow : ${urls.length} URL notifiée(s) (${res.status})`)
  } catch (err) {
    payload.logger.warn({ err }, 'IndexNow indisponible')
  }
}
