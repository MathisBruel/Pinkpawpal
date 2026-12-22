import type { Block } from 'payload'

/** Blocs du corps d’article. Les titres de section sont des H2 formulés en questions. */

const heading = {
  name: 'heading',
  label: 'Titre de section (H2, en question)',
  type: 'text' as const,
  admin: { description: 'Facultatif. Ex. « Pourquoi les taches de larmes apparaissent-elles ? »' },
}

export const TextBlock: Block = {
  slug: 'text',
  labels: { singular: 'Texte', plural: 'Textes' },
  fields: [
    heading,
    {
      name: 'citable',
      label: 'Phrase citable (début de section)',
      type: 'textarea',
      admin: { description: 'Affirmation courte, factuelle et autonome, affichée en début de section (GEO).' },
    },
    { name: 'content', label: 'Texte', type: 'richText', required: true },
  ],
}

export const StepsBlock: Block = {
  slug: 'steps',
  labels: { singular: 'Étapes', plural: 'Étapes' },
  fields: [
    heading,
    {
      name: 'items',
      label: 'Étapes',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [
        { name: 'title', label: 'Titre court', type: 'text' },
        { name: 'text', label: 'Texte', type: 'textarea', required: true },
      ],
    },
  ],
}

export const ProductCalloutBlock: Block = {
  slug: 'productCallout',
  labels: { singular: 'Encart produits', plural: 'Encarts produits' },
  fields: [
    { name: 'heading', label: 'Titre', type: 'text', defaultValue: 'Les produits conseillés' },
    { name: 'products', label: 'Produits', type: 'relationship', relationTo: 'products', hasMany: true, required: true, maxRows: 4 },
    { name: 'note', label: 'Phrase d’introduction', type: 'textarea' },
  ],
}

export const QuoteBlock: Block = {
  slug: 'quote',
  labels: { singular: 'Citation', plural: 'Citations' },
  fields: [
    { name: 'text', label: 'Citation', type: 'textarea', required: true },
    { name: 'author', label: 'Auteur', type: 'text' },
    { name: 'role', label: 'Fonction', type: 'text' },
  ],
}

export const ImageBlock: Block = {
  slug: 'image',
  labels: { singular: 'Image', plural: 'Images' },
  fields: [
    { name: 'image', label: 'Image', type: 'upload', relationTo: 'media', required: true },
    { name: 'caption', label: 'Légende', type: 'text' },
  ],
}

export const MistakesBlock: Block = {
  slug: 'mistakes',
  labels: { singular: 'Erreurs à éviter', plural: 'Erreurs à éviter' },
  fields: [
    { name: 'heading', label: 'Titre', type: 'text', defaultValue: 'Les erreurs à éviter' },
    {
      name: 'items',
      label: 'Erreurs',
      type: 'array',
      required: true,
      fields: [{ name: 'text', label: 'Erreur', type: 'text', required: true }],
    },
  ],
}

export const TableBlock: Block = {
  slug: 'table',
  labels: { singular: 'Tableau comparatif', plural: 'Tableaux comparatifs' },
  fields: [
    heading,
    {
      name: 'columns',
      label: 'En-têtes de colonnes',
      type: 'array',
      required: true,
      minRows: 2,
      maxRows: 6,
      fields: [{ name: 'label', label: 'En-tête', type: 'text', required: true }],
    },
    {
      name: 'rows',
      label: 'Lignes',
      type: 'array',
      required: true,
      fields: [
        {
          name: 'cells',
          label: 'Cellules (dans l’ordre des colonnes)',
          type: 'array',
          required: true,
          fields: [{ name: 'value', label: 'Valeur', type: 'text', required: true }],
        },
      ],
    },
  ],
}

export const articleBlocks: Block[] = [TextBlock, StepsBlock, ProductCalloutBlock, QuoteBlock, ImageBlock, MistakesBlock, TableBlock]
