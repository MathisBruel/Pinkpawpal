import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { Analytics, AudienceOptOut } from '@/components/site/Analytics'

const events = () => (window._paq ?? []).filter((c) => c[0] === 'trackEvent')

// Node 25+ définit un localStorage global vide qui masque celui de jsdom.
const store = new Map<string, string>()
Object.defineProperty(window, 'localStorage', {
  configurable: true,
  value: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  },
})

beforeEach(() => {
  store.clear()
  delete window._paq
  document.getElementById('matomo-js')?.remove()
  window.history.replaceState(null, '', '/fr/produits/')
})
afterEach(cleanup)

const page = (
  <>
    <Analytics url="https://stats.test" siteId="1" locale="fr" />
    <a href="#a" data-buy="3677" data-product="Shampooing N°5" data-size="300 ml">
      <span>Acheter</span>
    </a>
    <a href="#b" data-cta="pro-signup">Compte pro</a>
  </>
)

describe('mesure d’audience', () => {
  it('désactive les cookies avant de compter la page', () => {
    render(page)
    const names = window._paq!.map((c) => c[0])
    expect(names.indexOf('disableCookies')).toBeGreaterThanOrEqual(0)
    expect(names.indexOf('disableCookies')).toBeLessThan(names.indexOf('trackPageView'))
    expect(document.querySelector<HTMLScriptElement>('#matomo-js')?.src).toBe('https://stats.test/matomo.js')
  })
  it('envoie « Clic Acheter » avec produit, langue et page d’origine', () => {
    render(page)
    fireEvent.click(screen.getByText('Acheter'))
    fireEvent.click(screen.getByText('Compte pro'))
    expect(events()).toEqual([
      ['trackEvent', 'Clic Acheter', '3677 – Shampooing N°5', 'fr | /fr/produits/ | 300 ml'],
      ['trackEvent', 'Clic Compte pro', 'fr', 'fr | /fr/produits/'],
    ])
  })
  it('ne mesure plus rien après un refus, et peut être réactivée', () => {
    const { unmount } = render(<AudienceOptOut refuse="Refuser" accept="Réactiver" />)
    fireEvent.click(screen.getByText('Refuser'))
    expect(screen.getByText('Réactiver')).toBeTruthy()
    unmount()
    render(page)
    fireEvent.click(screen.getByText('Acheter'))
    expect(window._paq).toBeUndefined()
    expect(document.getElementById('matomo-js')).toBeNull()
  })
})
