/**
 * Import des images haute qualité (relançable) : npm run import:images [-- --force]
 *
 * 1. Liste les images de chaque produit via le webservice PrestaShop.
 * 2. Télécharge chaque original une seule fois (cache import-cache/), en vérifiant type et taille.
 * 3. Supprime les métadonnées EXIF, garde un profil sRGB, renomme en fichier SEO.
 * 4. Enregistre dans la médiathèque avec un texte alternatif par langue ; Payload génère
 *    les déclinaisons AVIF / WebP / JPG en 400, 800, 1200 et 1600 px.
 * Les logos PinkPawPal et Pet Beauty Store sont importés aussi (fond blanc détouré pour PBS).
 */
import 'dotenv/config'
import fs from 'fs/promises'
import path from 'path'
import sharp from 'sharp'
import { getPayload, type Payload, type Where } from 'payload'
import config from '@payload-config'
import { PrestaShopClient } from '@/lib/prestashop'
import type { Locale } from '@/i18n/locales'
import { products, type SeedProduct } from '@/seed/data/products'

const CACHE = path.resolve(process.cwd(), 'import-cache', 'images')
const FORCE = process.argv.includes('--force')
/** --only=3677,3670 : ne (ré)importe que ces produits (sans les logos). */
const ONLY = process.argv.find((a) => a.startsWith('--only='))?.slice(7).split(',').map(Number)

const LOGOS = {
  pinkpawpal: {
    url: 'https://static.wixstatic.com/media/838401_8da99e03ec364b37942a5c9646a108ab~mv2.png',
    filename: 'pinkpawpal-logo.png',
    alt: { fr: 'PinkPawPal', en: 'PinkPawPal', it: 'PinkPawPal', es: 'PinkPawPal', de: 'PinkPawPal' },
  },
  petbeautystore: {
    url: 'https://www.petbeautystore.com/img/logo-1796823872-600.jpg',
    filename: 'pet-beauty-store-logo.png',
    alt: {
      fr: 'Pet Beauty Store, distributeur exclusif PinkPawPal en France',
      en: 'Pet Beauty Store, exclusive PinkPawPal distributor in France',
      it: 'Pet Beauty Store, distributore esclusivo PinkPawPal in Francia',
      es: 'Pet Beauty Store, distribuidor exclusivo de PinkPawPal en Francia',
      de: 'Pet Beauty Store, exklusiver PinkPawPal-Vertriebspartner in Frankreich',
    },
  },
} as const

const forAnimals: Record<Locale, { both: string; cat: string }> = {
  fr: { both: 'pour chien et chat', cat: 'pour chat' },
  en: { both: 'for dogs and cats', cat: 'for cats' },
  it: { both: 'per cani e gatti', cat: 'per gatti' },
  es: { both: 'para perros y gatos', cat: 'para gatos' },
  de: { both: 'für Hunde und Katzen', cat: 'für Katzen' },
}
const photo: Record<Locale, string> = { fr: 'photo', en: 'photo', it: 'foto', es: 'foto', de: 'Foto' }

const altFor = (p: SeedProduct, locale: Locale, index: number) => {
  const name = locale === 'fr' ? p.fr.name : p.names[locale]
  const num = p.number ? ` N°${p.number}` : ''
  const animals = p.animals.includes('dog') ? forAnimals[locale].both : forAnimals[locale].cat
  const base = `${name} PinkPawPal ${p.rangeName}${num} ${animals}`
  return index === 0 ? base : `${base} – ${photo[locale]} ${index + 1}`
}

async function download(url: string, cacheName: string, expect: RegExp): Promise<Buffer> {
  const file = path.join(CACHE, cacheName)
  if (!FORCE) {
    try {
      return await fs.readFile(file)
    } catch {
      /* pas en cache */
    }
  }
  const res = await fetch(url, { headers: { 'User-Agent': 'PinkPawPal-France-site/1.0' } })
  if (!res.ok) throw new Error(`${res.status} sur ${url}`)
  const type = res.headers.get('content-type') || ''
  if (!expect.test(type)) throw new Error(`Type inattendu « ${type} » pour ${url}`)
  const buf = Buffer.from(await res.arrayBuffer())
  if (buf.length < 5_000) throw new Error(`Fichier trop petit (${buf.length} octets) : ${url}`)
  await fs.writeFile(file, buf)
  return buf
}

