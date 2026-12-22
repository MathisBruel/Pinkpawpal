import 'server-only'
import type { Article, ArticleCategory, Author, Faq, Media, Page, Problem, Product } from '@/payload-types'
import type { Site } from '@/components/site/context'
import { localeTags } from '@/i18n/locales'
import type { Resolved } from './resolve'
import { absolute, buyUrl, docPath, siteUrl } from './urls'

/**
 * Données structurées (JSON-LD) générées côté serveur depuis le back-office, jamais à la main.
 * Un graphe par page, relié par des @id stables :
 *   #organization (Pet Beauty Store) · #brand (PinkPawPal) · #website · <url>#webpage · <url>#breadcrumb
 */

type Node = Record<string, unknown>
const ORG = `${siteUrl}/#organization`
const BRAND = `${siteUrl}/#brand`
const WEBSITE = `${siteUrl}/#website`

const pick = <T,>(list: (T | number)[] | null | undefined) => (list ?? []).filter((x): x is T => typeof x === 'object' && x !== null)
const imageUrl = (m: Media | number | null | undefined) => {
  if (!m || typeof m === 'number' || !m.url) return undefined
  return absolute(m.sizes?.jpg1600?.url || m.sizes?.jpg1200?.url || m.url)
}

function organization(site: Site): Node {
  const s = site.settings
  const logo = imageUrl(site.identity.distributorLogo as Media)
  return {
    '@type': 'Organization',
    '@id': ORG,
    name: s.companyName,
    url: s.shopBaseUrl,
    logo,
    email: s.email,
    telephone: s.phoneE164 || s.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: s.street,
      postalCode: s.postalCode,
      addressLocality: s.city,
      addressCountry: s.country,
    },
    sameAs: (s.socials ?? []).map((x) => x.url),
    brand: { '@id': BRAND },
    description: site.identity.distributorStatus,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: s.email,
      telephone: s.phoneE164 || s.phone,
      availableLanguage: (s.contactLanguages ?? '').split(',').map((x) => x.trim()).filter(Boolean),
      areaServed: 'EU',
    },
  }
}

function brand(site: Site): Node {
  const id = site.identity
  return {
    '@type': 'Brand',
    '@id': BRAND,
    name: id.brandName,
    alternateName: (id.alternateNames ?? '').split(',').map((x) => x.trim()).filter(Boolean),
    logo: imageUrl(id.brandLogo as Media),
    slogan: id.activity,
    description: [id.activity, id.origin, id.specialty].filter(Boolean).join('. '),
    sameAs: (id.brandSameAs ?? []).map((x) => x.url),
  }
}

function brandDetails(site: Site): Node {
  // Fondateurs et pays d’origine : décrits via l’organisation de la marque.
  const id = site.identity
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}/#brand-owner`,
    name: id.brandName,
    brand: { '@id': BRAND },
    foundingDate: id.foundingYear,
    founder: (id.founders ?? []).map((f) => ({ '@type': 'Person', name: f.name, jobTitle: f.role })),
    address: { '@type': 'PostalAddress', addressLocality: id.city, addressCountry: id.countryCode },
    sameAs: (id.brandSameAs ?? []).map((x) => x.url),
  }
}

function website(site: Site): Node {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE,
    url: `${siteUrl}/${site.locale}/`,
    name: site.seo.siteName,
    inLanguage: localeTags[site.locale].hreflang,
    publisher: { '@id': ORG },
    about: { '@id': BRAND },
  }
}

export type Crumb = { name: string; path?: string | null }

function breadcrumb(url: string, crumbs: Crumb[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      ...(c.path ? { item: absolute(c.path) } : {}),
    })),
  }
}

function faqPage(faqs: Faq[], url: string, mainEntityOf?: string): Node | null {
  const list = faqs.filter((f) => f.question && f.answer)
  if (!list.length) return null
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    ...(mainEntityOf ? { isPartOf: { '@id': mainEntityOf } } : {}),
    mainEntity: list.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  }
}

