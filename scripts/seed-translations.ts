/**
 * Applique une traduction (src/seed/data/i18n/<langue>.ts) aux contenus déjà créés par le seed.
 *
 *   npm run seed:translations -- --locale=en                    → statut « Pré-traduit (à relire) »
 *   npm run seed:translations -- --locale=en --status=validated → statut « Validé » (en ligne)
 *   npm run seed:translations -- --locale=en --status=keep      → garde le statut actuel de la langue
 *
 * Ne touche pas au français ni aux champs communs (prix, relations, images).
 */
import 'dotenv/config'
import { getPayload, type Payload } from 'payload'
import config from '@payload-config'
import type { Locale } from '@/i18n/locales'
import { lexical } from '@/seed/lexical'
import { buyPaths, families, products } from '@/seed/data/products'
import { categories, faqs, pillarArticle, pillarBody, problems } from '@/seed/data/editorial'
import { pages } from '@/seed/data/pages'
import type { Translation } from '@/seed/data/i18n/types'
import { en } from '@/seed/data/i18n/en'
import { it } from '@/seed/data/i18n/it'
import { es } from '@/seed/data/i18n/es'
import { de } from '@/seed/data/i18n/de'

/* eslint-disable @typescript-eslint/no-explicit-any -- données construites dynamiquement */
const translations: Record<string, Translation> = { en, it, es, de }

const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1]
const localeArg = arg('locale') as Exclude<Locale, 'fr'> | undefined
// « keep » : une langue déjà en ligne le reste (voir main).
let status: 'validated' | 'machine' = arg('status') === 'validated' ? 'validated' : 'machine'
const context = { disableRevalidate: true, skipSlugRedirects: true }

let payload: Payload
const p = () => payload as any

async function findId(collection: string, where: Record<string, unknown>): Promise<number> {
  const res = await p().find({ collection, where, limit: 1, depth: 0, locale: 'fr', draft: true, context })
  if (!res.docs[0]) throw new Error(`Introuvable dans ${collection} : ${JSON.stringify(where)}`)
  return res.docs[0].id
}

async function update(collection: string, id: number, locale: Locale, data: Record<string, unknown>) {
  const drafts = ['pages', 'products', 'problems', 'articles'].includes(collection)
  await p().update({ collection, id, locale, data: drafts ? { ...data, _status: 'published' } : data, context })
}