/** JPEG propre : orientation appliquée, sRGB, sans EXIF. */
const cleanJpeg = (buf: Buffer) =>
  sharp(buf).rotate().toColourspace('srgb').withIccProfile('srgb').jpeg({ quality: 90, mozjpeg: true }).toBuffer()

/** PNG transparent à partir d’un logo sur fond blanc. */
async function removeWhite(buf: Buffer): Promise<Buffer> {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  for (let i = 0; i < data.length; i += 4) {
    const min = Math.min(data[i], data[i + 1], data[i + 2])
    // Blanc pur → transparent ; anti-crénelage progressif entre 225 et 250.
    if (min >= 250) data[i + 3] = 0
    else if (min > 225) data[i + 3] = Math.round((255 * (250 - min)) / 25)
  }
  return sharp(data, { raw: info }).trim().png({ compressionLevel: 9 }).toBuffer()
}

async function upsertMedia(
  payload: Payload,
  opts: { filename: string; buffer: Buffer; mimetype: string; alt: Record<Locale, string>; pbsImageId?: number; sourceUrl: string },
) {
  const where: Where = opts.pbsImageId
    ? { pbsImageId: { equals: opts.pbsImageId } }
    : { filename: { equals: opts.filename } }
  const existing = await payload.find({ collection: 'media', where, limit: 1, depth: 0 })
  const file = { data: opts.buffer, mimetype: opts.mimetype, name: opts.filename, size: opts.buffer.length }
  let id: number
  if (existing.docs[0] && !FORCE) {
    id = existing.docs[0].id
  } else if (existing.docs[0]) {
    id = existing.docs[0].id
    await payload.update({ collection: 'media', id, data: {}, file, locale: 'fr', overwriteExistingFiles: true })
  } else {
    const doc = await payload.create({
      collection: 'media',
      locale: 'fr',
      data: { alt: opts.alt.fr, pbsImageId: opts.pbsImageId, sourceUrl: opts.sourceUrl },
      file,
    })
    id = doc.id
  }
  for (const locale of Object.keys(opts.alt) as Locale[]) {
    await payload.update({ collection: 'media', id, locale, data: { alt: opts.alt[locale] } })
  }
  return id
}

async function main() {
  await fs.mkdir(CACHE, { recursive: true })
  const payload = await getPayload({ config })
  const client = new PrestaShopClient()
  let count = 0

  // Logos
  for (const [key, logo] of Object.entries(ONLY ? {} : LOGOS)) {
    const raw = await download(logo.url, path.basename(logo.url.split('?')[0]), /image\/(png|jpe?g)/)
    const png = key === 'petbeautystore' ? await removeWhite(raw) : await sharp(raw).trim().png({ compressionLevel: 9 }).toBuffer()
    await upsertMedia(payload, { filename: logo.filename, buffer: png, mimetype: 'image/png', alt: logo.alt, sourceUrl: logo.url })
    payload.logger.info(`Logo importé : ${logo.filename}`)
    count++
  }

  // Produits
  for (const p of products.filter((x) => !ONLY || ONLY.includes(x.pbsId))) {
    const ids = await client.imageIds(p.pbsId)
    if (!ids.length) payload.logger.warn(`Aucune image pour le produit ${p.pbsId}`)
    for (const [index, imageId] of ids.entries()) {
      const url = client.originalImageUrl(imageId)
      const raw = await download(url, `${imageId}.jpg`, /image\/jpe?g/)
      const meta = await sharp(raw).metadata()
      const buffer = await cleanJpeg(raw)
      const filename = `pinkpawpal-${p.fr.slug}${index === 0 ? '' : `-${index + 1}`}.jpg`
      const alt = Object.fromEntries(
        (['fr', 'en', 'it', 'es', 'de'] as Locale[]).map((l) => [l, altFor(p, l, index)]),
      ) as Record<Locale, string>
      await upsertMedia(payload, { filename, buffer, mimetype: 'image/jpeg', alt, pbsImageId: imageId, sourceUrl: url })
      payload.logger.info(`${p.pbsId} · ${filename} (${meta.width}×${meta.height}, ${Math.round(raw.length / 1024)} Ko)`)
      count++
    }
  }
  payload.logger.info(`Import terminé : ${count} images.`)
  process.exit(0)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
