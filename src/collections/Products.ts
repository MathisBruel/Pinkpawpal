import type { CollectionBeforeChangeHook, CollectionConfig } from 'payload'
import { enBrefField } from '@/fields/enBref'
import { seoTab } from '@/fields/seoTab'
import { requiredIfValidated, translationStatusField } from '@/fields/translationStatus'
import { contentDefaults } from './shared'

/** Prix « dès » = plus petit prix des tailles disponibles. */
const computeFromPrice: CollectionBeforeChangeHook = ({ data }) => {
  const prices = ((data?.sizes ?? []) as { available?: boolean; price?: number }[])
    .filter((s) => s?.available !== false)
    .map((s) => s?.price)
    .filter((p): p is number => typeof p === 'number' && p > 0)
  if (prices.length) data.fromPrice = Math.min(...prices)
  return data
}

const defaults = contentDefaults('products')

export const Products: CollectionConfig = {
  slug: 'products',
  labels: { singular: 'Produit', plural: 'Produits' },
  ...defaults,
  hooks: { ...defaults.hooks, beforeChange: [computeFromPrice] },
  admin: {
    group: 'Contenus',
    useAsTitle: 'name',
    defaultColumns: ['name', 'number', 'family', 'fromPrice', 'pbsId', '_status'],
    listSearchableFields: ['name', 'rangeName', 'pbsId'],
  },
  defaultSort: 'sortOrder',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Produit',
          fields: [
            {
              name: 'name',
              label: 'Nom descriptif',
              type: 'text',
              localized: true,
              validate: requiredIfValidated('Nom descriptif'),
              admin: { description: 'Dans la langue du visiteur, ex. « Shampooing blanchissant ».' },
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'rangeName',
                  label: 'Nom de gamme (anglais)',
                  type: 'text',
                  required: true,
                  admin: { width: '50%', description: 'Ex. « Whitening & Silky Shampoo ».' },
                },
                {
                  name: 'number',
                  label: 'Numéro (N°)',
                  type: 'number',
                  min: 1,
                  max: 99,
                  admin: { width: '25%', description: 'Numéro sur l’emballage. Vide pour compléments et outils.' },
                },
                {
                  name: 'sortOrder',
                  label: 'Ordre d’affichage',
                  type: 'number',
                  defaultValue: 100,
                  admin: { width: '25%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'family',
                  label: 'Famille',
                  type: 'relationship',
                  relationTo: 'product-families',
                  required: true,
                  admin: { width: '50%' },
                },
                {
                  name: 'animals',
                  label: 'Animaux',
                  type: 'select',
                  hasMany: true,
                  required: true,
                  defaultValue: ['cat', 'dog'],
                  options: [
                    { label: 'Chat', value: 'cat' },
                    { label: 'Chien', value: 'dog' },
                  ],
                  admin: { width: '50%' },
                },
              ],
            },
            {
              name: 'problems',
              label: 'Problèmes traités',
              type: 'relationship',
              relationTo: 'problems',
              hasMany: true,
            },
            {
              name: 'cardText',
              label: 'Accroche (cartes produit)',
              type: 'textarea',
              localized: true,
              validate: requiredIfValidated('Accroche'),
              maxLength: 120,
              admin: { rows: 2, description: 'Une phrase, 120 caractères maximum, affichée sur les cartes.' },
            },
            enBrefField({
              description:
                'Résumé du produit en 40 à 60 mots : pour qui, ce qu’il fait, ce qu’il ne contient pas. Obligatoire avant publication.',
            }),
            {
              name: 'benefits',
              label: 'Points forts (liste à coches)',
              type: 'array',
              localized: true,
              maxRows: 6,
              labels: { singular: 'Point fort', plural: 'Points forts' },
              fields: [{ name: 'text', label: 'Texte', type: 'text', required: true }],
            },
            {
              name: 'description',
              label: 'Description',
              type: 'richText',
              localized: true,
              admin: { description: 'Texte inédit — ne jamais copier les fiches Pet Beauty Store ou pinkpawpal.com.' },
            },
            {
              name: 'usageSteps',
              label: 'Mode d’emploi (étapes)',
              type: 'array',
              localized: true,
              labels: { singular: 'Étape', plural: 'Étapes' },
              fields: [{ name: 'text', label: 'Étape', type: 'textarea', required: true }],
            },
          ],
        },
        {
          label: 'Composition et prix',
          fields: [
            {
              name: 'actives',
              label: 'Actifs clés',
              type: 'text',
              localized: true,
              admin: { description: 'Ex. « Collagène, huile de coco, pois papillon ».' },
            },
            {
              name: 'freeFrom',
              label: 'Sans',
              type: 'text',
              localized: true,
              admin: { description: 'Ex. « Javel, parabènes, sulfates, silicone ».' },
            },
            {
              name: 'sizes',
              label: 'Tailles et prix',
              type: 'array',
              labels: { singular: 'Taille', plural: 'Tailles' },
              admin: { description: 'Prix publics Pet Beauty Store (TTC). Le prix « dès » est calculé automatiquement.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'label',
                      label: 'Libellé',
                      type: 'text',
                      localized: true,
                      validate: requiredIfValidated('Libellé de taille'),
                      admin: { width: '30%' },
                    },
                    { name: 'volume', label: 'Contenance', type: 'text', admin: { width: '20%' } },
                    {
                      name: 'price',
                      label: 'Prix (€)',
                      type: 'number',
                      min: 0,
                      required: true,
                      admin: { width: '20%', step: 0.01 },
                    },
                    { name: 'available', label: 'Disponible', type: 'checkbox', defaultValue: true, admin: { width: '15%' } },
                  ],
                },
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'gtin',
                      label: 'EAN de la taille',
                      type: 'text',
                      admin: { width: '30%' },
                      validate: (v: unknown) => !v || /^\d{8,14}$/.test(String(v)) || '8 à 14 chiffres.',
                    },
                    {
                      name: 'combinationId',
                      label: 'ID déclinaison PrestaShop',
                      type: 'number',
                      admin: { width: '30%', description: 'Sert à la synchronisation des prix.' },
                    },
                  ],
                },
              ],
            },
            {
              type: 'row',
              fields: [
                {
                  name: 'fromPrice',
                  label: 'Prix « dès » (€)',
                  type: 'number',
                  admin: { readOnly: true, width: '25%', description: 'Calculé depuis les tailles.' },
                },
                {
                  name: 'priceCheckedAt',
                  label: 'Prix relevés le',
                  type: 'date',
                  admin: { width: '25%', date: { pickerAppearance: 'dayOnly', displayFormat: 'dd/MM/yyyy' } },
                },
                {
                  name: 'priceSyncAlert',
                  label: 'Écart de prix signalé',
                  type: 'text',
                  admin: { readOnly: true, width: '50%', description: 'Renseigné par la synchronisation nocturne PrestaShop.' },
                },
              ],
            },
          ],
        },
        {
          label: 'Pet Beauty Store',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'pbsId',
                  label: 'ID produit Pet Beauty Store',
                  type: 'number',
                  required: true,
                  unique: true,
                  admin: { width: '33%' },
                },
                {
                  name: 'gtin',
                  label: 'GTIN / EAN-13 (produit sans taille)',
                  type: 'text',
                  admin: { width: '33%' },
                  validate: (v: unknown) => !v || /^\d{8,14}$/.test(String(v)) || '8 à 14 chiffres.',
                },
                { name: 'inStock', label: 'En stock', type: 'checkbox', defaultValue: true, admin: { width: '33%' } },
              ],
            },
            {
              name: 'buyPath',
              label: 'Lien d’achat (langue en cours)',
              type: 'text',
              localized: true,
              validate: (v: unknown, args: Parameters<ReturnType<typeof requiredIfValidated>>[1]) =>
                v ? String(v).startsWith('/') || 'Doit commencer par « / ».' : requiredIfValidated('Lien d’achat')(v, args),
              admin: {
                description:
                  'Chemin de la fiche Pet Beauty Store dans cette langue, ex. « /fr/…/3670-….html ». Le domaine et les paramètres UTM sont ajoutés automatiquement.',
              },
            },
          ],
        },
        {
          label: 'Médias et liens',
          fields: [
            {
              name: 'gallery',
              label: 'Galerie (la première image est l’image principale)',
              type: 'upload',
              relationTo: 'media',
              hasMany: true,
              required: true,
            },
            {
              name: 'faqs',
              label: 'Questions sur ce produit',
              type: 'relationship',
              relationTo: 'faqs',
              hasMany: true,
            },
            {
              name: 'relatedProducts',
              label: 'Souvent utilisés avec (3 à 4)',
              type: 'relationship',
              relationTo: 'products',
              hasMany: true,
              maxRows: 4,
              filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
            },
          ],
        },
        seoTab({ slugFrom: 'name' }),
      ],
    },
    translationStatusField,
  ],
}