async function main() {
  const tr = localeArg && translations[localeArg]
  if (!tr) throw new Error(`Langue inconnue. Disponibles : ${Object.keys(translations).join(', ')}`)
  const L = tr.locale
  payload = await getPayload({ config })
  const log = (m: string) => payload.logger.info(`[${L}] ${m}`)
  if (arg('status') === 'keep') {
    const home = await p().find({ collection: 'pages', where: { pageType: { equals: 'home' } }, limit: 1, depth: 0, locale: L })
    if (home.docs[0]?.translationStatus === 'validated') status = 'validated'
  }

  // ── Familles et catégories ──────────────────────────────────────────────
  for (const f of families) {
    const id = await findId('product-families', { slug: { equals: f.key } })
    await update('product-families', id, L, { name: tr.families[f.key].name, description: tr.families[f.key].description, slug: f.key })
  }
  const categoryIds: Record<string, number> = {}
  for (const c of categories) {
    const id = await findId('article-categories', { order: { equals: c.order } })
    categoryIds[c.key] = id
    const t = tr.categories[c.key]
    await update('article-categories', id, L, { name: t.name, description: t.description, slug: t.slug, translationStatus: status })
  }
  log('Familles et catégories')

  // ── Questions fréquentes ────────────────────────────────────────────────
  const faqIds: Record<string, number> = {}
  for (const f of faqs) {
    const id = await findId('faqs', { question: { equals: f.question } })
    faqIds[f.key] = id
    const t = tr.faqs[f.key]
    if (!t) throw new Error(`FAQ non traduite : ${f.key}`)
    await update('faqs', id, L, { question: t.question, answer: t.answer, translationStatus: status })
  }
  log(`Questions fréquentes : ${faqs.length}`)

  // ── Produits ────────────────────────────────────────────────────────────
  const productIds: Record<number, number> = {}
  for (const prod of products) {
    const id = await findId('products', { pbsId: { equals: prod.pbsId } })
    productIds[prod.pbsId] = id
    const t = tr.products[prod.pbsId]
    if (!t) throw new Error(`Produit non traduit : ${prod.pbsId}`)
    const fr = await p().findByID({ collection: 'products', id, locale: 'fr', depth: 0, draft: true })
    const sizes = (fr.sizes ?? []).map((s: any) => ({ ...s, label: tr.sizes[s.label] ?? s.label }))
    await update('products', id, L, {
      name: prod.names[L],
      slug: prod.slugs[L],
      buyPath: buyPaths[prod.pbsId][L],
      cardText: t.cardText,
      enBref: t.enBref,
      benefits: t.benefits.map((text) => ({ text })),
      usageSteps: t.usage.map((text) => ({ text })),
      description: lexical(t.description.join('\n\n')),
      actives: t.actives,
      freeFrom: t.freeFrom ?? '',
      sizes,
      meta: t.metaTitle ? { title: t.metaTitle } : undefined,
      translationStatus: status,
    })
  }
  log(`Produits : ${products.length}`)

  // ── Problèmes ───────────────────────────────────────────────────────────
  const problemIds: Record<string, number> = {}
  for (const pb of problems) {
    const id = await findId('problems', { icon: { equals: pb.icon } })
    problemIds[pb.key] = id
    const t = tr.problems[pb.key]
    await update('problems', id, L, {
      label: pb.labels[L],
      slug: pb.slugs[L],
      title: t.title,
      symptoms: t.symptoms,
      enBref: t.enBref,
      steps: t.steps.map((text) => ({ text })),
      body: lexical(t.body),
      vetWarning: t.vetWarning,
      meta: { title: t.metaTitle },
      translationStatus: status,
    })
  }
  log(`Problèmes : ${problems.length}`)

  // ── Auteur ──────────────────────────────────────────────────────────────
  const authorId = await findId('authors', { slug: { equals: 'equipe-pet-beauty-store' } })
  await update('authors', authorId, L, { role: tr.author.role, bio: tr.author.bio, slug: 'equipe-pet-beauty-store', translationStatus: status })

  // ── Article pilier ──────────────────────────────────────────────────────
  const articleId = await findId('articles', { pillar: { equals: true } })
  const frBody = pillarBody(productIds)
  const body = tr.article.body.map((b, i) => {
    if (b.blockType === 'productCallout') return { ...b, products: (frBody[i] as { products: number[] }).products }
    if (b.blockType === 'text') return { ...b, content: lexical(b.content as string) }
    return b
  })
  const accessed: Record<string, string> = { en: 'accessed December 2026', it: 'consultato a dicembre 2026', es: 'consultado en diciembre de 2026', de: 'abgerufen im Dezember 2026' }
  await update('articles', articleId, L, {
    title: tr.article.title,
    enBref: tr.article.enBref,
    keyPoints: tr.article.keyPoints.map((text) => ({ text })),
    body,
    sources: pillarArticle.sources.map((s) => ({ ...s, year: s.year.startsWith('consulté') ? accessed[L] : s.year })),
    slug: pillarArticle.slugs[L],
    meta: { title: tr.article.metaTitle },
    translationStatus: status,
  })
  log('Article pilier')

  // ── Pages ───────────────────────────────────────────────────────────────
  const pageIds: Record<string, number> = {}
  for (const pg of pages) {
    pageIds[pg.key] = await findId(
      'pages',
      pg.pageType === 'standard' ? { slug: { equals: pg.slug } } : { pageType: { equals: pg.pageType } },
    )
  }
  const media = await p().find({ collection: 'media', limit: 500, depth: 0, pagination: false })
  const mediaByName = new Map<string, number>(media.docs.map((m: any) => [m.filename, m.id]))
  const firstImage = (pbsId: number) => {
    const prod = products.find((x) => x.pbsId === pbsId)!
    return mediaByName.get(`pinkpawpal-${prod.fr.slug}.jpg`)
  }
  const logo = (k: string) => mediaByName.get(k === 'pinkpawpal' ? 'pinkpawpal-logo.png' : 'pet-beauty-store-logo.png')
  const resolveLink = ({ ref, label }: { ref: string; label: string }) => {
    const kind = ref.slice(0, ref.indexOf(':'))
    const value = ref.slice(ref.indexOf(':') + 1)
    if (kind === 'url') return { type: 'custom', url: value, label }
    return { type: 'internal', reference: { relationTo: 'pages', value: pageIds[value] }, label }
  }
  const links = (arr: unknown) => (Array.isArray(arr) ? arr.map((l) => ({ link: resolveLink(l) })) : undefined)
  const image = (ref: unknown) =>
    typeof ref === 'string' ? (ref.startsWith('product:') ? firstImage(Number(ref.slice(8))) : logo(ref.slice(5))) : undefined
  const resolveBlock = (block: Record<string, any>) => {
    const b: Record<string, any> = { ...block }
    if ('image' in b) b.image = image(b.image)
    if (b.blockType === 'hero') b.links = links(b.links) ?? []
    if ('link' in b) b.link = links(b.link)
    if (b.blockType === 'productGrid' && Array.isArray(b.products)) b.products = b.products.map((x: number) => productIds[x])
    if (b.blockType === 'faq' && Array.isArray(b.faqs)) b.faqs = b.faqs.map((k: string) => faqIds[k])
    if (b.blockType === 'duo') b.columns = b.columns.map((c: any) => ({ ...c, image: image(c.image), link: links(c.link) }))
    if (b.blockType === 'richText') b.content = lexical(b.content)
    return b
  }
  for (const pg of pages) {
    const t = tr.pages[pg.key]
    if (!t) throw new Error(`Page non traduite : ${pg.key}`)
    await update('pages', pageIds[pg.key], L, {
      title: t.title,
      slug: t.slug,
      enBref: t.enBref,
      layout: t.layout.map(resolveBlock),
      meta: t.metaTitle ? { title: t.metaTitle } : undefined,
      translationStatus: status,
    })
  }
  log(`Pages : ${pages.length}`)

  // ── Réglages globaux ────────────────────────────────────────────────────
  const identity = await p().findGlobal({ slug: 'brand-identity', locale: 'fr', depth: 0 })
  await p().updateGlobal({
    slug: 'brand-identity',
    locale: L,
    context,
    data: {
      ...tr.identity,
      founders: (identity.founders ?? []).map((f: any, i: number) => ({ ...f, role: tr.identity.founders[i] ?? f.role })),
    },
  })
  await p().updateGlobal({
    slug: 'site-settings',
    locale: L,
    context,
    data: { freeShippingZone: tr.settings.freeShippingZone, llmsIntro: tr.settings.llmsIntro },
  })
  await p().updateGlobal({ slug: 'seo-defaults', locale: L, context, data: { defaultDescription: tr.settings.seoDescription } })
  await p().updateGlobal({ slug: 'ui-strings', locale: L, context, data: tr.ui })

  const nav = await p().findGlobal({ slug: 'navigation', locale: 'fr', depth: 0 })
  const headerKeys = ['solutions', 'products', 'articles', 'faq', 'pros', 'resellers', 'about']
  await p().updateGlobal({
    slug: 'navigation',
    locale: L,
    context,
    data: {
      header: (nav.header ?? []).map((row: any, i: number) => ({
        ...row,
        link: { ...row.link, label: tr.nav.header[headerKeys[i]] ?? row.link?.label },
      })),
      shopLinkLabel: tr.nav.shopLinkLabel,
      footerTagline: tr.nav.footerTagline,
      footerColumns: (nav.footerColumns ?? []).map((col: any, i: number) => ({
        ...col,
        title: tr.nav.footerColumns[i]?.title ?? col.title,
        links: (col.links ?? []).map((l: any, j: number) => ({ ...l, link: { ...l.link, label: tr.nav.footerColumns[i]?.links[j] ?? l.link?.label } })),
      })),
      legalLinks: (nav.legalLinks ?? []).map((l: any, i: number) => ({ ...l, link: { ...l.link, label: tr.nav.legal[i] ?? l.link?.label } })),
      copyright: tr.nav.copyright,
    },
  })
  log('Réglages globaux')

  // Invalidation du cache si le site tourne.
  try {
    const url = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '') + '/api/revalidate/'
    await fetch(url, { method: 'POST', headers: { 'x-revalidate-secret': process.env.PAYLOAD_SECRET || '' } })
  } catch {
    /* site arrêté */
  }
  log(`Terminé — statut : ${status === 'validated' ? 'Validé (en ligne)' : 'Pré-traduit (à relire)'}`)
  process.exit(0)
}

main().catch((err) => {
  console.error(err?.data?.errors ? JSON.stringify(err.data.errors, null, 2) : err)
  process.exit(1)
})
