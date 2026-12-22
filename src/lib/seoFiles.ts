import 'server-only'
import type { Media, Problem, Product } from '@/payload-types'
import { localeNames, localeTags, locales, type Locale } from '@/i18n/locales'
import { getAllLiveSlugs, getArticles, getGlobals, getLocalizedSlugs, getProblems, getProducts } from './data'
import { buildPath, type PageType, type RoutedCollection } from './routes'
import { absolute, buyUrl, docPath, siteUrl } from './urls'

/** Langues réellement publiées (accueil en ligne). */
export async function liveLocales(): Promise<Locale[]> {
  const out: Locale[] = []
  for (const l of locales) {
    const all = await getAllLiveSlugs(l)
    if (all.pages.some((p) => p.pageType === 'home')) out.push(l)
  }
  return out
}

export const sitemapTypes = ['pages', 'products', 'solutions', 'articles', 'images'] as const
export type SitemapType = (typeof sitemapTypes)[number]

const xml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

type Entry = { loc: string; lastmod?: string; alternates: Partial<Record<Locale, string>>; images?: { loc: string; title?: string }[] }

async function alternatesOf(collection: RoutedCollection, id: number) {
  const slugs = await getLocalizedSlugs(collection as never, id)
  const out: Partial<Record<Locale, string>> = {}
  for (const l of locales) {
    const s = slugs[l]
    if (!s) continue
    out[l] = absolute(
      collection === 'pages' ? buildPath('pages', l, s.slug, (s.pageType ?? 'standard') as PageType) : buildPath(collection, l, s.slug),
    )
  }
  return out
}

async function entries(locale: Locale, type: SitemapType): Promise<Entry[]> {
  const all = await getAllLiveSlugs(locale)
  const make = async (collection: RoutedCollection, docs: { id: number; updatedAt: string }[]): Promise<Entry[]> => {
    const list = await Promise.all(
      docs.map(async (d): Promise<Entry | null> => {
        const alternates = await alternatesOf(collection, d.id)
        return alternates[locale] ? { loc: alternates[locale]!, lastmod: d.updatedAt, alternates } : null
      }),
    )
    return list.filter((e): e is Entry => e !== null)
  }

  switch (type) {
    case 'pages':
      return make('pages', all.pages)
    case 'products':
      return make('products', all.products)
    case 'solutions':
      return make('problems', all.problems)
    case 'articles': {
      // Catégories sans article exclues (pages non indexées).
      const articles = await getArticles(locale)
      const usedCategories = new Set(articles.map((a) => (typeof a.category === 'object' ? a.category?.id : a.category)))
      return [
        ...(await make('articles', all.articles)),
        ...(await make('article-categories', all.categories.filter((c) => usedCategories.has(c.id)))),
        ...(await make('authors', all.authors)),
      ]
    }
    case 'images': {
      const products = await getProducts(locale)
      return products
        .map((p): Entry | null => {
          const path = docPath('products', locale, p)
          if (!path) return null
          const images = (p.gallery ?? [])
            .filter((m): m is Media => typeof m === 'object' && Boolean(m?.url))
            .map((m) => ({ loc: absolute(m.url!), title: m.alt }))
          return { loc: absolute(path), alternates: {}, images }
        })
        .filter((e): e is Entry => e !== null)
    }
  }
}

export async function sitemapXml(locale: Locale, type: SitemapType): Promise<string> {
  const list = await entries(locale, type)
  const body = list
    .map((e) => {
      const alts = Object.entries(e.alternates)
        .map(([l, href]) => `<xhtml:link rel="alternate" hreflang="${localeTags[l as Locale].hreflang}" href="${xml(href!)}"/>`)
        .concat(e.alternates.fr ? [`<xhtml:link rel="alternate" hreflang="x-default" href="${xml(e.alternates.fr)}"/>`] : [])
        .join('')
      const imgs = (e.images ?? [])
        .map((i) => `<image:image><image:loc>${xml(i.loc)}</image:loc>${i.title ? `<image:title>${xml(i.title)}</image:title>` : ''}</image:image>`)
        .join('')
      return `<url><loc>${xml(e.loc)}</loc>${e.lastmod ? `<lastmod>${e.lastmod.slice(0, 10)}</lastmod>` : ''}${alts}${imgs}</url>`
    })
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${body}
</urlset>`
}

export async function sitemapIndexXml(): Promise<string> {
  const live = await liveLocales()
  const items = live.flatMap((l) => sitemapTypes.map((t) => `<sitemap><loc>${siteUrl}/sitemaps/${l}-${t}.xml</loc></sitemap>`))
  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${items.join('\n')}
</sitemapindex>`
}

// ── robots.txt ──────────────────────────────────────────────────────────

