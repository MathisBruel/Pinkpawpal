import type { GlobalConfig } from 'payload'
import { anyRole } from '@/access/roles'
import { linkField } from '@/fields/link'
import { revalidateGlobal } from '@/hooks/revalidate'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  label: 'Menus',
  admin: { group: 'Réglages' },
  access: { read: () => true, update: anyRole },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'En-tête',
          fields: [
            {
              name: 'header',
              label: 'Menu principal',
              type: 'array',
              maxRows: 8,
              fields: [linkField(), { name: 'navKey', label: 'Repère (menu actif)', type: 'text' }],
            },
            {
              name: 'shopLinkLabel',
              label: 'Libellé du lien boutique',
              type: 'text',
              localized: true,
              defaultValue: 'Boutique Pet Beauty Store',
            },
          ],
        },
        {
          label: 'Pied de page',
          fields: [
            {
              name: 'footerTagline',
              label: 'Phrase sous les logos',
              type: 'textarea',
              localized: true,
            },
            {
              name: 'footerColumns',
              label: 'Colonnes de liens',
              type: 'array',
              maxRows: 3,
              fields: [
                { name: 'title', label: 'Titre', type: 'text', localized: true, required: true },
                { name: 'links', label: 'Liens', type: 'array', fields: [linkField()] },
                {
                  name: 'showSocials',
                  label: 'Ajouter les réseaux sociaux',
                  type: 'checkbox',
                  defaultValue: false,
                },
              ],
            },
            { name: 'legalLinks', label: 'Liens légaux (bas de page)', type: 'array', fields: [linkField()] },
            { name: 'copyright', label: 'Mention de copyright', type: 'text', localized: true },
          ],
        },
      ],
    },
  ],
}
