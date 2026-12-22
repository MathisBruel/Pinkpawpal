import { sitemapIndexXml } from '@/lib/seoFiles'

// Statique, régénéré à chaque publication (tags « sitemap » / « site »).
export const dynamic = 'force-static'

export async function GET() {
  return new Response(await sitemapIndexXml(), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } })
}
