import 'server-only'
import { unstable_cache } from 'next/cache'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import type {
  Article,
  ArticleCategory,
  Author,
  BrandIdentity,
  Faq,
  Navigation,
  Page,
  Problem,
  Product,
  ProductFamily,
  Redirect,
  SeoDefault,
  SiteSetting,
  UiString,
} from '@/payload-types'
import type { Locale } from '@/i18n/locales'
import { locales } from '@/i18n/locales'

/**
 * Lecture des contenus pour le site public. Tout est mis en cache (ISR) et invalidé à la
 * publication par les hooks (hooks/revalidate.ts) via les tags « collection:… », « site » et
 * « sitemap ». Seuls les contenus publiés ET « Validé » dans la langue sont servis.
 */

export const payload = () => getPayload({ config })

type Collection = 'pages' | 'products' | 'problems' | 'articles' | 'authors' | 'article-categories'

/** Filtre « en ligne dans cette langue ». */
const live = (collection: Collection): Where => {
  const where: Where = { translationStatus: { equals: 'validated' } }
  if (['pages', 'products', 'problems', 'articles'].includes(collection)) {
    return { and: [where, { _status: { equals: 'published' } }] }
  }
  return where
}

const cached = <A extends unknown[], R>(fn: (...args: A) => Promise<R>, key: string, tags: string[]) =>
  unstable_cache(fn, [key], { tags: ['site', ...tags] })

// ── Réglages ───────────────────────────────────────────────────────────────

export const getGlobals = cached(
  async (locale: Locale) => {
    const p = await payload()
    const [identity, settings, navigation, ui, seo] = await Promise.all([
      p.findGlobal({ slug: 'brand-identity', locale, depth: 1 }),
      p.findGlobal({ slug: 'site-settings', locale, depth: 0 }),
      p.findGlobal({ slug: 'navigation', locale, depth: 1 }),
      p.findGlobal({ slug: 'ui-strings', locale, depth: 0 }),
      p.findGlobal({ slug: 'seo-defaults', locale, depth: 1 }),
    ])
    return {
      identity: identity as BrandIdentity,
      settings: settings as SiteSetting,
      navigation: navigation as Navigation,
      ui: ui as UiString,
      seo: seo as SeoDefault,
    }
  },
  'globals',
  ['globals'],
)

// ── Recherche d’un contenu par slug ────────────────────────────────────────

export const getBySlug = cached(
  async <T,>(collection: Collection, locale: Locale, slug: string, depth = 2): Promise<T | null> => {
    const p = await payload()
    const res = await p.find({
      collection,
      locale,
      depth,
      limit: 1,
      where: { and: [live(collection), { slug: { equals: slug } }] },
    })
    return (res.docs[0] as T) ?? null
  },
  'by-slug',
  [
    'collection:pages',
    'collection:products',
    'collection:problems',
    'collection:articles',
    'collection:authors',
    'collection:article-categories',
    'collection:faqs',
    'collection:product-families',
  ],
) as <T>(collection: Collection, locale: Locale, slug: string, depth?: number) => Promise<T | null>

export const getPageByType = cached(
  async (locale: Locale, pageType: Page['pageType']): Promise<Page | null> => {
    const p = await payload()
    const res = await p.find({
      collection: 'pages',
      locale,
      depth: 2,
      limit: 1,
      where: { and: [live('pages'), { pageType: { equals: pageType } }] },
    })
    return res.docs[0] ?? null
  },
  'page-by-type',
  ['collection:pages', 'collection:products', 'collection:problems', 'collection:faqs'],
)

// ── Listes ─────────────────────────────────────────────────────────────────

export const getProducts = cached(
  async (locale: Locale): Promise<Product[]> => {
    const p = await payload()
    const res = await p.find({ collection: 'products', locale, depth: 1, limit: 100, sort: 'sortOrder', where: live('products') })
    return res.docs
  },
  'products',
  ['collection:products', 'collection:product-families'],
)

export const getFamilies = cached(
  async (locale: Locale): Promise<ProductFamily[]> => {
    const p = await payload()
    const res = await p.find({ collection: 'product-families', locale, depth: 0, limit: 50, sort: 'order' })
    return res.docs
  },
  'families',
  ['collection:product-families'],
)

