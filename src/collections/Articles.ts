import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'
import { articleBlocks } from '@/blocks/articleBlocks'
import { enBrefField } from '@/fields/enBref'
import { seoTab } from '@/fields/seoTab'
import { requiredIfValidated, translationStatusField } from '@/fields/translationStatus'
import { contentDefaults } from './shared'

/** À la publication : date de publication si absente, date de mise à jour = maintenant (sauf case cochée). */
const stampDates: CollectionBeforeChangeHook = ({ data, originalDoc }) => {
  if (data?._status !== 'published') return data
  const now = new Date().toISOString()
  if (!data.publishedAt && !originalDoc?.publishedAt) data.publishedAt = now
  if (!data.keepModifiedDate) data.dateModified = now
  data.keepModifiedDate = false
  return data
}

const defaults = contentDefaults('articles')

export const Articles: CollectionConfig = {
  slug: 'articles',
  labels: { singular: 'Article', plural: 'Articles (conseils)' },
  ...defaults,
  hooks: { ...defaults.hooks, beforeChange: [stampDates] },
  admin: {
    group: 'Contenus',
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'author', 'dateModified', '_status'],
  },
  defaultSort: '-publishedAt',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Article',
          fields: [
            {
              name: 'title',
              label: 'Titre H1 (formulé comme une question)',
              type: 'text',
              localized: true,
              validate: requiredIfValidated('Titre H1'),
              admin: { description: 'Ex. « Taches de larmes chez le chat persan : que faire ? »' },
            },
            enBrefField({
              label: 'Réponse courte (En bref)',
              description: 'Réponse directe à la question du titre, 40 à 60 mots. Obligatoire avant publication.',
            }),
            {
              name: 'keyPoints',
              label: 'Points clés',
              type: 'array',
              localized: true,
              maxRows: 6,
              labels: { singular: 'Point clé', plural: 'Points clés' },
              fields: [{ name: 'text', label: 'Point clé', type: 'text', required: true }],
            },
            {
              name: 'body',
              label: 'Corps de l’article',
              type: 'blocks',
              localized: true,
              blocks: articleBlocks,
            },
            {
              name: 'faqs',
              label: 'Questions fréquentes',
              type: 'relationship',
              relationTo: 'faqs',
              hasMany: true,
            },
            {
              name: 'sources',
              label: 'Sources',
              type: 'array',
              localized: true,
              labels: { singular: 'Source', plural: 'Sources' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'title', label: 'Titre', type: 'text', required: true, admin: { width: '50%' } },
                    { name: 'publisher', label: 'Éditeur / auteur', type: 'text', admin: { width: '25%' } },
                    { name: 'year', label: 'Année', type: 'text', admin: { width: '25%' } },
                  ],
                },
                { name: 'url', label: 'Adresse', type: 'text' },
              ],
            },
          ],
        },
        {
          label: 'Classement',
          fields: [
            { name: 'category', label: 'Catégorie', type: 'relationship', relationTo: 'article-categories', required: true },
            {
              name: 'problems',
              label: 'Problèmes liés (2 à 3 liens internes)',
              type: 'relationship',
              relationTo: 'problems',
              hasMany: true,
            },
            { name: 'relatedProducts', label: 'Produits cités', type: 'relationship', relationTo: 'products', hasMany: true },
            {
              name: 'pillar',
              label: 'Article pilier',
              type: 'checkbox',
              defaultValue: false,
              admin: { description: 'Article principal d’un problème (plan éditorial).' },
            },
            { name: 'image', label: 'Image principale', type: 'upload', relationTo: 'media' },
          ],
        },
        seoTab(),
      ],
    },
    { name: 'author', label: 'Auteur', type: 'relationship', relationTo: 'authors', required: true, admin: { position: 'sidebar' } },
    {
      name: 'publishedAt',
      label: 'Publié le',
      type: 'date',
      admin: { position: 'sidebar', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' } },
    },
    {
      name: 'dateModified',
      label: 'Mis à jour le',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' },
        description: 'Mise à jour automatiquement à chaque publication. Révision conseillée tous les 6 mois.',
      },
    },
    {
      name: 'keepModifiedDate',
      label: 'Correction mineure : ne pas changer la date de mise à jour',
      type: 'checkbox',
      defaultValue: false,
      admin: { position: 'sidebar' },
    },
    translationStatusField,
  ],
}
