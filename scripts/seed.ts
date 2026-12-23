/**
 * Données de départ (relançable, sans doublon) : npm run seed
 * Prérequis : npm run import:images (les produits référencent les images de la médiathèque).
 *
 * Crée ou met à jour : familles, questions fréquentes, 16 produits (prix, tailles et EAN lus
 * sur PrestaShop), 6 problèmes, auteur, catégories, article pilier, pages, réglages globaux.
 * Français : publié et « Validé ». Autres langues : nom, slug, lien d’achat, statut « À traduire ».
 */
import 'dotenv/config'
import { getPayload, type CollectionSlug, type Payload, type Where } from 'payload'
import config from '@payload-config'
import type { Locale } from '@/i18n/locales'
import { PrestaShopClient } from '@/lib/prestashop'
import { offlineShop } from '@/seed/offline'
import { lexical } from '@/seed/lexical'
import { buyPaths, families, products } from '@/seed/data/products'
import {
  author,
  categories,
  faqs,
  identity,
  pillarArticle,
  pillarBody,
  problems,
  productFaqs,
} from '@/seed/data/editorial'
import { pages, type SeedLink } from '@/seed/data/pages'
import { en } from '@/seed/data/i18n/en'
import { it } from '@/seed/data/i18n/it'
import { es } from '@/seed/data/i18n/es'
import { de } from '@/seed/data/i18n/de'
import { uiStringGroups } from '@/globals/UiStrings'

const otherLocales: Exclude<Locale, 'fr'>[] = ['en', 'it', 'es', 'de']
const translations = { en, it, es, de }

/**
 * --only=pages,globals,faqs : ne réécrit que ces parties (les produits, problèmes et articles
 * modifiés dans le back-office restent intacts). Sans option : tout.
 */
const onlyArg = process.argv.find((a) => a.startsWith('--only='))
const only = onlyArg ? new Set(onlyArg.slice(7).split(',')) : null
const run = (p: string) => !only || only.has(p)
/** Partie du seed en cours : « content », « faqs », « pages » ou « globals ». */
let part = 'content'
const context = { disableRevalidate: true, skipSlugRedirects: true }

let payload: Payload
/* eslint-disable @typescript-eslint/no-explicit-any -- seed générique : données construites dynamiquement */
const loose = () => payload as any

type Data = Record<string, unknown>

/** Crée ou met à jour le document trouvé par `where` (en français), et le publie si demandé. */
async function upsert(collection: CollectionSlug, where: Where, data: Data, publish = true): Promise<number> {
  const found = await loose().find({ collection, where, limit: 1, depth: 0, locale: 'fr', draft: true, context })
  const body = { ...data, ...(publish !== undefined && hasDrafts(collection) ? { _status: publish ? 'published' : 'draft' } : {}) }
  if (found.docs[0]) {
    const id = found.docs[0].id as number
    if (!run(part)) return id
    await loose().update({ collection, id, data: body, locale: 'fr', context, draft: !publish })
    return id
  }
  const doc = await loose().create({ collection, data: body, locale: 'fr', context, draft: !publish })
  return doc.id as number
}

const hasDrafts = (collection: CollectionSlug) => ['pages', 'products', 'problems', 'articles'].includes(collection)

async function updateLocale(collection: CollectionSlug, id: number, locale: Locale, data: Data, publish = true) {
  if (!run(part)) return
  await loose().update({
    collection,
    id,
    locale,
    data: { ...data, ...(hasDrafts(collection) ? { _status: publish ? 'published' : 'draft' } : {}) },
    context,
    draft: !publish,
  })
}


/** Si le site tourne, on lui demande d’invalider son cache pour afficher les nouvelles données. */
async function revalidateSite() {
  const url = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '') + '/api/revalidate/'
  try {
    const res = await fetch(url, { method: 'POST', headers: { 'x-revalidate-secret': process.env.PAYLOAD_SECRET || '' } })
    payload.logger.info(res.ok ? 'Cache du site invalidé.' : `Invalidation du cache refusée (${res.status}).`)
  } catch {
    payload.logger.info('Site non démarré : le cache sera reconstruit au prochain build.')
  }
}

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1).toLowerCase()

