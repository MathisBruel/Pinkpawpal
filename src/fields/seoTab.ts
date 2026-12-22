import type { Field, Tab } from 'payload'
import { MetaDescriptionField, MetaImageField, MetaTitleField, OverviewField, PreviewField } from '@payloadcms/plugin-seo/fields'
import { slugField } from './slug'

/** Ajoute libellé, longueur max et aide sans écraser le composant d’admin du plugin SEO. */
const withAdmin = (field: Field, opts: { label: string; maxLength?: number; description: string }): Field =>
  ({
    ...field,
    label: opts.label,
    ...(opts.maxLength ? { maxLength: opts.maxLength } : {}),
    admin: { ...(field.admin ?? {}), description: opts.description },
  }) as Field

/** Onglet SEO commun : slug par langue, titre (60), description (155), image, canonique, noindex, aperçu Google. */
export const seoTab = (opts: { slugFrom?: string; withSlug?: boolean } = {}): Tab => ({
  label: 'SEO',
  fields: [
    ...(opts.withSlug === false ? [] : [slugField(opts.slugFrom ?? 'title')]),
    {
      name: 'meta',
      label: 'Référencement',
      type: 'group',
      fields: [
        OverviewField({ titlePath: 'meta.title', descriptionPath: 'meta.description', imagePath: 'meta.image' }),
        withAdmin(MetaTitleField({ hasGenerateFn: true }), {
          label: 'Titre SEO',
          maxLength: 60,
          description: '60 caractères maximum. Vide : titre de la page + gabarit des réglages SEO.',
        }),
        withAdmin(MetaDescriptionField({ hasGenerateFn: true }), {
          label: 'Méta-description',
          maxLength: 155,
          description: '155 caractères maximum. Vide : le texte « En bref » est utilisé.',
        }),
        withAdmin(MetaImageField({ relationTo: 'media', hasGenerateFn: false }), {
          label: 'Image de partage (1200 × 630)',
          description: 'Vide : image générée automatiquement.',
        }),
        {
          name: 'canonical',
          label: 'URL canonique (facultatif)',
          type: 'text',
          localized: true,
          admin: { description: 'Laisser vide : la page est sa propre canonique (recommandé).' },
        },
        {
          name: 'noindex',
          label: 'Ne pas indexer cette page',
          type: 'checkbox',
          defaultValue: false,
        },
        PreviewField({ hasGenerateFn: true, titlePath: 'meta.title', descriptionPath: 'meta.description' }),
      ],
    },
  ],
})
