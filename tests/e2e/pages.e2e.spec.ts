import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

const samples = {
  accueil: '/fr/',
  solutions: '/fr/solutions/',
  produits: '/fr/produits/',
  conseils: '/fr/conseils/',
  contact: '/fr/contact/',
}

for (const [name, path] of Object.entries(samples)) {
  test(`${name} : accessibilité WCAG 2.2 AA et mobile 360 px`, async ({ page }) => {
    const errors: string[] = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.setViewportSize({ width: 360, height: 740 })
    await page.goto(path)
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow).toBeLessThanOrEqual(0)
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
    expect(errors).toEqual([])
  })
}

test('fiche produit et article : accessibilité, tailles, lien d’achat', async ({ page }) => {
  for (const list of ['/fr/produits/', '/fr/conseils/']) {
    await page.goto(list)
    const href = await page.locator(`main article a[href^="${list}"], main a[href^="${list}"]:not([href*="/c/"])`).first().getAttribute('href')
    await page.goto(href!)
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze()
    expect(violations.map((v) => `${v.id} : ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`)).toEqual([])
  }
})

test('chaque produit a un lien d’achat avec UTM, et la taille change le prix', async ({ page }) => {
  await page.goto('/fr/produits/')
  const cards = page.locator('a.buy')
  expect(await cards.count()).toBe(16)
  for (const href of await cards.evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).href))) {
    expect(href).toMatch(/^https:\/\/www\.petbeautystore\.com\/fr\/.+utm_source=pinkpawpal-site&utm_medium=referral&utm_campaign=fr$/)
  }
  const products = await page.locator('main article a[href^="/fr/produits/"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')!))
  for (const href of products) {
    await page.goto(href)
    const sizes = page.locator('.size:not([disabled])')
    if ((await sizes.count()) < 2) continue
    await sizes.last().click()
    await expect(page.locator('.price-big')).toHaveText((await sizes.last().locator('small').textContent())!)
    return
  }
  throw new Error('Aucun produit avec plusieurs tailles')
})

test('le sélecteur « Mon animal a… » affiche une seule solution', async ({ page }) => {
  await page.goto('/fr/solutions/')
  const items = page.locator('.selector-list a')
  await items.nth(2).click()
  await expect(items.nth(2)).toHaveAttribute('aria-current', 'true')
  await expect(page.locator('.selector-panel:visible')).toHaveCount(1)
})

test('le menu mobile s’ouvre au clavier', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 })
  await page.goto('/fr/')
  const toggle = page.locator('.menu-toggle')
  await expect(page.locator('.main-nav')).toBeHidden()
  await toggle.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('.main-nav')).toBeVisible()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
})
