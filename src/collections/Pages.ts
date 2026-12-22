import type { CollectionConfig } from 'payload'
import { pageBlocks } from '@/blocks/pageBlocks'
import { enBrefField } from '@/fields/enBref'
import { seoTab } from '@/fields/seoTab'
import { requiredIfValidated, translationStatusField } from '@/fields/translationStatus'
import { contentDefaults } from './shared'

export const Pages: CollectionConfig = {
  slug: 'pages',
  labels: { singular: 'Page', plural: 'Pages' },
  ...contentDefaults('pages'),
  admin: {
    group: 'Contenus',
    useAsTitle: 'title',
    defaultColumns: ['title', 'pageType', 'slug', '_status'],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contenu',
          fields: [
            {
              name: 'title',
              label: 'Titre de la page',
              type: 'text',
              localized: true,
              validate: requiredIfValidated('Titre de la page'),
              admin: { description: 'Nom de la page (fil d’Ariane, menus, titre SEO par défaut).' },
            },
            enBrefField(),
            {
              name: 'layout',
              label: 'Blocs de la page',
              type: 'blocks',
              localized: true,
              blocks: pageBlocks,
            },
          ],
        },
        seoTab(),
      ],
    },
    {
      name: 'pageType',
      label: 'Gabarit',
      type: 'select',
      required: true,
      defaultValue: 'standard',
      options: [
        { label: 'Accueil', value: 'home' },
        { label: 'Trouver une solution (liste des problèmes)', value: 'solutions' },
        { label: 'Produits (catalogue)', value: 'products' },
        { label: 'Conseils (liste des articles)', value: 'articles' },
        { label: 'Page standard', value: 'standard' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Accueil, Solutions, Produits et Conseils ont une adresse fixe ; le slug ne s’applique qu’aux pages standard.',
      },
    },
    {
      name: 'schemaType',
      label: 'Type schema.org',
      type: 'select',
      defaultValue: 'WebPage',
      options: [
        { label: 'WebPage', value: 'WebPage' },
        { label: 'AboutPage (Qui sommes-nous)', value: 'AboutPage' },
        { label: 'ContactPage (Contact, Professionnels)', value: 'ContactPage' },
        { label: 'FAQPage (Questions fréquentes)', value: 'FAQPage' },
        { label: 'CollectionPage (listes)', value: 'CollectionPage' },
      ],
      admin: { position: 'sidebar' },
    },
    {
      name: 'navKey',
      label: 'Repère de menu actif',
      type: 'text',
      admin: { position: 'sidebar', description: 'Facultatif. Souligne l’entrée de menu correspondante.' },
    },
    translationStatusField,
  ],
}
