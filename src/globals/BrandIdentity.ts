import type { GlobalConfig } from 'payload'
import { anyRole } from '@/access/roles'
import { revalidateGlobal } from '@/hooks/revalidate'

/**
 * Fiche d’identité de la marque : source unique réutilisée dans les pages (Qui sommes-nous),
 * le JSON-LD (Brand, Organization) et llms.txt. Formulation identique partout = base du GEO.
 */
export const BrandIdentity: GlobalConfig = {
  slug: 'brand-identity',
  label: 'Fiche d’identité de la marque',
  admin: {
    group: 'Réglages',
    description:
      'Ces faits doivent être formulés de la même façon partout : pages, données structurées, llms.txt, réseaux sociaux, Google Business Profile.',
  },
  access: { read: () => true, update: anyRole },
  hooks: { afterChange: [revalidateGlobal] },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'brandName', label: 'Marque', type: 'text', required: true, defaultValue: 'PinkPawPal', admin: { width: '50%' } },
        {
          name: 'alternateNames',
          label: 'Autres graphies',
          type: 'text',
          defaultValue: 'Pinkpawpal',
          admin: { width: '50%', description: 'Séparées par des virgules.' },
        },
      ],
    },
    {
      name: 'citableSentence',
      label: 'Phrase de référence (citable)',
      type: 'textarea',
      localized: true,
      required: true,
      admin: { description: 'Ex. « Pet Beauty Store est le distributeur grossiste exclusif de PinkPawPal en France. »' },
    },
    { name: 'activity', label: 'Activité', type: 'text', localized: true, required: true },
    { name: 'origin', label: 'Origine', type: 'text', localized: true, required: true },
    {
      type: 'row',
      fields: [
        { name: 'countryCode', label: 'Pays (code ISO)', type: 'text', defaultValue: 'TH', admin: { width: '33%' } },
        { name: 'city', label: 'Ville', type: 'text', defaultValue: 'Bangkok', admin: { width: '33%' } },
        { name: 'foundingYear', label: 'Année de référence', type: 'text', defaultValue: '2012', admin: { width: '33%' } },
      ],
    },
    {
      name: 'founders',
      label: 'Fondateurs',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'name', label: 'Nom', type: 'text', required: true, admin: { width: '40%' } },
            { name: 'nickname', label: 'Surnom', type: 'text', admin: { width: '20%' } },
            { name: 'role', label: 'Rôle', type: 'text', localized: true, admin: { width: '40%' } },
          ],
        },
      ],
    },
    { name: 'foundersSummary', label: 'Fondateurs (phrase)', type: 'text', localized: true },
    { name: 'cattery', label: 'Chatterie', type: 'text', localized: true },
    { name: 'specialty', label: 'Spécialité', type: 'textarea', localized: true },
    { name: 'distributorStatus', label: 'Statut du distributeur', type: 'text', localized: true, required: true },
    { name: 'delivery', label: 'Livraison', type: 'text', localized: true },
    { name: 'rangeSummary', label: 'Gamme en France', type: 'text', localized: true },
    { name: 'priceRange', label: 'Prix', type: 'text', localized: true },
    {
      name: 'numbering',
      label: 'Numérotation des produits (routine)',
      type: 'textarea',
      localized: true,
      admin: { description: 'Ex. « 3 dégraisser, 4/5/6 laver, 9 détacher, 7 nourrir, 11 rincer et équilibrer, 10 finir… »' },
    },
    {
      name: 'brandSameAs',
      label: 'Profils officiels de la marque (sameAs)',
      type: 'array',
      admin: { description: 'pinkpawpal.com, réseaux de la marque… Repris dans le JSON-LD Brand.' },
      fields: [{ name: 'url', label: 'Adresse', type: 'text', required: true }],
    },
    { name: 'brandLogo', label: 'Logo PinkPawPal', type: 'upload', relationTo: 'media' },
    { name: 'distributorLogo', label: 'Logo Pet Beauty Store', type: 'upload', relationTo: 'media' },
  ],
}
