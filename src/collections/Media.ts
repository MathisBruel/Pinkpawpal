import type { CollectionAfterReadHook, CollectionConfig, ImageSize } from 'payload'
import { anyRole, staff } from '@/access/roles'
import { revalidateGlobal } from '@/hooks/revalidate'

/** Déclinaisons 400, 800, 1200, 1600 px en AVIF et WebP ; l’original JPG sert de repli. */
const widths = [400, 800, 1200, 1600] as const
const imageSizes: ImageSize[] = widths.flatMap((w) => [
  {
    name: `avif${w}`,
    width: w,
    withoutEnlargement: true,
    formatOptions: { format: 'avif', options: { quality: 55, effort: 4 } },
  },
  {
    name: `webp${w}`,
    width: w,
    withoutEnlargement: true,
    formatOptions: { format: 'webp', options: { quality: 78 } },
  },
  {
    name: `jpg${w}`,
    width: w,
    withoutEnlargement: true,
    formatOptions: { format: 'jpeg', options: { quality: 82, mozjpeg: true } },
  },
])

/**
 * Payload ajoute un slash final aux adresses d’images (option trailingSlash de Next.js), ce qui
 * coûterait une redirection par image : on le retire.
 */
const cleanUrls: CollectionAfterReadHook = ({ doc }) => {
  const strip = (o: { url?: string | null } | null | undefined) => {
    if (o?.url) o.url = o.url.replace(/\/$/, '')
  }
  strip(doc)
  if (doc.thumbnailURL) doc.thumbnailURL = doc.thumbnailURL.replace(/\/$/, '')
  for (const size of Object.values(doc.sizes ?? {})) strip(size as { url?: string | null })
  return doc
}

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Média', plural: 'Médiathèque' },
  admin: {
    group: 'Contenus',
    useAsTitle: 'filename',
    defaultColumns: ['filename', 'alt', 'credit', 'updatedAt'],
  },
  // Un texte alternatif modifié doit apparaître partout : on invalide tout le site.
  hooks: { afterRead: [cleanUrls], afterChange: [revalidateGlobal as never] },
  access: {
    read: () => true,
    create: staff,
    update: anyRole,
    delete: staff,
  },
  upload: {
    staticDir: process.env.MEDIA_DIR || 'media',
    // Cache navigateur de 7 jours (une image réimportée avec --force garde le même nom).
    modifyResponseHeaders: ({ headers }) => {
      headers.set('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400')
      return headers
    },
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/svg+xml'],
    imageSizes,
    adminThumbnail: 'webp400',
    focalPoint: true,
    // Sharp supprime les métadonnées EXIF par défaut et convertit en sRGB.
    resizeOptions: { width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true },
  },
  fields: [
    {
      name: 'alt',
      label: 'Texte alternatif',
      type: 'text',
      localized: true,
      required: true,
      admin: { description: 'Décrit l’image pour les lecteurs d’écran et les moteurs, dans chaque langue.' },
    },
    { name: 'credit', label: 'Crédit', type: 'text', defaultValue: '© PinkPawPal / Pet Beauty Store' },
    {
      name: 'pbsImageId',
      label: 'ID image PrestaShop',
      type: 'number',
      index: true,
      admin: { readOnly: true },
    },
    {
      name: 'sourceUrl',
      label: 'URL d’origine',
      type: 'text',
      admin: { readOnly: true, description: 'Renseignée par le script d’import des images.' },
    },
  ],
}
