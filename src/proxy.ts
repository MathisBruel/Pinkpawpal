import { NextResponse, type NextRequest } from 'next/server'

const LOCALES = ['fr', 'en', 'it', 'es', 'de'] as const
const DEFAULT = 'fr'

/** Langue préférée du navigateur parmi les 5 du site (français par défaut). */
function preferredLocale(header: string | null): string {
  if (!header) return DEFAULT
  const ranked = header
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=')
      return { lang: tag.toLowerCase().slice(0, 2), q: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)
  return ranked.find((r) => (LOCALES as readonly string[]).includes(r.lang))?.lang ?? DEFAULT
}

const hosts = (list: string | undefined) => (list ?? '').split(',').map((h) => h.trim().toLowerCase()).filter(Boolean)

/** Autres domaines de la marque (.env) : vers la même page, ou vers l’accueil d’une langue. */
function otherDomainTarget(request: NextRequest): string | null {
  const site = process.env.SITE_URL?.replace(/\/$/, '')
  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').split(':')[0].toLowerCase()
  if (!site || !host || host === new URL(site).hostname) return null
  if (hosts(process.env.SITE_ALIASES).includes(host)) return site + request.nextUrl.pathname + request.nextUrl.search
  const locale = LOCALES.find((l) => hosts(process.env[`DOMAINS_${l.toUpperCase()}`]).includes(host))
  return locale ? `${site}/${locale}/` : null
}

/** Fichiers (robots.txt, sitemaps, llms.txt, images…) : ni mot de passe, ni en-tête noindex. */
const FILES = /^\/(favicon\.ico|robots\.txt|sitemap|llms)|\.[a-z0-9]+\/?$/

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const target = otherDomainTarget(request)
  if (target) return NextResponse.redirect(target, 301)
  if (FILES.test(pathname)) return NextResponse.next()

  // Préproduction : protégée par mot de passe (Basic Auth) si PREVIEW_PASSWORD est défini.
  const password = process.env.PREVIEW_PASSWORD
  if (password && process.env.SITE_ENV !== 'production') {
    const auth = request.headers.get('authorization')
    const expected = 'Basic ' + btoa(`${process.env.PREVIEW_USER || 'preprod'}:${password}`)
    if (auth !== expected) {
      return new NextResponse('Authentification requise', {
        status: 401,
        headers: { 'WWW-Authenticate': 'Basic realm="Preproduction PinkPawPal"' },
      })
    }
  }

  // Racine : 302 vers la langue du navigateur.
  if (pathname === '/') {
    const url = request.nextUrl.clone()
    url.pathname = `/${preferredLocale(request.headers.get('accept-language'))}/`
    const res = NextResponse.redirect(url, 302)
    res.headers.set('Vary', 'Accept-Language')
    return res
  }

  const res = NextResponse.next()
  if (process.env.SITE_ENV !== 'production') res.headers.set('X-Robots-Tag', 'noindex, nofollow')
  return res
}

export const config = {
  // Tout sauf le back-office, l’API et les fichiers Next.js.
  matcher: ['/((?!admin|api|_next).*)'],
}