const audienceLabel: Record<string, string> = {
  fr: 'Propriétaires de chats et de chiens, toiletteurs, éleveurs',
  en: 'Cat and dog owners, groomers, breeders',
  it: 'Proprietari di gatti e cani, toelettatori, allevatori',
  es: 'Dueños de gatos y perros, peluqueros, criadores',
  de: 'Katzen- und Hundehalter, Groomer, Züchter',
}
const shippingLabel: Record<string, string> = {
  fr: 'Livraison offerte dès {n} € en France métropolitaine',
  en: 'Free delivery from €{n} in mainland France',
  it: 'Spedizione gratuita da {n} € nella Francia metropolitana',
  es: 'Envío gratuito desde {n} € en Francia peninsular',
  de: 'Kostenloser Versand ab {n} € innerhalb Frankreichs (Festland)',
}

function productNode(p: Product, site: Site, url: string): Node {
  const s = site.settings
  const offerUrl = buyUrl(p.buyPath, site.locale, s)
  const sizes = (p.sizes ?? []).filter((x) => typeof x.price === 'number')
  const prices = sizes.map((x) => x.price)
  const inStock = p.inStock !== false
  const availability = (ok: boolean) => (ok ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock')
  const threshold = s.freeShippingThreshold
  const shippingDetails = threshold
    ? {
        '@type': 'OfferShippingDetails',
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'FR' },
        shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'EUR' },
        description: shippingLabel[site.locale].replace('{n}', String(threshold)),
      }
    : undefined
  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: `${p.name} PinkPawPal ${p.rangeName}${p.number ? ` N°${p.number}` : ''}`,
    description: p.enBref,
    image: pick<Media>(p.gallery).map(imageUrl).filter(Boolean),
    brand: { '@id': BRAND },
    sku: `PBS-${p.pbsId}`,
    mpn: String(p.pbsId),
    ...(p.gtin ? { gtin13: p.gtin } : {}),
    category: typeof p.family === 'object' ? p.family?.name : undefined,
    ...(p.actives ? { material: p.actives } : {}),
    audience: { '@type': 'PeopleAudience', audienceType: audienceLabel[site.locale] },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: prices.length ? Math.min(...prices).toFixed(2) : p.fromPrice?.toFixed(2),
      highPrice: prices.length ? Math.max(...prices).toFixed(2) : p.fromPrice?.toFixed(2),
      offerCount: Math.max(1, sizes.length),
      availability: availability(inStock),
      url: offerUrl,
      seller: { '@id': ORG },
      offers: sizes.map((x) => ({
        '@type': 'Offer',
        name: x.label,
        price: x.price.toFixed(2),
        priceCurrency: 'EUR',
        availability: availability(x.available !== false && inStock),
        ...(x.gtin ? { gtin13: x.gtin } : {}),
        url: offerUrl,
        seller: { '@id': ORG },
        ...(shippingDetails ? { shippingDetails } : {}),
      })),
    },
  }
}

