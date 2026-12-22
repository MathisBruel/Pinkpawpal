import { postgresAdapter } from '@payloadcms/db-postgres'
import { nodemailerAdapter } from '@payloadcms/email-nodemailer'
import { redirectsPlugin } from '@payloadcms/plugin-redirects'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { en } from '@payloadcms/translations/languages/en'
import { fr } from '@payloadcms/translations/languages/fr'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { staff } from './access/roles'
import { Articles } from './collections/Articles'
import { Media } from './collections/Media'
import { Pages } from './collections/Pages'
import { Problems } from './collections/Problems'
import { Products } from './collections/Products'
import { ArticleCategories, Authors, Faqs, ProductFamilies } from './collections/Taxonomies'
import { Users } from './collections/Users'
import { BrandIdentity } from './globals/BrandIdentity'
import { Navigation } from './globals/Navigation'
import { SeoDefaults } from './globals/SeoDefaults'
import { SiteSettings } from './globals/SiteSettings'
import { UiStringsGlobal } from './globals/UiStrings'
import { defaultLocale, isLocale, localeNames, locales } from './i18n/locales'
import { buildPath, type PageType, type RoutedCollection } from './lib/routes'
import { translatorAccessPlugin } from './plugins/translatorAccess'
import { revalidateCollection } from './hooks/revalidate'
import { syncPricesTask } from './jobs/tasks'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const siteUrl = (process.env.SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

const docTitle = (doc: Record<string, unknown>) => (doc?.title || doc?.name || doc?.label || '') as string

export default buildConfig({
  serverURL: siteUrl,
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' — PinkPawPal France', robots: 'noindex, nofollow' },
    importMap: { baseDir: path.resolve(dirname) },
    dateFormat: 'dd/MM/yyyy HH:mm',
  },
  i18n: {
    supportedLanguages: { fr, en },
    fallbackLanguage: 'fr',
  },
  localization: {
    locales: locales.map((code) => ({ code, label: localeNames[code] })),
    defaultLocale,
    // Pas de repli automatique sur le français : une langue non traduite reste vide.
    fallback: false,
  },
  collections: [
    Pages,
    Products,
    Problems,
    Articles,
    Faqs,
    Media,
    ArticleCategories,
    Authors,
    ProductFamilies,
    Users,
  ],
  globals: [BrandIdentity, SiteSettings, Navigation, UiStringsGlobal, SeoDefaults],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Schéma géré uniquement par migrations (src/migrations), en dev comme en production.
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  email: process.env.SMTP_HOST
    ? nodemailerAdapter({
        defaultFromAddress: process.env.EMAIL_FROM || 'no-reply@petbeautystore.com',
        defaultFromName: 'PinkPawPal France',
        transportOptions: {
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT || 587),
          auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
        },
      })
    : undefined,
  jobs: {
    tasks: [syncPricesTask],
    // « default » : publication programmée ; « nightly » : vérification des prix.
    // Pas de planificateur pendant le build Next.js ni dans les scripts (seed, import) :
    // il ne doit tourner que dans le serveur web.
    autoRun:
      process.env.NEXT_PHASE === 'phase-production-build' || process.env.PAYLOAD_DISABLE_AUTORUN === 'true'
        ? []
        : [
            { cron: '* * * * *', queue: 'default', limit: 20 },
            { cron: '*/15 * * * *', queue: 'nightly', limit: 5 },
          ],
    access: { run: ({ req }) => Boolean(req.user) },
  },
  plugins: [
    seoPlugin({
      collections: [],
      uploadsCollection: 'media',
      generateTitle: ({ doc }) => docTitle(doc as Record<string, unknown>).slice(0, 60),
      generateDescription: ({ doc }) => {
        const text = String((doc as Record<string, unknown>)?.enBref ?? '').replace(/\s+/g, ' ').trim()
        return text.length <= 155 ? text : `${text.slice(0, 152).replace(/\s+\S*$/, '')}…`
      },
      generateURL: ({ doc, collectionConfig, locale }) => {
        const d = doc as Record<string, unknown>
        const slug = collectionConfig?.slug as RoutedCollection | undefined
        const loc = isLocale(locale) ? locale : defaultLocale
        if (!slug) return siteUrl
        return siteUrl + buildPath(slug, loc, d?.slug as string, d?.pageType as PageType)
      },
    }),
    redirectsPlugin({
      collections: ['pages', 'products', 'problems', 'articles'],
      redirectTypes: ['301', '302'],
      overrides: {
        labels: { singular: 'Redirection', plural: 'Redirections' },
        admin: {
          group: 'Administration',
          defaultColumns: ['from', 'to', 'type', 'updatedAt'],
          description: 'Créées automatiquement quand un slug change. Ancienne adresse : chemin complet, ex. /fr/produits/ancien-slug/',
        },
        access: { read: () => true, create: staff, update: staff, delete: staff },
        hooks: { afterChange: [revalidateCollection('redirects')] },
      },
      redirectTypeFieldOverride: { label: 'Type', defaultValue: '301' },
    }),
    translatorAccessPlugin,
  ],
})
