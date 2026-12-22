import { expect, test, type APIRequestContext } from '@playwright/test'

/** Contrôle du HTML de toutes les pages du sitemap, sans navigateur (rapide). */

const all = (s: string, re: RegExp) => [...s.matchAll(re)].map((m) => m[1])
const decode = (s: string) =>
  s.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
const attr = (tag: string, name: string) => decode(tag.match(new RegExp(`\\b${name}="([^"]*)"`, 'i'))?.[1] ?? '')
const toPath = (url: string) => new URL(url).pathname

async function mapLimit<T, R>(items: T[], limit: number, fn: (item: T) => Promise<R>): Promise<R[]> {
  const out: R[] = []
  let next = 0
  await Promise.all(
    Array.from({ length: limit }, async () => {
      while (next < items.length) {
        const i = next++
        out[i] = await fn(items[i])
      }
    }),
  )
  return out
}

async function sitemapPaths(request: APIRequestContext) {
  const index = await (await request.get('/sitemap.xml')).text()
  const files = await mapLimit(all(index, /<loc>([^<]+)<\/loc>/g), 4, async (u) => (await request.get(toPath(u))).text())
  return [...new Set(files.flatMap((f) => all(f, /<url>\s*<loc>([^<]+)<\/loc>/g)).map(toPath))]
}

test('toutes les pages du sitemap respectent les règles SEO', async ({ request }) => {
  test.setTimeout(120_000)
  const paths = await sitemapPaths(request)
  expect(paths.length).toBeGreaterThan(40)

  const problems: string[] = []
  const links = new Set<string>()
  const pages = new Map<string, { hreflang: Record<string, string> }>()
  const titles = new Map<string, string>()

  await mapLimit(paths, 4, async (path) => {
    const res = await request.get(path, { maxRedirects: 0 })
    const bad = (msg: string) => problems.push(`${path} : ${msg}`)
    if (res.status() !== 200) return bad(`statut ${res.status()}`)
    const html = await res.text()
    const body = html.replace(/<script[\s\S]*?<\/script>/g, '')
    const tags = body.match(/<(?:link|meta|img)\b[^>]*>/g) ?? []

    if (attr(html.match(/<html[^>]*>/)?.[0] ?? '', 'lang') !== path.split('/')[1]) bad('attribut lang incorrect')
    const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '')
    if (!title || title.length > 60) bad(`titre de ${title.length} caractères`)
    // Unique dans chaque langue (« Cookies » est légitime en français et en anglais).
    const key = `${path.split('/')[1]} ${title}`
    if (titles.has(key)) bad(`titre identique à ${titles.get(key)}`)
    titles.set(key, path)
    const description = attr(tags.find((t) => attr(t, 'name') === 'description') ?? '', 'content')
    if (!description || description.length > 155) bad(`description de ${description.length} caractères`)
    const canonical = attr(tags.find((t) => attr(t, 'rel') === 'canonical') ?? '', 'href')
    if (!canonical || toPath(canonical) !== path) bad(`canonique ${canonical || 'absente'}`)
    for (const p of ['og:title', 'og:image', 'og:url']) if (!tags.some((t) => attr(t, 'property') === p)) bad(`${p} absent`)

    const levels = all(body, /<h([1-6])\b/g).map(Number)
    if (levels.filter((l) => l === 1).length !== 1) bad(`${levels.filter((l) => l === 1).length} H1`)
    const jump = levels.findIndex((l, i) => i > 0 && l > levels[i - 1] + 1)
    if (jump > 0) bad(`saut de titre H${levels[jump - 1]} vers H${levels[jump]}`)
    if (tags.some((t) => t.startsWith('<img') && !/\balt="/.test(t))) bad('image sans attribut alt')

    const jsonLd = all(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)
    if (!jsonLd.length) bad('JSON-LD absent')
    for (const block of jsonLd) {
      try {
        const graph = JSON.parse(block)['@graph'] as { '@type': unknown }[]
        if (!graph?.every((n) => n['@type'])) bad('JSON-LD sans @type')
      } catch {
        bad('JSON-LD illisible')
      }
    }

    const hreflang: Record<string, string> = {}
    for (const t of tags) if (attr(t, 'hreflang') && attr(t, 'rel') === 'alternate') hreflang[attr(t, 'hreflang')] = toPath(attr(t, 'href'))
    pages.set(path, { hreflang })
    for (const href of all(body, /<a\b[^>]*\bhref="(\/[^"#?]*)/g)) links.add(decode(href))
  })

  for (const [path, page] of pages) {
    if (!Object.values(page.hreflang).includes(path)) problems.push(`${path} : hreflang vers elle-même absent`)
    for (const target of Object.values(page.hreflang)) {
      if (!Object.values(pages.get(target)?.hreflang ?? {}).includes(path)) problems.push(`${path} : hreflang non réciproque avec ${target}`)
    }
  }
  const unchecked = [...links].filter((l) => !pages.has(l))
  await mapLimit(unchecked, 4, async (l) => {
    const status = (await request.get(l, { maxRedirects: 0 })).status()
    if (status !== 200) problems.push(`lien interne ${l} : statut ${status}`)
  })
  expect(problems, problems.join('\n')).toEqual([])
})

test('robots.txt, llms.txt et page 404', async ({ request }) => {
  expect(await (await request.get('/robots.txt')).text()).toMatch(/user-agent/i)
  expect(await (await request.get('/llms.txt')).text()).toContain('PinkPawPal')
  expect((await request.get('/fr/page-inexistante/')).status()).toBe(404)
  const root = await request.get('/', { maxRedirects: 0, headers: { 'accept-language': 'en-GB,en;q=0.9' } })
  expect(root.status()).toBe(302)
  expect(root.headers().location).toContain('/en/')
})

test('l’API publique ne montre ni comptes ni brouillons', async ({ request }) => {
  expect((await request.get('/api/users')).status()).toBe(403)
  const { docs } = await (await request.get('/api/products?limit=100&draft=true')).json()
  expect(docs.every((d: { _status: string }) => d._status === 'published')).toBe(true)
  expect((await request.post('/api/revalidate/')).status()).toBe(401)
})
