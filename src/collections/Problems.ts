import type { CollectionConfig } from 'payload'
import { enBrefField } from '@/fields/enBref'
import { seoTab } from '@/fields/seoTab'
import { requiredIfValidated, translationStatusField } from '@/fields/translationStatus'
import { contentDefaults } from './shared'

/** Pictos disponibles (dessinés en SVG dans le site, angles droits). */
export const problemIcons = [
  { label: 'Œil (taches de larmes)', value: 'eye' },
  { label: 'Goutte (poil qui jaunit)', value: 'drop' },
  { label: 'Peigne (poil gras, nœuds)', value: 'comb' },
  { label: 'Peau (démangeaisons)', value: 'skin' },
  { label: 'Oreille', value: 'ear' },
  { label: 'Étoile (pelage terne)', value: 'spark' },
  { label: 'Trophée (exposition)', value: 'trophy' },
]

export const Problems: CollectionConfig = {
  slug: 'problems',
  labels: { singular: 'Problème / solution', plural: 'Problèmes / solutions' },
  ...contentDefaults('problems'),
  admin: {
    group: 'Contenus',
    useAsTitle: 'label',
    defaultColumns: ['label', 'icon', 'sortOrder', '_status'],
  },
  defaultSort: 'sortOrder',
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contenu',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'label',
                  label: 'Libellé (sélecteur et cartes)',
                  type: 'text',
                  localized: true,
                  validate: requiredIfValidated('Libellé'),
                  admin: { width: '50%', description: 'Ex. « Taches de larmes autour des yeux ».' },
                },
                { name: 'icon', label: 'Picto', type: 'select', options: problemIcons, required: true, admin: { width: '25%' } },
                { name: 'sortOrder', label: 'Ordre', type: 'number', defaultValue: 100, admin: { width: '25%' } },
              ],
            },
            {
              name: 'title',
              label: 'Titre H1 (formulé comme une question)',
              type: 'text',
              localized: true,
              validate: requiredIfValidated('Titre H1'),
              admin: { description: 'Ex. « Comment enlever les taches de larmes chez le chat et le chien ? »' },
            },
            {
              name: 'symptoms',
              label: 'Symptômes',
              type: 'textarea',
              localized: true,
              validate: requiredIfValidated('Symptômes'),
              admin: { description: 'Ce que le propriétaire observe, en une ou deux phrases.' },
            },
            enBrefField({
              label: 'Que faire ? (En bref)',
              description: 'Réponse directe en 40 à 60 mots, compréhensible hors contexte. Obligatoire avant publication.',
            }),
            {
              name: 'steps',
              label: 'Étape par étape',
              type: 'array',
              localized: true,
              labels: { singular: 'Étape', plural: 'Étapes' },
              fields: [{ name: 'text', label: 'Étape', type: 'textarea', required: true }],
            },
            {
              name: 'body',
              label: 'Explications complémentaires',
              type: 'richText',
              localized: true,
              admin: { description: 'Causes, conseils de prévention… (sections titrées en questions).' },
            },
            {
              name: 'vetWarning',
              label: 'Avertissement vétérinaire',
              type: 'textarea',
              localized: true,
              validate: requiredIfValidated('Avertissement vétérinaire'),
              defaultValue:
                'Ces conseils ne remplacent pas l’avis d’un vétérinaire. En cas de rougeur, de douleur ou si le problème dure, consultez-le.',
            },
          ],
        },
        {
          label: 'Liens',
          fields: [
            {
              name: 'recommendedProducts',
              label: 'Produits conseillés',
              type: 'relationship',
              relationTo: 'products',
              hasMany: true,
              required: true,
            },
            {
              name: 'relatedArticles',
              label: 'Articles liés',
              type: 'relationship',
              relationTo: 'articles',
              hasMany: true,
            },
            { name: 'faqs', label: 'Questions fréquentes', type: 'relationship', relationTo: 'faqs', hasMany: true },
          ],
        },
        seoTab({ slugFrom: 'label' }),
      ],
    },
    translationStatusField,
  ],
}
