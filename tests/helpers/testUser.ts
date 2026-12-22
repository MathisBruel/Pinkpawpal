/**
 * Compte temporaire du test du back-office, dans un processus à part :
 *   tsx tests/helpers/testUser.ts create <email> <mot de passe>
 *   tsx tests/helpers/testUser.ts delete <email>
 */
import 'dotenv/config'
import config from '@payload-config'
import { getPayload } from 'payload'

const [action, email, password] = process.argv.slice(2)

async function main() {
  const payload = await getPayload({ config })
  await payload.delete({ collection: 'users', where: { email: { equals: email } } })
  if (action === 'create') await payload.create({ collection: 'users', data: { email, password, name: 'Test', role: 'admin' } })
}

main().then(
  () => process.exit(0),
  (err) => {
    console.error(err)
    process.exit(1)
  },
)
