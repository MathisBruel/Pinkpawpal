import type { GlobalConfig } from 'payload'
import { adminFieldOnly, staff } from '@/access/roles'
import { revalidateGlobal } from '@/hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Réglages du site',
  admin: { group: 'Réglages' },
  access: { read: () => true, update: staff },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Coordonnées',
          fields: [
            { name: 'companyName', label: 'Société', type: 'text', required: true, defaultValue: 'Pet Beauty Store' },
            {
              type: 'row',
              fields: [
                { name: 'street', label: 'Adresse', type: 'text', defaultValue: '16 rue des Boulines', admin: { width: '40%' } },
                { name: 'postalCode', label: 'Code postal', type: 'text', defaultValue: '17540', admin: { width: '20%' } },
                { name: 'city', label: 'Ville', type: 'text', defaultValue: 'Angliers', admin: { width: '20%' } },
                { name: 'country', label: 'Pays (ISO)', type: 'text', defaultValue: 'FR', admin: { width: '20%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'phone', label: 'Téléphone (affiché)', type: 'text', defaultValue: '(+33) 09 52 71 07 97', admin: { width: '33%' } },
                { name: 'phoneE164', label: 'Téléphone (format international)', type: 'text', defaultValue: '+33952710797', admin: { width: '33%' } },
                { name: 'email', label: 'E-mail public', type: 'email', defaultValue: 'contact@petbeautystore.com', admin: { width: '33%' } },
              ],
            },
            {
              name: 'contactLanguages',
              label: 'Langues de réponse (contactPoint)',
              type: 'text',
              defaultValue: 'French, English, Italian, Spanish, German',
            },
            {
              name: 'socials',
              label: 'Réseaux sociaux Pet Beauty Store',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'network',
                      label: 'Réseau',
                      type: 'select',
                      required: true,
                      options: ['Facebook', 'Instagram', 'YouTube', 'TikTok', 'Pinterest', 'LinkedIn'].map((n) => ({ label: n, value: n.toLowerCase() })),
                      admin: { width: '30%' },
                    },
                    { name: 'url', label: 'Adresse', type: 'text', required: true, admin: { width: '70%' } },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Boutique et livraison',
          fields: [
            { name: 'shopBaseUrl', label: 'Adresse de la boutique', type: 'text', required: true, defaultValue: 'https://www.petbeautystore.com' },
            {
              name: 'shopContactPath',
              label: 'Page contact de la boutique (par langue)',
              type: 'text',
              localized: true,
              defaultValue: '/fr/contactez-nous',
              admin: { description: 'Chemin sur la boutique, ex. « /fr/contactez-nous ». Cible des boutons « Contacter Pet Beauty Store ».' },
            },
            {
              name: 'proSignupPath',
              label: 'Inscription professionnelle (par langue)',
              type: 'text',
              localized: true,
              defaultValue: '/fr/module/pbspro/inscriptionpro?back=my-account',
              admin: { description: 'Cible des boutons des pages Professionnels et Revendeurs.' },
            },
            {
              name: 'shopSearchPath',
              label: 'Recherche PinkPawPal sur la boutique (par langue)',
              type: 'text',
              localized: true,
              defaultValue: '/fr/recherche?s=pinkpawpal',
            },
            {
              type: 'row',
              fields: [
                { name: 'utmSource', label: 'utm_source', type: 'text', defaultValue: 'pinkpawpal-site', admin: { width: '33%' } },
                { name: 'utmMedium', label: 'utm_medium', type: 'text', defaultValue: 'referral', admin: { width: '33%' } },
                {
                  name: 'utmCampaignMode',
                  label: 'utm_campaign',
                  type: 'select',
                  defaultValue: 'locale',
                  options: [{ label: 'Code langue (fr, en…)', value: 'locale' }],
                  admin: { width: '33%' },
                },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'freeShippingThreshold', label: 'Livraison offerte dès (€)', type: 'number', defaultValue: 69, admin: { width: '33%' } },
                { name: 'freeShippingZone', label: 'Zone de la livraison offerte', type: 'text', localized: true, admin: { width: '33%' } },
                { name: 'shippingCountries', label: 'Pays livrés (ISO, virgules)', type: 'textarea', admin: { width: '33%' } },
              ],
            },
          ],
        },
        {
          label: 'Robots et IA',
          fields: [
            {
              name: 'allowAiTraining',
              label: 'Autoriser les robots d’entraînement IA (GPTBot, ClaudeBot, Google-Extended, CCBot)',
              type: 'checkbox',
              defaultValue: true,
              access: { update: adminFieldOnly },
              admin: {
                description:
                  'Les robots de recherche IA (OAI-SearchBot, ChatGPT-User, PerplexityBot, Claude-SearchBot, Claude-User) sont toujours autorisés.',
              },
            },
            {
              name: 'llmsIntro',
              label: 'Présentation pour llms.txt',
              type: 'textarea',
              localized: true,
              admin: { description: 'Paragraphe d’introduction en tête de /llms.txt.' },
            },
            {
              name: 'indexNowKey',
              label: 'Clé IndexNow',
              type: 'text',
              access: { update: adminFieldOnly },
              admin: { description: 'Générée automatiquement si vide. Notifie Bing/Yandex à chaque publication.' },
            },
          ],
        },
        {
          label: 'Mesure et vérification',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'matomoUrl', label: 'URL Matomo', type: 'text', admin: { width: '50%', description: 'Ex. https://stats.petbeautystore.com/' } },
                { name: 'matomoSiteId', label: 'ID du site Matomo', type: 'text', admin: { width: '50%' } },
              ],
            },
            {
              name: 'gscVerification',
              label: 'Code de vérification Google Search Console',
              type: 'text',
            },
            { name: 'bingVerification', label: 'Code de vérification Bing Webmaster Tools', type: 'text' },
          ],
        },
      ],
    },
  ],
}
