import { locale as rootLocale } from 'next/root-params'
import { Footer } from '@/components/site/Footer'
import { Header } from '@/components/site/Header'
import { NotFoundContent } from '@/components/site/templates'
import { defaultLocale, isLocale, locales } from '@/i18n/locales'
import { getGlobals } from '@/lib/data'

/**
 * Page 404 utile, dans la langue de l’adresse demandée. La langue est lue avec next/root-params :
 * lire les en-têtes HTTP ici rendrait tout le dossier [locale] dynamique (plus de pages statiques).
 */
export default async function NotFound() {
  const fromRoot = await rootLocale()
  const locale = isLocale(fromRoot) ? fromRoot : defaultLocale
  const globals = await getGlobals(locale)
  const site = {
    locale,
    ...globals,
    alternates: Object.fromEntries(locales.map((l) => [l, `/${l}/`])),
    navKey: null,
  }
  return (
    <>
      <Header site={site} />
      <main id="contenu" tabIndex={-1}>
        <NotFoundContent site={site} />
      </main>
      <Footer site={site} />
    </>
  )
}
