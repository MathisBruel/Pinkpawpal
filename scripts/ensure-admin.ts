/**
 * Lancé au démarrage en production, avant l’ouverture du site. Sans aucun compte, Payload propose à
 * n’importe quel visiteur de créer le premier administrateur : on le crée donc depuis ADMIN_EMAIL et
 * ADMIN_PASSWORD, ou on refuse de démarrer. Ne modifie jamais un compte existant.
 */
import 'dotenv/config'
import config from '@payload-config'
import { getPayload } from 'payload'

async function main() {
  const payload = await getPayload({ config })
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_PASSWORD ?? ''
  const { totalDocs } = await payload.count({ collection: 'users' })
  const exists = email && (await payload.count({ collection: 'users', where: { email: { equals: email } } })).totalDocs > 0

  if (!exists && email && password.length >= 12) {
    await payload.create({ collection: 'users', data: { email, password, name: 'Administrateur', role: 'admin' } })
    console.log('Compte administrateur créé.')
  } else if (!totalDocs) {
    throw new Error('Aucun compte : renseigner ADMIN_EMAIL et ADMIN_PASSWORD (12 caractères au moins) dans .env.production.')
  }
}

main().then(
  () => process.exit(0),
  (err) => {
    console.error(err instanceof Error ? err.message : err)
    process.exit(1)
  },
)
