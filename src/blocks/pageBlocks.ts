import type { Block } from 'payload'
import { linkField } from '@/fields/link'
import { problemIcons } from '@/collections/Problems'
import { TableBlock } from './articleBlocks'

/** Blocs réutilisables des pages (accueil, qui sommes-nous, professionnels, contact, légales…). */

const heading = { name: 'heading', label: 'Titre (H2)', type: 'text' as const }
const intro = { name: 'intro', label: 'Phrase d’introduction', type: 'textarea' as const }

export const HeroBlock: Block = {
  slug: 'hero',
  labels: { singular: 'Hero (haut de page)', plural: 'Heros' },
  fields: [
    {
      name: 'title',
      label: 'Titre H1',
      type: 'text',
      required: true,
      admin: { description: 'Un seul H1 par page : le hero doit être le premier bloc.' },
    },
    { name: 'text', label: 'Texte', type: 'textarea' },
    { name: 'image', label: 'Image', type: 'upload', relationTo: 'media' },
    {
      name: 'links',
      label: 'Boutons',
      type: 'array',
      maxRows: 2,
      admin: { description: 'Le premier est le bouton principal, le second un lien secondaire.' },
      fields: [linkField()],
    },
  ],
}

export const ProblemGridBlock: Block = {
  slug: 'problemGrid',
  labels: { singular: 'Grille de problèmes', plural: 'Grilles de problèmes' },
  fields: [
    heading,
    intro,
    {
      name: 'problems',
      label: 'Problèmes (vide = tous, dans l’ordre défini)',
      type: 'relationship',
      relationTo: 'problems',
      hasMany: true,
    },
  ],
}

export const ProductGridBlock: Block = {
  slug: 'productGrid',
  labels: { singular: 'Grille de produits', plural: 'Grilles de produits' },
  fields: [
    heading,
    intro,
    {
      name: 'products',
      label: 'Produits (vide = tous)',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
    },
    {
      name: 'groupByFamily',
      label: 'Regrouper par famille (catalogue)',
      type: 'checkbox',
      defaultValue: false,
    },
    { name: 'link', label: 'Lien sous la grille', type: 'array', maxRows: 1, fields: [linkField()] },
  ],
}

export const StepsBlock: Block = {
  slug: 'steps',
  labels: { singular: 'Étapes', plural: 'Étapes' },
  fields: [
    heading,
    intro,
    {
      name: 'style',
      label: 'Présentation',
      type: 'select',
      defaultValue: 'cards',
      options: [
        { label: 'Cartes numérotées (« Comment ça marche ? »)', value: 'cards' },
        { label: 'Liste numérotée (routine)', value: 'list' },
      ],
    },
    {
      name: 'items',
      label: 'Étapes',
      type: 'array',
      required: true,
      fields: [
        { name: 'title', label: 'Titre', type: 'text', required: true },
        { name: 'text', label: 'Texte', type: 'textarea' },
      ],
    },
  ],
}

export const FeaturesBlock: Block = {
  slug: 'features',
  labels: { singular: 'Atouts (pictos)', plural: 'Atouts' },
  fields: [
    heading,
    {
      name: 'items',
      label: 'Atouts',
      type: 'array',
      required: true,
      maxRows: 6,
      fields: [
        {
          name: 'icon',
          label: 'Picto',
          type: 'select',
          required: true,
          options: [
            { label: 'Camion (livraison)', value: 'truck' },
            { label: 'Bouclier (authentique)', value: 'shield' },
            { label: 'Étiquette (prix)', value: 'tag' },
            { label: 'Bulle (conseil)', value: 'chat' },
            { label: 'Boîte (stock)', value: 'box' },
            { label: 'Patte', value: 'paw' },
            ...problemIcons,
          ],
        },
        { name: 'title', label: 'Titre', type: 'text', required: true },
        { name: 'text', label: 'Texte', type: 'text' },
      ],
    },
  ],
}

export const DuoBlock: Block = {
  slug: 'duo',
  labels: { singular: 'Deux colonnes (marque / distributeur)', plural: 'Deux colonnes' },
  fields: [
    heading,
    {
      name: 'columns',
      label: 'Colonnes',
      type: 'array',
      minRows: 2,
      maxRows: 2,
      required: true,
      fields: [
        { name: 'image', label: 'Logo / image', type: 'upload', relationTo: 'media' },
        { name: 'title', label: 'Titre', type: 'text' },
        { name: 'text', label: 'Texte', type: 'textarea', required: true },
        { name: 'link', label: 'Lien', type: 'array', maxRows: 1, fields: [linkField()] },
      ],
    },
    { name: 'link', label: 'Lien sous les colonnes', type: 'array', maxRows: 1, fields: [linkField()] },
  ],
}

