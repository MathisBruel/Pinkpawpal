import type { Metadata } from 'next'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import type { Site } from '@/components/site/context'
import {
  ArticleTemplate,
  AuthorTemplate,
  CategoryTemplate,
  PageTemplate,
  ProblemTemplate,
  ProductTemplate,
  SearchResults,
} from '@/components/site/templates'
import { isLocale, localeTags, locales, type Locale } from '@/i18n/locales'
import { getAllLiveSlugsUncached, getArticles, getFaqs, getGlobals, getPageByType, getRedirect } from '@/lib/data'
import { buildJsonLd, jsonLdScript, type Crumb } from '@/lib/jsonld'
import type { Media } from '@/payload-types'
import { alternatesFor, navKeyFor, resolve, type Resolved } from '@/lib/resolve'
import { buildPath, type PageType } from '@/lib/routes'
import { absolute, linkHref, searchSegment, type LinkValue } from '@/lib/urls'

type Params = { locale: string; slug?: string[] }
type Props = { params: Promise<Params> }

// Pages générées au build pour tout le contenu publié ; les nouvelles le sont à la première visite.
// dynamicParams : true par défaut (nouvelles pages générées à la première visite).

export async function generateStaticParams({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) return []
  const locale = params.locale
  const all = await getAllLiveSlugsUncached(locale)
  const toSegments = (path: string) => path.split('/').filter(Boolean).slice(1)
  const paths = [
    ...all.pages.map((p) => buildPath('pages', locale, p.slug, (p.pageType ?? 'standard') as PageType)),
    ...all.products.map((p) => buildPath('products', locale, p.slug)),
    ...all.problems.map((p) => buildPath('problems', locale, p.slug)),
    ...all.articles.map((p) => buildPath('articles', locale, p.slug)),
    ...all.authors.map((p) => buildPath('authors', locale, p.slug)),
    ...all.categories.map((p) => buildPath('article-categories', locale, p.slug)),
  ]
  if (all.pages.some((p) => p.pageType === 'home')) paths.push(`/${locale}/${searchSegment[locale]}/`)
  // Jamais de liste vide (voir le layout) : au minimum l’accueil, qui répondra 404 s’il n’existe pas.
  return paths.length ? paths.map((path) => ({ slug: toSegments(path) })) : [{ slug: [] }]
}

async function load(params: Promise<Params>) {
  const { locale, slug = [] } = await params
  if (!isLocale(locale)) notFound()
  const segments = slug.map((s) => decodeURIComponent(s))
  const resolved = await resolve(locale, segments)
  return { locale, segments, resolved }
}

async function buildSite(locale: Locale, resolved: Resolved): Promise<Site> {
  const [globals, alternates] = await Promise.all([getGlobals(locale), alternatesFor(resolved)])
  return { locale, ...globals, alternates, navKey: navKeyFor(resolved) }
}

/** Fil d’Ariane (JSON-LD), aligné sur le fil visible de chaque gabarit. */
async function crumbsFor(resolved: Resolved, locale: Locale, site: Site): Promise<Crumb[]> {
  const home: Crumb = { name: site.ui?.labels?.home || 'Accueil', path: `/${locale}/` }
  const own = site.alternates[locale]
  const index = async (type: 'products' | 'solutions' | 'articles'): Promise<Crumb[]> => {
    const page = await getPageByType(locale, type)
    return page ? [{ name: page.title ?? '', path: buildPath('pages', locale, page.slug, type) }] : []
  }
  switch (resolved.kind) {
    case 'page':
      return resolved.doc.pageType === 'home' ? [home] : [home, { name: resolved.doc.title ?? '', path: own }]
    case 'product':
      return [home, ...(await index('products')), { name: resolved.doc.name ?? '', path: own }]
    case 'problem':
      return [home, ...(await index('solutions')), { name: resolved.doc.label ?? '', path: own }]
    case 'article':
      return [home, ...(await index('articles')), { name: resolved.doc.title ?? '', path: own }]
    case 'category':
      return [home, ...(await index('articles')), { name: resolved.doc.name ?? '', path: own }]
    case 'author':
      return [home, { name: resolved.doc.name, path: own }]
    case 'search':
      return [home, { name: site.ui?.errors?.search || 'Rechercher', path: own }]
  }
}

/** Une catégorie sans article ne doit pas être indexée (contenu trop mince). */
async function isThin(resolved: Resolved, locale: Locale) {
  if (resolved.kind !== 'category') return false
  return (await getArticles(locale, resolved.doc.id)).length === 0
}

