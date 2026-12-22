/**
 * Images unies pour l’intégration continue (aucun téléchargement). Refuse de tourner sur une
 * médiathèque déjà remplie, pour ne jamais toucher à de vraies données.
 */
import 'dotenv/config'
import config from '@payload-config'
import { getPayload } from 'payload'
import sharp from 'sharp'
import { products } from '@/seed/data/products'

async function main() {
  const payload = await getPayload({ config })
  if ((await payload.count({ collection: 'media' })).totalDocs) throw new Error('La médiathèque n’est pas vide : script réservé à une base neuve.')

  const add = async (name: string, width: number, height: number, format: 'png' | 'jpeg') => {
    const data = await sharp({ create: { width, height, channels: 3, background: '#a27224' } })[format]().toBuffer()
    const file = { data, name, mimetype: `image/${format}`, size: data.length }
    const doc = await payload.create({ collection: 'media', locale: 'fr', data: { alt: `Image de test ${name}` }, file })
    await payload.update({ collection: 'media', id: doc.id, locale: 'en', data: { alt: `Test image ${name}` } })
  }
  await add('pinkpawpal-logo.png', 543, 122, 'png')
  await add('pet-beauty-store-logo.png', 596, 235, 'png')
  for (const p of products) await add(`pinkpawpal-${p.fr.slug}.jpg`, 800, 800, 'jpeg')
}

main().then(
  () => process.exit(0),
  (err) => {
    console.error(err)
    process.exit(1)
  },
)