export const FaqBlock: Block = {
  slug: 'faq',
  labels: { singular: 'Questions fréquentes', plural: 'Questions fréquentes' },
  fields: [
    heading,
    {
      name: 'source',
      label: 'Questions affichées',
      type: 'select',
      defaultValue: 'selected',
      options: [
        { label: 'Sélection manuelle', value: 'selected' },
        { label: 'Toutes, par rubrique (page FAQ)', value: 'all' },
      ],
    },
    {
      name: 'faqs',
      label: 'Questions',
      type: 'relationship',
      relationTo: 'faqs',
      hasMany: true,
      admin: { condition: (_, s) => s?.source !== 'all' },
    },
    { name: 'link', label: 'Lien sous les questions', type: 'array', maxRows: 1, fields: [linkField()] },
  ],
}

export const CalloutBlock: Block = {
  slug: 'callout',
  labels: { singular: 'Encart (pro, contact…)', plural: 'Encarts' },
  fields: [
    { name: 'title', label: 'Titre', type: 'text', required: true },
    { name: 'text', label: 'Texte', type: 'text' },
    {
      name: 'tone',
      label: 'Couleur',
      type: 'select',
      defaultValue: 'navy',
      options: [
        { label: 'Bleu marine', value: 'navy' },
        { label: 'Crème', value: 'cream' },
      ],
    },
    { name: 'link', label: 'Bouton', type: 'array', maxRows: 1, fields: [linkField()] },
  ],
}

export const RichTextBlock: Block = {
  slug: 'richText',
  labels: { singular: 'Texte libre', plural: 'Textes libres' },
  fields: [
    heading,
    {
      name: 'citable',
      label: 'Phrase citable (début de section)',
      type: 'textarea',
      admin: { description: 'Affirmation courte et autonome (GEO), affichée en début de section.' },
    },
    { name: 'content', label: 'Texte', type: 'richText', required: true },
  ],
}

export const IdentityBlock: Block = {
  slug: 'identity',
  labels: { singular: 'Fiche d’identité de la marque', plural: 'Fiches d’identité' },
  fields: [
    heading,
    {
      name: 'note',
      type: 'ui',
      admin: { components: { Field: '@/admin/IdentityNote#IdentityNote' } },
    },
  ],
}

/** Renvoi vers Pet Beauty Store : page contact ou inscription professionnelle (pas de formulaire sur ce site). */
export const ContactCtaBlock: Block = {
  slug: 'contactCta',
  labels: { singular: 'Bouton vers Pet Beauty Store', plural: 'Boutons vers Pet Beauty Store' },
  fields: [
    heading,
    intro,
    {
      name: 'target',
      label: 'Destination',
      type: 'select',
      required: true,
      defaultValue: 'contact',
      options: [
        { label: 'Page contact de la boutique', value: 'contact' },
        { label: 'Inscription professionnelle', value: 'pro' },
      ],
      admin: { description: 'Les adresses se règlent dans Réglages du site → Boutique et livraison.' },
    },
    { name: 'buttonLabel', label: 'Texte du bouton', type: 'text', admin: { description: 'Vide : texte commun par défaut.' } },
    {
      name: 'showContactCard',
      label: 'Afficher les coordonnées (adresse, téléphone, e-mail)',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}

export const ArticleListBlock: Block = {
  slug: 'articleList',
  labels: { singular: 'Liste d’articles', plural: 'Listes d’articles' },
  fields: [
    heading,
    { name: 'category', label: 'Catégorie (vide = toutes)', type: 'relationship', relationTo: 'article-categories' },
    { name: 'limit', label: 'Nombre maximum', type: 'number', defaultValue: 12 },
  ],
}

export const pageBlocks: Block[] = [
  HeroBlock,
  ProblemGridBlock,
  ProductGridBlock,
  StepsBlock,
  FeaturesBlock,
  DuoBlock,
  FaqBlock,
  CalloutBlock,
  RichTextBlock,
  IdentityBlock,
  ContactCtaBlock,
  ArticleListBlock,
  TableBlock,
]
