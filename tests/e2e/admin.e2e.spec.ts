import { execFileSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import { expect, test } from '@playwright/test'
import { login } from '../helpers/login'

const testUser = { email: 'test-e2e@example.com', password: randomBytes(18).toString('hex') }
const account = (...args: string[]) =>
  execFileSync(process.execPath, ['--import=tsx/esm', 'tests/helpers/testUser.ts', ...args], {
    env: { ...process.env, NODE_OPTIONS: '--no-deprecation', PAYLOAD_DISABLE_AUTORUN: 'true' },
    timeout: 60_000,
  })

test.beforeAll(() => {
  test.setTimeout(70_000)
  account('create', testUser.email, testUser.password)
})
test.afterAll(() => {
  account('delete', testUser.email)
})

test('le back-office s’ouvre et liste les produits', async ({ page }) => {
  test.setTimeout(60_000)
  await login({ page, user: testUser })
  await page.goto('/admin/collections/products/')
  await expect(page.locator('h1').first()).toContainText('Produits')
  await expect(page.locator('table tbody tr').first()).toBeVisible()
  await page.locator('table tbody tr a').first().click()
  await expect(page.locator('#field-name')).not.toHaveValue('')
})