export const getProblems = cached(
  async (locale: Locale): Promise<Problem[]> => {
    const p = await payload()
    const res = await p.find({ collection: 'problems', locale, depth: 2, limit: 50, sort: 'sortOrder', where: live('problems') })
    return res.docs
  },
  'problems',
  ['collection:problems', 'collection:products'],
)

export const getArticles = cached(
  async (locale: Locale, categoryId?: number): Promise<Article[]> => {
    const p = await payload()
    const where: Where = categoryId ? { and: [live('articles'), { category: { equals: categoryId } }] } : live('articles')
    const res = await p.find({ collection: 'articles', locale, depth: 1, limit: 200, sort: '-publishedAt', where })
    return res.docs
  },
  'articles',
  ['collection:articles'],
)

export const getFaqs = cached(
  async (locale: Locale): Promise<Faq[]> => {
    const p = await payload()
    const res = await p.find({
      collection: 'faqs',
      locale,
      depth: 0,
      limit: 500,
      sort: 'order',
      where: { translationStatus: { equals: 'validated' } },
    })
    return res.docs
  },
  'faqs',
  ['collection:faqs'],
)

export const getCategories = cached(
  async (locale: Locale): Promise<ArticleCategory[]> => {
    const p = await payload()
    const res = await p.find({ collection: 'article-categories', locale, depth: 0, limit: 50, sort: 'order', where: live('article-categories') })
    return res.docs
  },
  'categories',
  ['collection:article-categories'],
)

export const getAuthorArticles = cached(
  async (locale: Locale, authorId: number): Promise<Article[]> => {
    const p = await payload()
    const res = await p.find({
      collection: 'articles',
      locale,
      depth: 1,
      limit: 100,
      sort: '-publishedAt',
      where: { and: [live('articles'), { author: { equals: authorId } }] },
    })
    return res.docs
  },
  'author-articles',
  ['collection:articles'],
)

export const getRedirect = cached(
  async (path: string): Promise<Redirect | null> => {
    const p = await payload()
    const res = await p.find({ collection: 'redirects', depth: 1, limit: 1, where: { from: { equals: path } } })
    return res.docs[0] ?? null
  },
  'redirect',
  ['collection:redirects'],
)

/**
 * Versions publiées d’un contenu dans les autres langues (hreflang, sélecteur de drapeaux).
 * Renvoie le slug par langue, uniquement pour les langues « Validé ».
 */
export const getLocalizedSlugs = cached(
  async (collection: Collection, id: number): Promise<Partial<Record<Locale, { slug?: string | null; pageType?: string }>>> => {
    const p = await payload()
    const out: Partial<Record<Locale, { slug?: string | null; pageType?: string }>> = {}
    await Promise.all(
      locales.map(async (locale) => {
        const res = await p.find({
          collection,
          locale,
          depth: 0,
          limit: 1,
          where: { and: [live(collection), { id: { equals: id } }] },
          select: { slug: true, ...(collection === 'pages' ? { pageType: true } : {}) } as never,
        })
        const doc = res.docs[0] as { slug?: string | null; pageType?: string } | undefined
        if (doc) out[locale] = { slug: doc.slug, pageType: doc.pageType }
      }),
    )
    return out
  },
  'localized-slugs',
  ['collection:pages', 'collection:products', 'collection:problems', 'collection:articles', 'collection:authors', 'collection:article-categories'],
)

/** Tous les chemins publiés, par langue (generateStaticParams, sitemap). Sans cache : appelé au build. */
export const getAllLiveSlugsUncached = async (locale: Locale) => {
    const p = await payload()
    const pick = async (collection: Collection) => {
      const res = await p.find({
        collection,
        locale,
        depth: 0,
        limit: 1000,
        where: live(collection),
        select: { slug: true, updatedAt: true, ...(collection === 'pages' ? { pageType: true } : {}) } as never,
      })
      return res.docs as unknown as { id: number; slug?: string | null; updatedAt: string; pageType?: Page['pageType'] }[]
    }
    const [pages, products, problems, articles, authors, categories] = await Promise.all([
      pick('pages'),
      pick('products'),
      pick('problems'),
      pick('articles'),
      pick('authors'),
      pick('article-categories'),
    ])
    return { pages, products, problems, articles, authors, categories }
  }

/** Version mise en cache (sitemap, llms.txt), invalidée à chaque publication. */
export const getAllLiveSlugs = cached(getAllLiveSlugsUncached, 'all-slugs', ['sitemap'])

export type { Article, ArticleCategory, Author, Faq, Page, Problem, Product }