async function main() {
  payload = await getPayload({ config })
  const log = (m: string) => payload.logger.info(m)
  // Intégration continue : prix et stocks fictifs, sans accès à la boutique.
  const ps = process.env.SEED_OFFLINE === 'true' ? offlineShop : new PrestaShopClient()

  // ── Médiathèque ────────────────────────────────────────────────────────────
  const media = await payload.find({ collection: 'media', limit: 500, depth: 0, pagination: false })
  const mediaByName = new Map(media.docs.map((m) => [m.filename as string, m.id]))
  const galleryOf = (slug: string) =>
    media.docs
      .filter((m) => m.filename && new RegExp(`^pinkpawpal-${slug}(-\\d+)?\\.jpg$`).test(m.filename))
      .sort((a, b) => {
        const n = (f: string) => Number(f.match(/-(\d+)\.jpg$/)?.[1] ?? 1)
        return n(a.filename!) - n(b.filename!)
      })
      .map((m) => m.id)
  const logo = (key: 'pinkpawpal' | 'petbeautystore') =>
    mediaByName.get(key === 'pinkpawpal' ? 'pinkpawpal-logo.png' : 'pet-beauty-store-logo.png')
  if (!logo('pinkpawpal')) throw new Error('Images absentes : lancez d’abord « npm run import:images ».')

  // ── Familles ───────────────────────────────────────────────────────────────
  const familyNames: Record<string, Record<Exclude<Locale, 'fr'>, string>> = {
    shampooings: { en: 'Shampoos', it: 'Shampoo', es: 'Champús', de: 'Shampoos' },
    'avant-bain': { en: 'Before and during the bath', it: 'Prima e durante il bagno', es: 'Antes y durante el baño', de: 'Vor und während des Bads' },
    finition: { en: 'Conditioner and finishing', it: 'Balsamo e finitura', es: 'Acondicionador y acabado', de: 'Spülung und Finish' },
    'yeux-oreilles': { en: 'Eyes and ears', it: 'Occhi e orecchie', es: 'Ojos y orejas', de: 'Augen und Ohren' },
    complements: { en: 'Food supplements', it: 'Integratori alimentari', es: 'Complementos alimenticios', de: 'Nahrungsergänzung' },
    outils: { en: 'Scissors and combs', it: 'Forbici e pettini', es: 'Tijeras y peines', de: 'Scheren und Kämme' },
  }
  const familyIds: Record<string, number> = {}
  for (const f of families) {
    const id = await upsert('product-families', { slug: { equals: f.key } }, {
      name: f.fr,
      description: f.description,
      order: f.order,
      slug: f.key,
    })
    for (const l of otherLocales) await updateLocale('product-families', id, l, { name: familyNames[f.key][l], slug: f.key })
    familyIds[f.key] = id
  }
  log(`Familles : ${families.length}`)

  part = 'faqs'
  // ── Questions fréquentes ───────────────────────────────────────────────────
  const faqIds: Record<string, number> = {}
  for (const f of faqs) {
    faqIds[f.key] = await upsert('faqs', { question: { equals: f.question } }, {
      question: f.question,
      answer: f.answer,
      rubric: f.rubric,
      showOn: f.showOn ?? [],
      order: f.order,
      translationStatus: 'validated',
    })
  }
  log(`Questions fréquentes : ${faqs.length}`)

  part = 'content'
  // ── Produits (1er passage, sans relations) ─────────────────────────────────
  const productIds: Record<number, number> = {}
  const firstImage: Record<number, number> = {}
  for (const p of products) {
    const gallery = galleryOf(p.fr.slug)
    if (!gallery.length) throw new Error(`Pas d’image pour ${p.pbsId} (${p.fr.slug})`)
    firstImage[p.pbsId] = gallery[0]
    if (!run('content')) {
      const found = await payload.find({ collection: 'products', where: { pbsId: { equals: p.pbsId } }, limit: 1, depth: 0, draft: true })
      if (found.docs[0]) {
        productIds[p.pbsId] = found.docs[0].id
        continue
      }
    }
    const remote = await ps.product(p.pbsId)
    const sizes = remote.sizes.length
      ? remote.sizes.map((s) => ({
          label: p.sizeLabels?.[s.label] ?? capitalize(s.label),
          price: s.price,
          available: s.inStock,
          gtin: s.gtin,
          combinationId: s.combinationId,
        }))
      : [{ label: 'Format unique', price: remote.price!, available: remote.inStock }]
    const id = await upsert('products', { pbsId: { equals: p.pbsId } }, {
      name: p.fr.name,
      rangeName: p.rangeName,
      number: p.number ?? null,
      sortOrder: p.sortOrder,
      family: familyIds[p.family],
      animals: p.animals,
      cardText: p.fr.cardText,
      enBref: p.fr.enBref,
      benefits: p.fr.benefits.map((text) => ({ text })),
      description: lexical(p.fr.description.join('\n\n')),
      usageSteps: p.fr.usage.map((text) => ({ text })),
      actives: p.fr.actives,
      freeFrom: p.fr.freeFrom ?? '',
      sizes,
      priceCheckedAt: new Date().toISOString(),
      pbsId: p.pbsId,
      gtin: remote.sizes.length ? null : (remote.gtin ?? null),
      inStock: remote.inStock,
      buyPath: buyPaths[p.pbsId].fr,
      gallery,
      slug: p.fr.slug,
      translationStatus: 'validated',
    })
    // Réécrire les tailles efface leurs libellés traduits, obligatoires pour une langue en ligne.
    const saved = await loose().findByID({ collection: 'products', id, locale: 'fr', depth: 0, draft: true })
    for (const l of otherLocales) {
      await updateLocale('products', id, l, {
        sizes: saved.sizes.map((s: { label: string }) => ({ ...s, label: translations[l].sizes[s.label] ?? s.label })),
        name: p.names[l],
        slug: p.slugs[l],
        buyPath: buyPaths[p.pbsId][l],
      })
    }
    productIds[p.pbsId] = id
    log(`Produit ${p.pbsId} · ${p.fr.name} · dès ${Math.min(...sizes.map((s) => s.price)).toFixed(2)} €`)
  }

  // ── Problèmes ──────────────────────────────────────────────────────────────
  const problemIds: Record<string, number> = {}
  for (const pb of problems) {
    const id = await upsert('problems', { icon: { equals: pb.icon } }, {
      label: pb.label,
      icon: pb.icon,
      sortOrder: pb.sortOrder,
      title: pb.title,
      symptoms: pb.symptoms,
      enBref: pb.enBref,
      steps: pb.steps.map((text) => ({ text })),
      body: lexical(pb.body),
      recommendedProducts: pb.products.map((x) => productIds[x]),
      faqs: pb.faqs.map((k) => faqIds[k]),
      slug: pb.slug,
      meta: pb.metaTitle ? { title: pb.metaTitle } : undefined,
      translationStatus: 'validated',
    })
    for (const l of otherLocales) {
      await updateLocale('problems', id, l, { label: pb.labels[l], slug: pb.slugs[l] })
    }
    problemIds[pb.key] = id
  }
  log(`Problèmes : ${problems.length}`)

  // ── Auteur et catégories ───────────────────────────────────────────────────
  const authorId = await upsert('authors', { slug: { equals: author.slug } }, {
    name: author.name,
    role: author.role,
    bio: author.bio,
    photo: logo('petbeautystore'),
    links: [
      { label: 'Pet Beauty Store', url: 'https://www.petbeautystore.com/fr/' },
      { label: 'Facebook', url: 'https://www.facebook.com/petbeautystore.fr/' },
      { label: 'Instagram', url: 'https://www.instagram.com/petbeautystore/' },
    ],
    slug: author.slug,
    translationStatus: 'validated',
  })
  const categoryIds: Record<string, number> = {}
  for (const c of categories) {
    categoryIds[c.key] = await upsert('article-categories', { order: { equals: c.order } }, {
      name: c.name,
      order: c.order,
      slug: c.slug,
      translationStatus: 'validated',
    })
  }

  // ── Article pilier ─────────────────────────────────────────────────────────
  const body = pillarBody(productIds).map((b) =>
    b.blockType === 'text' ? { ...b, content: lexical(b.content as string) } : b,
  )
  const articleId = await upsert('articles', { pillar: { equals: true } }, {
    title: pillarArticle.title,
    enBref: pillarArticle.enBref,
    keyPoints: pillarArticle.keyPoints.map((text) => ({ text })),
    body,
    faqs: pillarArticle.faqs.map((k) => faqIds[k]),
    sources: pillarArticle.sources,
    category: categoryIds[pillarArticle.category],
    problems: pillarArticle.problems.map((k) => problemIds[k]),
    relatedProducts: pillarArticle.products.map((x) => productIds[x]),
    pillar: true,
    image: firstImage[3666],
    author: authorId,
    publishedAt: '2026-12-12T09:00:00.000Z',
    slug: pillarArticle.slug,
    meta: { title: pillarArticle.metaTitle },
    translationStatus: 'validated',
  })
  for (const l of otherLocales) {
    await updateLocale('articles', articleId, l, { slug: pillarArticle.slugs[l] })
  }
  for (const key of pillarArticle.problems) {
    if (!run('content')) break
    await payload.update({ collection: 'problems', id: problemIds[key], locale: 'fr', data: { relatedArticles: [articleId] }, context })
  }
  log('Article pilier : 1')

  // ── Produits (2e passage : relations) ──────────────────────────────────────
  for (const p of products) {
    if (!run('content')) break
    await payload.update({
      collection: 'products',
      id: productIds[p.pbsId],
      locale: 'fr',
      data: {
        problems: p.problems.map((k) => problemIds[k]),
        relatedProducts: p.related.map((x) => productIds[x]),
        faqs: (productFaqs[p.pbsId] ?? []).map((k) => faqIds[k]),
      },
      context,
    })
  }

  part = 'pages'
  // ── Pages ──────────────────────────────────────────────────────────────────
  const pageIds: Record<string, number> = {}
  for (const pg of pages) {
    pageIds[pg.key] = await upsert(
      'pages',
      pg.pageType === 'standard' ? { slug: { equals: pg.slug } } : { pageType: { equals: pg.pageType } },
      { title: pg.title, pageType: pg.pageType, slug: pg.slug, enBref: pg.enBref, translationStatus: 'validated' },
      pg.publish,
    )
  }

  const resolveLink = ({ ref, label }: SeedLink): any => {
    const [kind, value] = [ref.slice(0, ref.indexOf(':')), ref.slice(ref.indexOf(':') + 1)]
    if (kind === 'url') return { type: 'custom', url: value, label }
    const relationTo = kind === 'page' ? 'pages' : kind === 'problem' ? 'problems' : 'products'
    const id = kind === 'page' ? pageIds[value] : kind === 'problem' ? problemIds[value] : productIds[Number(value)]
    if (!id) throw new Error(`Lien inconnu : ${ref}`)
    return { type: 'internal', reference: { relationTo, value: id }, label }
  }
  const resolveImage = (ref?: unknown) => {
    if (typeof ref !== 'string') return undefined
    if (ref.startsWith('product:')) return firstImage[Number(ref.slice(8))]
    if (ref.startsWith('logo:')) return logo(ref.slice(5) as 'pinkpawpal' | 'petbeautystore')
    return undefined
  }
  const links = (arr?: unknown) => (Array.isArray(arr) ? (arr as SeedLink[]).map((l) => ({ link: resolveLink(l) })) : undefined)

  const resolveBlock = (block: Record<string, unknown>) => {
    const b: Record<string, unknown> = { ...block }
    if ('image' in b) b.image = resolveImage(b.image)
    if (b.blockType === 'hero') b.links = links(b.links) ?? []
    if ('link' in b) b.link = links(b.link)
    if (b.blockType === 'productGrid' && Array.isArray(b.products)) b.products = (b.products as number[]).map((x) => productIds[x])
    if (b.blockType === 'faq' && Array.isArray(b.faqs)) b.faqs = (b.faqs as string[]).map((k) => faqIds[k])
    if (b.blockType === 'duo') {
      b.columns = (b.columns as Record<string, unknown>[]).map((c) => ({ ...c, image: resolveImage(c.image), link: links(c.link) }))
    }
    if (b.blockType === 'richText') b.content = lexical(b.content as string)
    return b
  }

  for (const pg of pages) {
    if (!run('pages')) break
    await payload.update({
      collection: 'pages',
      id: pageIds[pg.key],
      locale: 'fr',
      draft: !pg.publish,
      context,
      data: {
        layout: pg.layout.map(resolveBlock),
        schemaType: pg.schemaType,
        navKey: pg.navKey,
        meta: pg.metaTitle ? { title: pg.metaTitle } : undefined,
        _status: pg.publish ? 'published' : 'draft',
      },
    })
  }
  log(`Pages : ${pages.length} (${pages.filter((p) => !p.publish).map((p) => p.slug).join(', ')} en brouillon)`)

  part = 'globals'
  if (!run('globals')) {
    await revalidateSite()
    log('Seed terminé.')
    process.exit(0)
  }
  // ── Réglages globaux ───────────────────────────────────────────────────────
  await payload.updateGlobal({
    slug: 'brand-identity',
    locale: 'fr',
    context,
    data: {
      brandName: 'PinkPawPal',
      alternateNames: 'Pinkpawpal, Pink Paw Pal',
      ...identity,
      countryCode: 'TH',
      city: 'Bangkok',
      foundingYear: '2012',
      brandSameAs: [{ url: 'https://www.pinkpawpal.com/' }],
      brandLogo: logo('pinkpawpal'),
      distributorLogo: logo('petbeautystore'),
    },
  })

  await payload.updateGlobal({
    slug: 'site-settings',
    locale: 'fr',
    context,
    data: {
      companyName: 'Pet Beauty Store',
      street: '16 rue des Boulines',
      postalCode: '17540',
      city: 'Angliers',
      country: 'FR',
      phone: '(+33) 09 52 71 07 97',
      phoneE164: '+33952710797',
      email: 'contact@petbeautystore.com',
      socials: [
        { network: 'facebook', url: 'https://www.facebook.com/petbeautystore.fr/' },
        { network: 'instagram', url: 'https://www.instagram.com/petbeautystore/' },
        { network: 'youtube', url: 'https://www.youtube.com/channel/UCuJAd7V_AoLdqSRqei6lRaw' },
      ],
      shopBaseUrl: 'https://www.petbeautystore.com',
      shopSearchPath: '/fr/recherche?s=pinkpawpal',
      freeShippingThreshold: 69,
      freeShippingZone: 'France métropolitaine',
      shippingCountries: 'AT, BE, BG, CY, CZ, DE, DK, EE, ES, FI, FR, GR, HR, HU, IE, IT, LT, LU, LV, MT, NL, PL, PT, RO, SE, SI, SK',
      allowAiTraining: true,
      llmsIntro:
        'PinkPawPal France est le site officiel de la marque PinkPawPal en France, édité par Pet Beauty Store, distributeur grossiste exclusif. Il conseille les propriétaires de chats et de chiens sur le toilettage et renvoie vers la boutique petbeautystore.com pour l’achat.',
    },
  })
  const contactPaths: Record<Locale, string> = {
    fr: '/fr/contactez-nous',
    en: '/en/contact-us',
    it: '/it/contattaci',
    es: '/es/contactenos',
    de: '/de/kontakt',
  }
  for (const l of ['fr', ...otherLocales] as Locale[]) {
    await payload.updateGlobal({
      slug: 'site-settings',
      locale: l,
      context,
      data: {
        shopSearchPath: `/${l}/recherche?s=pinkpawpal`,
        shopContactPath: contactPaths[l],
        proSignupPath: `/${l}/module/pbspro/inscriptionpro?back=my-account`,
      },
    })
  }

  const nav = (key: string, label: string, navKey?: string) => ({ link: resolveLink({ ref: `page:${key}`, label }), navKey })
  await payload.updateGlobal({
    slug: 'navigation',
    locale: 'fr',
    context,
    data: {
      header: [
        nav('solutions', 'Trouver une solution', 'solutions'),
        nav('products', 'Produits', 'produits'),
        nav('articles', 'Conseils', 'blog'),
        nav('faq', 'Questions', 'faq'),
        nav('pros', 'Professionnels', 'pros'),
        nav('resellers', 'Revendeurs', 'revendeurs'),
        nav('about', 'Qui sommes-nous', 'apropos'),
      ],
      shopLinkLabel: 'Boutique Pet Beauty Store',
      footerTagline: 'Site officiel PinkPawPal en France, par Pet Beauty Store, distributeur exclusif.',
      footerColumns: [
        {
          title: 'Liens utiles',
          links: [
            { link: resolveLink({ ref: 'page:solutions', label: 'Trouver une solution' }) },
            { link: resolveLink({ ref: 'page:products', label: 'Tous les produits' }) },
            { link: resolveLink({ ref: 'page:articles', label: 'Conseils' }) },
            { link: resolveLink({ ref: 'page:faq', label: 'Questions fréquentes' }) },
          ],
          showSocials: false,
        },
        {
          title: 'Professionnels',
          links: [
            { link: resolveLink({ ref: 'page:pros', label: 'Toiletteurs et éleveurs' }) },
            { link: resolveLink({ ref: 'page:resellers', label: 'Devenir revendeur' }) },
            { link: resolveLink({ ref: 'page:contact', label: 'Contact' }) },
          ],
          showSocials: true,
        },
      ],
      legalLinks: [
        { link: resolveLink({ ref: 'page:legal', label: 'Mentions légales' }) },
        { link: resolveLink({ ref: 'page:privacy', label: 'Confidentialité' }) },
        { link: resolveLink({ ref: 'page:cookies', label: 'Cookies' }) },
      ],
      copyright: '© 2026 Pet Beauty Store · PinkPawPal est une marque de Pinkpawpal (Thaïlande)',
    },
  })

  const ui = Object.fromEntries(
    Object.entries(uiStringGroups).map(([group, def]) => [group, { ...def.keys }]),
  )
  await payload.updateGlobal({ slug: 'ui-strings', locale: 'fr', context, data: ui })

  const seoTemplates: Record<Locale, { t: string; p: string; d: string }> = {
    fr: {
      t: '%s – PinkPawPal France',
      p: '%s PinkPawPal – prix et conseils',
      d: 'Site officiel PinkPawPal en France : conseils de toilettage pour chats et chiens, 16 produits vendus par Pet Beauty Store, distributeur exclusif.',
    },
    en: { t: '%s – PinkPawPal France', p: '%s PinkPawPal – price and advice', d: '' },
    it: { t: '%s – PinkPawPal Francia', p: '%s PinkPawPal – prezzo e consigli', d: '' },
    es: { t: '%s – PinkPawPal Francia', p: '%s PinkPawPal – precio y consejos', d: '' },
    de: { t: '%s – PinkPawPal Frankreich', p: '%s PinkPawPal – Preis und Tipps', d: '' },
  }
  for (const [l, v] of Object.entries(seoTemplates) as [Locale, (typeof seoTemplates)['fr']][]) {
    await payload.updateGlobal({
      slug: 'seo-defaults',
      locale: l,
      context,
      data: { siteName: 'PinkPawPal France', titleTemplate: v.t, productTitleTemplate: v.p, defaultDescription: v.d || undefined },
    })
  }
  log('Réglages globaux : fiche d’identité, réglages, menus, textes communs, SEO')
  await revalidateSite()
  log('Seed terminé.')
  process.exit(0)
}

main().catch((err) => {
  console.error(err?.data?.errors ? JSON.stringify(err.data.errors, null, 2) : err)
  process.exit(1)
})