/** Robots de recherche IA : toujours autorisés (citations dans les réponses). */
const aiSearchBots = ['OAI-SearchBot', 'ChatGPT-User', 'PerplexityBot', 'Perplexity-User', 'Claude-SearchBot', 'Claude-User']
/** Robots d’entraînement IA : selon le réglage du back-office. */
const aiTrainingBots = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'CCBot', 'Applebot-Extended', 'Meta-ExternalAgent']

export async function robotsTxt(): Promise<string> {
  if (process.env.SITE_ENV !== 'production') {
    return 'User-agent: *\nDisallow: /\n'
  }
  const { settings } = await getGlobals('fr')
  const lines = ['# PinkPawPal France — robots.txt (généré depuis le back-office)', '', 'User-agent: *', 'Allow: /', 'Disallow: /admin/', 'Disallow: /api/', '']
  for (const bot of aiSearchBots) lines.push(`User-agent: ${bot}`, 'Allow: /', '')
  for (const bot of aiTrainingBots) lines.push(`User-agent: ${bot}`, settings.allowAiTraining === false ? 'Disallow: /' : 'Allow: /', '')
  lines.push(`Sitemap: ${siteUrl}/sitemap.xml`)
  return lines.join('\n') + '\n'
}

// ── llms.txt ────────────────────────────────────────────────────────────

const firstSentence = (text?: string | null) => (text ?? '').split(/(?<=[.!?])\s/)[0]?.trim() ?? ''

export async function llmsTxt(full = false): Promise<string> {
  const { identity, settings } = await getGlobals('fr')
  const live = await liveLocales()
  const out: string[] = []
  out.push(`# PinkPawPal France`, '')
  out.push(`> ${identity.citableSentence}`, '')
  if (settings.llmsIntro) out.push(settings.llmsIntro, '')
  out.push('## Fiche d’identité', '')
  const facts: [string, string | null | undefined][] = [
    ['Marque', `${identity.brandName}${identity.alternateNames ? ` (aussi écrit ${identity.alternateNames})` : ''}`],
    ['Activité', identity.activity],
    ['Origine', identity.origin],
    ['Fondateurs', identity.foundersSummary],
    ['Chatterie', identity.cattery],
    ['Spécialité', identity.specialty],
    ['Distributeur exclusif en France', `${settings.companyName}, ${settings.street}, ${settings.postalCode} ${settings.city}, France`],
    ['Statut', identity.distributorStatus],
    ['Contact', `${settings.phone} · ${settings.email}`],
    ['Livraison', identity.delivery],
    ['Gamme en France', identity.rangeSummary],
    ['Prix', identity.priceRange],
    ['Numérotation', identity.numbering],
    ['Boutique', `${settings.shopBaseUrl}/fr/`],
  ]
  for (const [k, v] of facts) if (v) out.push(`- ${k} : ${v}`)
  out.push('')

  for (const locale of live) {
    const [all, products, problems, articles] = await Promise.all([
      getAllLiveSlugs(locale),
      getProducts(locale),
      getProblems(locale),
      getArticles(locale),
    ])
    out.push(`## ${localeNames[locale]} (${locale})`, '')
    out.push('### Pages', '')
    for (const p of all.pages) {
      const path = buildPath('pages', locale, p.slug, (p.pageType ?? 'standard') as PageType)
      out.push(`- [${path}](${absolute(path)})`)
    }
    out.push('', '### Problèmes et solutions', '')
    for (const pb of problems as Problem[]) {
      const path = docPath('problems', locale, pb)
      if (path) out.push(`- [${pb.title}](${absolute(path)}) : ${full ? pb.enBref : firstSentence(pb.enBref)}`)
    }
    out.push('', '### Produits', '')
    for (const p of products as Product[]) {
      const path = docPath('products', locale, p)
      if (!path) continue
      const price = p.fromPrice != null ? ` — dès ${p.fromPrice.toFixed(2).replace('.', ',')} €` : ''
      out.push(`- [${p.name} – ${p.rangeName}${p.number ? ` N°${p.number}` : ''}](${absolute(path)})${price} : ${full ? p.enBref : firstSentence(p.enBref)}`)
      if (full) {
        const buy = buyUrl(p.buyPath, locale, settings)
        if (buy) out.push(`  - Acheter : ${buy}`)
        if (p.actives) out.push(`  - Actifs : ${p.actives}`)
      }
    }
    out.push('', '### Conseils', '')
    for (const a of articles) {
      const path = docPath('articles', locale, a)
      if (path) out.push(`- [${a.title}](${absolute(path)}) : ${full ? a.enBref : firstSentence(a.enBref)}`)
    }
    out.push('')
  }
  if (!full) out.push(`Version détaillée : ${siteUrl}/llms-full.txt`)
  return out.join('\n') + '\n'
}
