import { Poppins } from 'next/font/google'
import { notFound } from 'next/navigation'
import { Analytics } from '@/components/site/Analytics'
import { defaultLocale, isLocale, locales } from '@/i18n/locales'
import { getAllLiveSlugsUncached, getGlobals } from '@/lib/data'
import { siteUrl } from '@/lib/urls'
import '../styles.css'

// Poppins auto-hébergée (téléchargée au build, servie depuis le domaine du site), sous-ensemble latin.
const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-poppins',
})


/**
 * Langues pré-générées au build : seulement celles dont l’accueil est publié et « Validé ».
 * Important : si une langue sans contenu était listée, sa liste de pages vide ferait
 * abandonner à Next.js la pré-génération de TOUTES les langues. Les autres langues restent
 * servies à la demande (404 tant qu’elles ne sont pas traduites).
 */
export async function generateStaticParams() {
  const live = []
  for (const locale of locales) {
    const slugs = await getAllLiveSlugsUncached(locale)
    if (slugs.pages.some((p) => p.pageType === 'home')) live.push({ locale })
  }
  return live.length ? live : [{ locale: defaultLocale }]
}

export const metadata = {
  metadataBase: new URL(siteUrl),
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const { ui, settings } = await getGlobals(locale)
  const skip = ui?.buttons?.skipToContent || 'Aller au contenu'

  return (
    <html lang={locale} className={poppins.variable}>
      <head>
        {/* Sans JavaScript : le menu mobile reste affiché, le bouton est masqué. */}
        <noscript>
          <style>{'.main-nav{display:block!important}.menu-toggle{display:none!important}'}</style>
        </noscript>
      </head>
      <body>
        <a className="skip" href="#contenu">
          {skip}
        </a>
        {children}
        {settings.matomoUrl && settings.matomoSiteId && (
          <Analytics url={settings.matomoUrl} siteId={settings.matomoSiteId} locale={locale} />
        )}
      </body>
    </html>
  )
}
