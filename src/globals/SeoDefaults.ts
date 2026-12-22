import type { GlobalConfig } from 'payload'
import { staff } from '@/access/roles'
import { revalidateGlobal } from '@/hooks/revalidate'

export const SeoDefaults: GlobalConfig = {
  slug: 'seo-defaults',
  label: 'SEO par défaut',
  admin: { group: 'Réglages' },
  access: { read: () => true, update: staff },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      name: 'siteName',
      label: 'Nom du site',
      type: 'text',
      localized: true,
      required: true,
      defaultValue: 'PinkPawPal France',
    },
    {
      name: 'titleTemplate',
      label: 'Gabarit de titre',
      type: 'text',
      localized: true,
      required: true,
      defaultValue: '%s – PinkPawPal France',
      admin: { description: '« %s » est remplacé par le titre de la page. Utilisé quand le titre SEO est vide.' },
    },
    {
      name: 'productTitleTemplate',
      label: 'Gabarit de titre — fiches produit',
      type: 'text',
      localized: true,
      defaultValue: '%s PinkPawPal – prix et conseils',
    },
    {
      name: 'defaultDescription',
      label: 'Description par défaut',
      type: 'textarea',
      localized: true,
      maxLength: 155,
    },
    {
      name: 'shareImage',
      label: 'Image de partage par défaut (1200 × 630)',
      type: 'upload',
      relationTo: 'media',
    },
  ],
}
