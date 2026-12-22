import { getGlobals } from '@/lib/data'

/** Fichier de clé IndexNow (déclaré via keyLocation lors des notifications). */
export async function GET() {
  const { settings } = await getGlobals('fr')
  const key = settings.indexNowKey || process.env.INDEXNOW_KEY
  if (!key) return new Response('Not found', { status: 404 })
  return new Response(key, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
