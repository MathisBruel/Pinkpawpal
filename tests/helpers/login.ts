import type { Page } from '@playwright/test'

/** Connexion au back-office par le formulaire. */
export async function login({ page, user }: { page: Page; user: { email: string; password: string } }): Promise<void> {
  await page.goto('/admin/login/')
  await page.fill('#field-email', user.email)
  await page.fill('#field-password', user.password)
  await page.click('button[type="submit"]')
  await page.waitForURL(/\/admin\/?$/)
}