/** Titre, description et image de partage d’un contenu. */
function seoOf(resolved: Resolved) {
  if (resolved.kind === 'search') return { title: '', description: '', noindex: true }
  const doc = resolved.doc as {
    title?: string
    name?: string
    label?: string
    enBref?: string | null
    bio?: string | null
    description?: string | null
    meta?: {
      title?: string | null
      description?: string | null
      canonical?: string | null
      noindex?: boolean | null
      image?: Media | number | null
    } | null
  }
  const name = doc.title ?? doc.name ?? doc.label ?? ''
  const text = doc.enBref ?? doc.bio ?? (typeof doc.description === 'string' ? doc.description : '') ?? ''
  const description = doc.meta?.description || (text.length > 155 ? `${text.slice(0, 152).replace(/\s+\S*$/, '')}…` : text)
  const image = typeof doc.meta?.image === 'object' ? doc.meta?.image : null
  return { name, metaTitle: doc.meta?.title, description, canonical: doc.meta?.canonical, noindex: Boolean(doc.meta?.noindex), image }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, resolved } = await load(params)
  if (!resolved) return {}
  const [{ seo, settings }, alternates, thin] = await Promise.all([getGlobals(locale), alternatesFor(resolved), isThin(resolved, locale)])
  const s = seoOf(resolved)
  const indexable = process.env.SITE_ENV === 'production' && !s.noindex && !thin
  const verification = {
    ...(settings.gscVerification ? { google: settings.gscVerification } : {}),
    ...(settings.bingVerification ? { other: { 'msvalidate.01': settings.bingVerification } } : {}),
  }
  const template = resolved.kind === 'product' ? seo.productTitleTemplate || seo.titleTemplate : seo.titleTemplate
  const isHome = resolved.kind === 'page' && resolved.doc.pageType === 'home'

  if (resolved.kind === 'search') {
    return { title: `${(await getGlobals(locale)).ui?.errors?.search || 'Rechercher'} – ${seo.siteName}`, robots: { index: false, follow: true } }
  }

  // Titre ≤ 60 caractères : gabarit si ça tient, sinon le nom seul (coupé proprement).
  const fit = (t: string) => (t.length <= 60 ? t : `${t.slice(0, 59).replace(/\s+\S*$/, '')}…`)
  const templated = (template || '%s').replace('%s', s.name ?? '')
  const title = s.metaTitle || (isHome ? seo.siteName : templated.length <= 60 ? templated : fit(s.name ?? ''))
  const own = alternates[locale] ?? buildPath('pages', locale)
  const languages: Record<string, string> = {}
  for (const l of locales) if (alternates[l]) languages[localeTags[l].hreflang] = absolute(alternates[l]!)
  if (alternates.fr) languages['x-default'] = absolute(alternates.fr)
  // Image de partage : celle choisie dans l’onglet SEO, sinon une image 1200 × 630 générée.
  const shareImage = s.image?.url
    ? { url: absolute(s.image.sizes?.jpg1200?.url || s.image.url), alt: s.image.alt || title || '' }
    : { url: absolute(`/og${own}`), width: 1200, height: 630, alt: title || '' }

  return {
    title: { absolute: title ?? '' },
    description: s.description || seo.defaultDescription || undefined,
    alternates: { canonical: s.canonical || absolute(own), languages },
    robots: indexable ? { index: true, follow: true } : { index: false, follow: !thin ? false : true },
    verification,
    openGraph: {
      type: resolved.kind === 'article' ? 'article' : 'website',
      siteName: seo.siteName,
      locale: localeTags[locale].og,
      alternateLocale: locales.filter((l) => l !== locale && alternates[l]).map((l) => localeTags[l].og),
      title: title ?? undefined,
      description: s.description || undefined,
      url: absolute(own),
      images: [shareImage],
      ...(resolved.kind === 'article'
        ? { publishedTime: resolved.doc.publishedAt ?? undefined, modifiedTime: resolved.doc.dateModified ?? undefined }
        : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: title ?? undefined,
      description: s.description || undefined,
      images: [shareImage.url],
    },
  }
}

export default async function Page({ params }: Props) {
  const { locale, segments, resolved } = await load(params)

  if (!resolved) {
    // Ancienne adresse ? Redirection enregistrée dans le back-office (301 ou 302).
    const path = `/${[locale, ...segments].join('/')}/`
    const r = (await getRedirect(path)) ?? (await getRedirect(path.slice(0, -1)))
    if (r) {
      const target = linkHref(r.to as LinkValue, locale)
      if (target && target !== path) {
        if (r.type === '302') redirect(target)
        permanentRedirect(target)
      }
    }
    notFound()
  }

  const site = await buildSite(locale, resolved)
  let content: React.ReactNode
  switch (resolved.kind) {
    case 'page':
      content = <PageTemplate page={resolved.doc} site={site} />
      break
    case 'product':
      content = <ProductTemplate product={resolved.doc} site={site} productsPage={await getPageByType(locale, 'products')} />
      break
    case 'problem':
      content = <ProblemTemplate problem={resolved.doc} site={site} solutionsPage={await getPageByType(locale, 'solutions')} />
      break
    case 'article':
      content = <ArticleTemplate article={resolved.doc} site={site} articlesPage={await getPageByType(locale, 'articles')} />
      break
    case 'category':
      content = <CategoryTemplate category={resolved.doc} site={site} articlesPage={await getPageByType(locale, 'articles')} />
      break
    case 'author':
      content = <AuthorTemplate author={resolved.doc} site={site} />
      break
    case 'search':
      content = <SearchResults site={site} title={site.ui?.errors?.search || 'Rechercher'} />
      break
  }

  const isFaqPage = resolved.kind === 'page' && resolved.doc.schemaType === 'FAQPage'
  const jsonLd = buildJsonLd(
    resolved,
    site,
    site.alternates[locale] ?? `/${locale}/`,
    await crumbsFor(resolved, locale, site),
    isFaqPage ? await getFaqs(locale) : [],
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <Header site={site} />
      <main id="contenu" tabIndex={-1}>
        {content}
      </main>
      <Footer site={site} />
    </>
  )
}
