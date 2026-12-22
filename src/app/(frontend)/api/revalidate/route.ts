import { revalidateTag } from 'next/cache'

/**
 * Invalide tout le cache du site (après un seed ou un import lancé hors du serveur web).
 * Protégé par le secret Payload : POST avec l’en-tête « x-revalidate-secret ».
 */
export async function POST(request: Request) {
  const secret = process.env.PAYLOAD_SECRET
  if (!secret || request.headers.get('x-revalidate-secret') !== secret) {
    return Response.json({ ok: false }, { status: 401 })
  }
  for (const tag of ['site', 'sitemap', 'globals']) revalidateTag(tag, { expire: 0 })
  return Response.json({ ok: true })
}
