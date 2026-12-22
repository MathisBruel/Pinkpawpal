import type { Field } from 'payload'

/** Lien de menu : contenu interne (URL traduite automatiquement) ou adresse libre. */
export const linkField = (name = 'link', label = 'Lien'): Field => ({
  name,
  label,
  type: 'group',
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          label: 'Type',
          type: 'radio',
          defaultValue: 'internal',
          options: [
            { label: 'Contenu du site', value: 'internal' },
            { label: 'Adresse libre', value: 'custom' },
          ],
          admin: { layout: 'horizontal', width: '50%' },
        },
      ],
    },
    {
      name: 'reference',
      label: 'Contenu',
      type: 'relationship',
      relationTo: ['pages', 'problems', 'products', 'articles', 'article-categories'],
      admin: { condition: (_, s) => s?.type !== 'custom' },
    },
    {
      name: 'url',
      label: 'Adresse',
      type: 'text',
      localized: true,
      admin: { condition: (_, s) => s?.type === 'custom' },
    },
    { name: 'label', label: 'Libellé', type: 'text', localized: true, required: true },
  ],
})