/** Graphe JSON-LD complet d’une page. */
export function buildJsonLd(resolved: Resolved, site: Site, path: string, crumbs: Crumb[], allFaqs: Faq[] = []): Node {
  const url = absolute(path)
  const graph: (Node | null)[] = [organization(site), website(site), brand(site)]
  const webpage = (type: string, extra: Node = {}): Node => ({
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    inLanguage: localeTags[site.locale].hreflang,
    isPartOf: { '@id': WEBSITE },
    ...(crumbs.length > 1 ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    ...extra,
  })
  if (crumbs.length > 1) graph.push(breadcrumb(url, crumbs))

  switch (resolved.kind) {
    case 'page': {
      const page = resolved.doc as Page
      const type = page.pageType === 'home' ? 'WebPage' : page.schemaType || 'WebPage'
      const faqEntities =
        type === 'FAQPage'
          ? {
              mainEntity: allFaqs.map((f) => ({ '@type': 'Question', name: f.question, acceptedAnswer: { '@type': 'Answer', text: f.answer } })),
            }
          : {}
      graph.push(webpage(type, { name: page.meta?.title || page.title, description: page.enBref, about: { '@id': BRAND }, ...faqEntities }))
      if (page.pageType === 'home' || page.schemaType === 'AboutPage') graph.push(brandDetails(site))
      const faqs = (page.layout ?? [])
        .filter((b) => b.blockType === 'faq')
        .flatMap((b) => pick<Faq>((b as { faqs?: (Faq | number)[] }).faqs))
      // La page FAQ affiche toutes les questions : FAQPage est son type principal (géré dans page.tsx).
      if (page.schemaType !== 'FAQPage') graph.push(faqPage(faqs, url, `${url}#webpage`))
      break
    }
    case 'product': {
      const p = resolved.doc as Product
      graph.push(webpage('ItemPage', { name: p.name, mainEntity: { '@id': `${url}#product` } }))
      graph.push(productNode(p, site, url))
      graph.push(faqPage(pick<Faq>(p.faqs), url, `${url}#webpage`))
      break
    }
    case 'problem': {
      const pb = resolved.doc as Problem
      const products = pick<Product>(pb.recommendedProducts)
      graph.push(webpage('WebPage', { name: pb.title, description: pb.enBref, about: pb.label, lastReviewed: pb.updatedAt?.slice(0, 10) }))
      graph.push({
        '@type': 'ItemList',
        '@id': `${url}#products`,
        name: pb.label,
        itemListElement: products.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          url: (() => {
            const pp = docPath('products', site.locale, p)
            return pp ? absolute(pp) : undefined
          })(),
          name: p.name,
        })),
      })
      graph.push(faqPage(pick<Faq>(pb.faqs), url, `${url}#webpage`))
      break
    }
    case 'article': {
      const a = resolved.doc as Article
      const author = typeof a.author === 'object' ? (a.author as Author) : null
      const authorPath = author ? docPath('authors', site.locale, author) : null
      graph.push(webpage('WebPage', { name: a.title, mainEntity: { '@id': `${url}#article` } }))
      graph.push({
        '@type': 'Article',
        '@id': `${url}#article`,
        headline: a.title,
        description: a.enBref,
        image: imageUrl(a.image as Media),
        inLanguage: localeTags[site.locale].hreflang,
        datePublished: a.publishedAt,
        dateModified: a.dateModified || a.updatedAt,
        author: author
          ? { '@type': 'Organization', name: author.name, url: authorPath ? absolute(authorPath) : undefined, description: author.role }
          : { '@id': ORG },
        publisher: { '@id': ORG },
        about: pick<Problem>(a.problems).map((p) => p.label),
        mentions: pick<Product>(a.relatedProducts).map((p) => ({ '@type': 'Product', name: p.name, brand: { '@id': BRAND } })),
        citation: (a.sources ?? []).map((s) => ({
          '@type': 'CreativeWork',
          name: s.title,
          ...(s.publisher ? { publisher: s.publisher } : {}),
          ...(s.url ? { url: s.url } : {}),
        })),
        isPartOf: { '@id': WEBSITE },
        mainEntityOfPage: { '@id': `${url}#webpage` },
      })
      graph.push(faqPage(pick<Faq>(a.faqs), url, `${url}#webpage`))
      break
    }
    case 'category': {
      const c = resolved.doc as ArticleCategory
      graph.push(webpage('CollectionPage', { name: c.name, description: c.description }))
      break
    }
    case 'author': {
      const au = resolved.doc as Author
      graph.push(
        webpage('ProfilePage', {
          name: au.name,
          mainEntity: { '@type': 'Organization', name: au.name, description: au.bio, sameAs: (au.links ?? []).map((l) => l.url) },
        }),
      )
      break
    }
    case 'search':
      graph.push(webpage('SearchResultsPage'))
      break
  }
  return { '@context': 'https://schema.org', '@graph': graph.filter(Boolean) }
}

export const jsonLdScript = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c')
