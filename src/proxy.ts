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

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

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
  // Tout sauf le back-office, l’API, les fichiers Next.js et les fichiers statiques.
  matcher: ['/((?!admin|api|_next|favicon.ico|robots.txt|sitemap|llms|.*\\.[a-z0-9]+$).*)'],
}
