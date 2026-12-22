import type { Locale } from '@/i18n/locales'

/**
 * Segments d’URL traduits par gabarit. Les slugs des contenus se modifient dans le
 * back-office ; ces segments de premier niveau sont fixes (voir README).
 */
export const routeSegments = {
  solutions: { fr: 'solutions', en: 'solutions', it: 'soluzioni', es: 'soluciones', de: 'loesungen' },
  products: { fr: 'produits', en: 'products', it: 'prodotti', es: 'productos', de: 'produkte' },
  articles: { fr: 'conseils', en: 'advice', it: 'consigli', es: 'consejos', de: 'ratgeber' },
  authors: { fr: 'auteurs', en: 'authors', it: 'autori', es: 'autores', de: 'autoren' },
} as const satisfies Record<string, Record<Locale, string>>

export type RoutedCollection = 'products' | 'problems' | 'articles' | 'authors' | 'pages' | 'article-categories'

/** Construit le chemin public d’un contenu, ex. /fr/produits/shampooing-blanchissant-whitening-n5/ */
export type PageType = 'home' | 'solutions' | 'products' | 'articles' | 'standard'

export const buildPath = (
  collection: RoutedCollection,
  locale: Locale,
  slug?: string | null,
  pageType?: PageType | null,
): string => {
  const s = slug ? `${slug}/` : ''
  switch (collection) {
    case 'products':
      return `/${locale}/${routeSegments.products[locale]}/${s}`
    case 'problems':
      return `/${locale}/${routeSegments.solutions[locale]}/${s}`
    case 'articles':
      return `/${locale}/${routeSegments.articles[locale]}/${s}`
    case 'article-categories':
      return `/${locale}/${routeSegments.articles[locale]}/${s ? `c/${s}` : ''}`
    case 'authors':
      return `/${locale}/${routeSegments.authors[locale]}/${s}`
    case 'pages':
      // Les pages « index » (accueil, solutions, produits, conseils) ont l’URL de leur gabarit.
      if (pageType === 'home') return `/${locale}/`
      if (pageType === 'solutions') return `/${locale}/${routeSegments.solutions[locale]}/`
      if (pageType === 'products') return `/${locale}/${routeSegments.products[locale]}/`
      if (pageType === 'articles') return `/${locale}/${routeSegments.articles[locale]}/`
      return `/${locale}/${s}`
  }
}
