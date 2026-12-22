// @vitest-environment node
import { NextRequest } from 'next/server'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { proxy } from '@/proxy'

const visit = (url: string, headers: Record<string, string> = {}) => {
  const res = proxy(new NextRequest(url, { headers: { host: new URL(url).host, ...headers } }))
  return { status: res.status, location: res.headers.get('location'), robots: res.headers.get('x-robots-tag') }
}

beforeEach(() => {
  vi.stubEnv('SITE_URL', 'https://site.fr')
  vi.stubEnv('SITE_ENV', 'production')
  vi.stubEnv('PREVIEW_PASSWORD', '')
  vi.stubEnv('SITE_ALIASES', 'www.site.fr, autre.fr')
  vi.stubEnv('DOMAINS_IT', 'marque.it,www.marque.it')
})
afterEach(() => vi.unstubAllEnvs())

describe('domaines', () => {
  it('sert le site sur l’adresse officielle et en accès direct', () => {
    expect(visit('https://site.fr/fr/').status).toBe(200)
    expect(visit('http://127.0.0.1:3010/fr/').status).toBe(200)
  })
  it('redirige les alias vers la même page', () => {
    expect(visit('https://autre.fr/fr/produits/?q=1')).toMatchObject({ status: 301, location: 'https://site.fr/fr/produits/?q=1' })
    expect(visit('https://www.site.fr/robots.txt').location).toBe('https://site.fr/robots.txt')
  })
  it('redirige les domaines d’un pays vers leur langue', () => {
    expect(visit('https://www.marque.it/xyz/')).toMatchObject({ status: 301, location: 'https://site.fr/it/' })
    expect(visit('http://127.0.0.1/', { 'x-forwarded-host': 'marque.it' }).location).toBe('https://site.fr/it/')
  })
  it('protège la préproduction, sauf robots.txt', () => {
    vi.stubEnv('SITE_ENV', 'staging')
    vi.stubEnv('PREVIEW_PASSWORD', 'x')
    expect(visit('https://site.fr/fr/').status).toBe(401)
    expect(visit('https://site.fr/robots.txt').status).toBe(200)
  })
})
