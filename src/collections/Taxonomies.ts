import type { CollectionConfig } from 'payload'
import { anyRole, staff } from '@/access/roles'
import { revalidateCollection, revalidateCollectionDelete } from '@/hooks/revalidate'
import { slugRedirects } from '@/hooks/slugRedirects'
import { seoTab } from '@/fields/seoTab'
import { slugField } from '@/fields/slug'
import { isLocaleValidated, requiredIfValidated, translationStatusField } from '@/fields/translationStatus'

const simpleAccess = { read: () => true, create: staff, update: anyRole, delete: staff }

export const ArticleCategories: CollectionConfig = {
  slug: 'article-categories',
  labels: { singular: 'Catégorie de conseils', plural: 'Catégories de conseils' },
  access: simpleAccess,
  admin: { group: 'Classement', useAsTitle: 'name', defaultColumns: ['name', 'order'] },
  defaultSort: 'order',
  hooks: {
    afterChange: [slugRedirects('article-categories'), revalidateCollection('article-categories')],
    afterDelete: [revalidateCollectionDelete('article-categories')],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Catégorie',
          fields: [
            { name: 'name', label: 'Nom', type: 'text', localized: true, required: true },
            { name: 'description', label: 'Description', type: 'textarea', localized: true },
            { name: 'order', label: 'Ordre', type: 'number', defaultValue: 100 },
          ],
        },
        seoTab({ slugFrom: 'name' }),
      ],
    },
    translationStatusField,
  ],
}

export const Authors: CollectionConfig = {
  slug: 'authors',
  labels: { singular: 'Auteur', plural: 'Auteurs' },
  access: simpleAccess,
  admin: { group: 'Classement', useAsTitle: 'name', defaultColumns: ['name', 'role'] },
  hooks: {
    afterChange: [slugRedirects('authors'), revalidateCollection('authors')],
    afterDelete: [revalidateCollectionDelete('authors')],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Auteur',
          fields: [
            { name: 'name', label: 'Nom', type: 'text', required: true },
            { name: 'role', label: 'Rôle', type: 'text', localized: true, required: true },
            { name: 'bio', label: 'Biographie', type: 'textarea', localized: true, required: true },
            { name: 'photo', label: 'Photo', type: 'upload', relationTo: 'media' },
            {
              name: 'links',
              label: 'Liens (profils, site)',
              type: 'array',
              admin: { description: 'Repris dans le JSON-LD (sameAs) de la page auteur.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', label: 'Libellé', type: 'text', required: true, admin: { width: '40%' } },
                    { name: 'url', label: 'Adresse', type: 'text', required: true, admin: { width: '60%' } },
                  ],
                },
              ],
            },
          ],
        },
        seoTab({ slugFrom: 'name' }),
      ],
    },
    translationStatusField,
  ],
}

export const ProductFamilies: CollectionConfig = {
  slug: 'product-families',
  labels: { singular: 'Famille de produits', plural: 'Familles de produits' },
  access: simpleAccess,
  admin: { group: 'Classement', useAsTitle: 'name', defaultColumns: ['name', 'order'] },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateCollection('product-families')] },
  fields: [
    { name: 'name', label: 'Nom', type: 'text', localized: true, required: true },
    { name: 'description', label: 'Description courte', type: 'textarea', localized: true },
    { name: 'order', label: 'Ordre', type: 'number', defaultValue: 100 },
    slugField('name'),
  ],
}

export const Faqs: CollectionConfig = {
  slug: 'faqs',
  labels: { singular: 'Question fréquente', plural: 'Questions fréquentes' },
  access: simpleAccess,
  admin: {
    group: 'Contenus',
    useAsTitle: 'question',
    defaultColumns: ['question', 'rubric', 'showOn', 'order'],
    description: 'Réponses courtes (2 phrases maximum) qui commencent par « Oui », « Non » ou le fait demandé.',
  },
  defaultSort: 'order',
  hooks: { afterChange: [revalidateCollection('faqs')], afterDelete: [revalidateCollectionDelete('faqs')] },
  fields: [
    { name: 'question', label: 'Question', type: 'text', localized: true, validate: requiredIfValidated('Question') },
    {
      name: 'answer',
      label: 'Réponse',
      type: 'textarea',
      localized: true,
      admin: { rows: 3 },
      validate: (value: unknown, args: Parameters<typeof isLocaleValidated>[0]) => {
        if (!value || typeof value !== 'string') return isLocaleValidated(args) ? 'Réponse obligatoire.' : true
        // Les abréviations (« N° », « No. », « Nr. », « M. »…) ne terminent pas une phrase.
        const sentences = value
          .replace(/\b(No|Nr|Núm|Dr|St|M|Mme|etc|ca|z\.B|bzw)\.\s/gi, '$1 ')
          .trim()
          .split(/(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Þ0-9«"])/u)
          .filter(Boolean)
        return sentences.length <= 2 || `2 phrases maximum (actuellement ${sentences.length}).`
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'rubric',
          label: 'Rubrique',
          type: 'select',
          required: true,
          admin: { width: '40%' },
          options: [
            { label: 'Acheter PinkPawPal', value: 'buy' },
            { label: 'La marque', value: 'brand' },
            { label: 'Utiliser les produits', value: 'usage' },
            { label: 'Problèmes de pelage', value: 'problems' },
            { label: 'Professionnels', value: 'pros' },
            { label: 'Livraison', value: 'shipping' },
          ],
        },
        {
          name: 'showOn',
          label: 'Afficher aussi sur',
          type: 'select',
          hasMany: true,
          admin: { width: '40%', description: 'La page « Questions fréquentes » affiche toutes les questions.' },
          options: [
            { label: 'Accueil', value: 'home' },
            { label: 'Professionnels', value: 'pros' },
            { label: 'Qui sommes-nous', value: 'about' },
            { label: 'Contact', value: 'contact' },
            { label: 'Produits (liste)', value: 'products' },
          ],
        },
        { name: 'order', label: 'Ordre', type: 'number', defaultValue: 100, admin: { width: '20%' } },
      ],
    },
    translationStatusField,
  ],
}
