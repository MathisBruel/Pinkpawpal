import 'server-only'
import type { Locale } from '@/i18n/locales'
import { locales } from '@/i18n/locales'
import type { Article, ArticleCategory, Author, Page, Problem, Product } from '@/payload-types'
import { getBySlug, getLocalizedSlugs, getPageByType } from './data'
import { buildPath, routeSegments, type PageType, type RoutedCollection } from './routes'
import { searchSegment } from './urls'

export type Resolved =
  | { kind: 'page'; doc: Page }
  | { kind: 'product'; doc: Product }
  | { kind: 'problem'; doc: Problem }
  | { kind: 'article'; doc: Article }
  | { kind: 'category'; doc: ArticleCategory }
  | { kind: 'author'; doc: Author }
  | { kind: 'search' }

const indexTypes: Record<string, PageType> = {}
for (const l of locales) {
  indexTypes[`${l}:${routeSegments.solutions[l]}`] = 'solutions'
  indexTypes[`${l}:${routeSegments.products[l]}`] = 'products'
  indexTypes[`${l}:${routeSegments.articles[l]}`] = 'articles'
}

/** Transforme les segments d’URL d’une langue en contenu publié, ou null (404). */
export async function resolve(locale: Locale, segments: string[]): Promise<Resolved | null> {
  const [a, b, c, ...rest] = segments
  if (rest.length) return null

  if (!a) {
    const doc = await getPageByType(locale, 'home')
    return doc ? { kind: 'page', doc } : null
  }
  if (!b) {
    // Recherche : seulement dans une langue publiée (accueil en ligne).
    if (a === searchSegment[locale]) return (await getPageByType(locale, 'home')) ? { kind: 'search' } : null
    const type = indexTypes[`${locale}:${a}`]
    if (type) {
      const doc = await getPageByType(locale, type)
      return doc ? { kind: 'page', doc } : null
    }
    const doc = await getBySlug<Page>('pages', locale, a)
    return doc && doc.pageType === 'standard' ? { kind: 'page', doc } : null
  }
  if (!c) {
    if (a === routeSegments.products[locale]) {
      const doc = await getBySlug<Product>('products', locale, b)
      return doc ? { kind: 'product', doc } : null
    }
    if (a === routeSegments.solutions[locale]) {
      const doc = await getBySlug<Problem>('problems', locale, b)
      return doc ? { kind: 'problem', doc } : null
    }
    if (a === routeSegments.articles[locale]) {
      const doc = await getBySlug<Article>('articles', locale, b, 3)
      return doc ? { kind: 'article', doc } : null
    }
    if (a === routeSegments.authors[locale]) {
      const doc = await getBySlug<Author>('authors', locale, b, 1)
      return doc ? { kind: 'author', doc } : null
    }
    return null
  }
  if (a === routeSegments.articles[locale] && b === 'c') {
    const doc = await getBySlug<ArticleCategory>('article-categories', locale, c, 0)
    return doc ? { kind: 'category', doc } : null
  }
  return null
}

const collectionOf: Record<Exclude<Resolved['kind'], 'search'>, RoutedCollection> = {
  page: 'pages',
  product: 'products',
  problem: 'problems',
  article: 'articles',
  category: 'article-categories',
  author: 'authors',
}

/** URL du même contenu dans chaque langue où il est publié et « Validé ». */
export async function alternatesFor(resolved: Resolved): Promise<Partial<Record<Locale, string>>> {
  if (resolved.kind === 'search') {
    return Object.fromEntries(locales.map((l) => [l, `/${l}/${searchSegment[l]}/`]))
  }
  const collection = collectionOf[resolved.kind]
  const slugs = await getLocalizedSlugs(collection, resolved.doc.id)
  const out: Partial<Record<Locale, string>> = {}
  for (const l of locales) {
    const s = slugs[l]
    if (!s) continue
    if (collection === 'pages') out[l] = buildPath('pages', l, s.slug, (s.pageType ?? 'standard') as PageType)
    else if (s.slug) out[l] = buildPath(collection, l, s.slug)
  }
  return out
}

/** Repère de menu actif. */
export const navKeyFor = (r: Resolved): string | null => {
  switch (r.kind) {
    case 'page':
      return r.doc.navKey ?? null
    case 'product':
      return 'produits'
    case 'problem':
      return 'solutions'
    case 'article':
    case 'category':
    case 'author':
      return 'blog'
    default:
      return null
  }
}
