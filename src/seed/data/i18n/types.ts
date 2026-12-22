import type { Locale } from '@/i18n/locales'

/**
 * Traduction d’une langue (EN, IT, ES, DE) pour le seed. Les noms, slugs et liens d’achat des
 * produits et problèmes sont dans products.ts / editorial.ts ; ce fichier porte tout le reste.
 * Les pages reprennent la même structure de blocs que le français (références « page:… »).
 */
export type Translation = {
  locale: Exclude<Locale, 'fr'>
  ui: Record<string, Record<string, string>>
  identity: {
    citableSentence: string
    activity: string
    origin: string
    founders: string[]
    foundersSummary: string
    cattery: string
    specialty: string
    distributorStatus: string
    delivery: string
    rangeSummary: string
    priceRange: string
    numbering: string
  }
  settings: { freeShippingZone: string; llmsIntro: string; seoDescription: string }
  /** Libellés de taille : libellé français → libellé traduit. */
  sizes: Record<string, string>
  nav: {
    header: Record<string, string>
    shopLinkLabel: string
    footerTagline: string
    footerColumns: { title: string; links: string[] }[]
    legal: string[]
    copyright: string
  }
  families: Record<string, { name: string; description: string }>
  categories: Record<string, { name: string; slug: string; description?: string }>
  author: { role: string; bio: string }
  faqs: Record<string, { question: string; answer: string }>
  products: Record<
    number,
    {
      cardText: string
      enBref: string
      benefits: string[]
      usage: string[]
      description: string[]
      actives: string
      freeFrom?: string
      sizeLabels?: Record<string, string>
      metaTitle?: string
    }
  >
  problems: Record<
    string,
    { title: string; symptoms: string; enBref: string; steps: string[]; body: string; vetWarning: string; metaTitle: string }
  >
  article: {
    title: string
    metaTitle: string
    enBref: string
    keyPoints: string[]
    body: Record<string, unknown>[]
    sourceNote?: string
  }
  pages: Record<string, { title: string; slug: string; enBref: string; metaTitle?: string; layout: Record<string, unknown>[] }>
}
