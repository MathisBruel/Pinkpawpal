import { ImageResponse } from 'next/og'
import { isLocale } from '@/i18n/locales'
import { resolve } from '@/lib/resolve'
import { getGlobals } from '@/lib/data'

/**
 * Image de partage générée (1200 × 630) pour les pages sans image choisie dans l’onglet SEO.
 * /og/fr/produits/<slug>/ → visuel aux couleurs du site avec le titre de la page.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params
  const [locale, ...segments] = path.filter(Boolean)
  if (!isLocale(locale)) return new Response('Not found', { status: 404 })
  const resolved = await resolve(locale, segments)
  if (!resolved || resolved.kind === 'search') return new Response('Not found', { status: 404 })
  const { seo, identity } = await getGlobals(locale)

  const doc = resolved.doc as { title?: string | null; name?: string | null; label?: string | null; pageType?: string }
  const title = resolved.kind === 'page' && doc.pageType === 'home' ? identity.citableSentence : doc.title || doc.name || doc.label || ''

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#003A57',
          padding: '64px 72px',
          color: '#fff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{ width: 64, height: 6, background: '#A27224' }} />
          <div style={{ fontSize: 30, letterSpacing: 2, color: '#E3EDF2' }}>{seo.siteName || 'PinkPawPal France'}</div>
        </div>
        <div style={{ fontSize: title && title.length > 70 ? 52 : 64, fontWeight: 700, lineHeight: 1.15, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 26, color: '#E3EDF2' }}>
          <span>PinkPawPal · Pet Beauty Store</span>
          <span style={{ color: '#DE6C90' }}>●</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' },
    },
  )
}
