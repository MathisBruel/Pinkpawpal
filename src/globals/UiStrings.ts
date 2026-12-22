import type { Field, GlobalConfig } from 'payload'
import { anyRole } from '@/access/roles'
import { revalidateGlobal } from '@/hooks/revalidate'

/**
 * Textes communs de l’interface, par langue. Les valeurs par défaut sont les textes français
 * de la maquette ; les autres langues se remplissent dans le back-office.
 */
export const uiStringGroups = {
  buttons: {
    label: 'Boutons et liens',
    keys: {
      buy: 'Acheter',
      buyOnShop: 'Acheter sur Pet Beauty Store',
      from: 'dès',
      seeProduct: 'Voir le produit',
      seeAllProducts: 'Voir tous les produits',
      findSolution: 'Trouver une solution',
      readArticle: 'Lire l’article',
      allQuestions: 'Toutes les questions',
      contactShop: 'Contacter Pet Beauty Store',
      createProAccount: 'Créer mon compte professionnel',
      chooseSize: 'Choisissez la taille',
      menu: 'Menu',
      closeMenu: 'Fermer le menu',
      skipToContent: 'Aller au contenu',
    },
  },
  labels: {
    label: 'Libellés',
    keys: {
      home: 'Accueil',
      breadcrumb: 'Fil d’Ariane',
      inShort: 'En bref :',
      whatToDo: 'Que faire ?',
      stepByStep: 'Étape par étape',
      recommendedProducts: 'Les produits conseillés',
      howToUse: 'Comment l’utiliser ?',
      composition: 'Composition et informations',
      keyIngredients: 'Ingrédients clés',
      freeFrom: 'Sans',
      forAnimals: 'Pour',
      sizes: 'Tailles',
      cats: 'Chats',
      dogs: 'Chiens',
      catsAndDogs: 'Chats et chiens',
      brand: 'Marque',
      shopReference: 'Référence Pet Beauty Store',
      productQuestions: 'Questions sur ce produit',
      oftenUsedWith: 'Souvent utilisés avec',
      keyPoints: 'Points clés',
      sources: 'Sources',
      faq: 'Questions fréquentes',
      by: 'Par',
      updatedOn: 'mis à jour le',
      publishedOn: 'publié le',
      readingTime: 'lecture {n} min',
      relatedArticles: 'Pour aller plus loin',
      myPetHas: 'Mon animal a…',
      chooseProblem: 'Choisir le problème',
      chooseLanguage: 'Choisir la langue',
      mainNav: 'Navigation principale',
      byProblem: 'Par problème',
      allArticles: 'Tous les articles',
      number: 'N°',
      shipping: 'Livraison offerte dès {amount} en France métropolitaine. Livraison dans toute l’Europe.',
    },
  },
  errors: {
    label: 'Page 404 et erreurs',
    keys: {
      notFoundTitle: 'Page introuvable',
      notFoundText: 'Cette page n’existe pas ou a changé d’adresse. Voici où trouver ce que vous cherchez.',
      search: 'Rechercher',
      searchPlaceholder: 'Un produit, un problème…',
    },
  },
  consent: {
    label: 'Bandeau cookies',
    keys: {
      title: 'Mesure d’audience',
      text: 'Nous aimerions mesurer la fréquentation du site pour l’améliorer. Aucune donnée n’est collectée sans votre accord.',
      accept: 'Accepter',
      refuse: 'Refuser',
      more: 'En savoir plus',
    },
  },
} as const

export type UiStrings = {
  [G in keyof typeof uiStringGroups]: { [K in keyof (typeof uiStringGroups)[G]['keys']]: string }
}

const fields: Field[] = Object.entries(uiStringGroups).map(([group, def]) => ({
  name: group,
  label: def.label,
  type: 'group',
  fields: Object.entries(def.keys).map(([key, fr]) => ({
    name: key,
    type: 'text',
    localized: true,
    label: fr,
    defaultValue: ({ locale }: { locale?: string }) => (locale === 'fr' ? fr : undefined),
    admin: { placeholder: fr },
  })),
}))

export const UiStringsGlobal: GlobalConfig = {
  slug: 'ui-strings',
  label: 'Textes communs',
  admin: {
    group: 'Réglages',
    description: 'Boutons, libellés, formulaires, messages d’erreur. Choisissez la langue en haut de l’écran.',
  },
  access: { read: () => true, update: anyRole },
  hooks: { afterChange: [revalidateGlobal] },
  fields,
}
