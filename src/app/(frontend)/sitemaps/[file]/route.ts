import { isLocale, locales } from '@/i18n/locales'
import { sitemapTypes, sitemapXml, type SitemapType } from '@/lib/seoFiles'

export const dynamic = 'force-static'
export const dynamicParams = false

export function generateStaticParams() {
  return locales.flatMap((l) => sitemapTypes.map((t) => ({ file: `${l}-${t}.xml` })))
}

/** /sitemaps/fr-products.xml … un sitemap par langue et par type. */
export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params
  const m = file.match(/^([a-z]{2})-([a-z]+)\.xml$/)
  if (!m || !isLocale(m[1]) || !(sitemapTypes as readonly string[]).includes(m[2])) return new Response('Not found', { status: 404 })
  return new Response(await sitemapXml(m[1], m[2] as SitemapType), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
