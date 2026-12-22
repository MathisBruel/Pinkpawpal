import type { Media } from '@/payload-types'
import { linkHref, type LinkValue } from '@/lib/urls'
import { AudienceOptOut } from './Analytics'
import { logoSrc } from './Picture'
import type { Site } from './context'

const networkLabel: Record<string, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  pinterest: 'Pinterest',
  linkedin: 'LinkedIn',
}

/** Opposition à la mesure d’audience (affichée seulement si Matomo est réglé). */
const optOutLabels: Record<string, { refuse: string; accept: string }> = {
  fr: { refuse: 'Refuser la mesure d’audience', accept: 'Réactiver la mesure d’audience' },
  en: { refuse: 'Opt out of audience measurement', accept: 'Turn audience measurement back on' },
  it: { refuse: 'Rifiuta la misurazione delle visite', accept: 'Riattiva la misurazione delle visite' },
  es: { refuse: 'Rechazar la medición de audiencia', accept: 'Reactivar la medición de audiencia' },
  de: { refuse: 'Reichweitenmessung ablehnen', accept: 'Reichweitenmessung wieder aktivieren' },
}

export function Footer({ site }: { site: Site }) {
  const { navigation, settings, identity, locale } = site
  const ppp = identity.brandLogo as Media | null
  const pbs = identity.distributorLogo as Media | null
  const contactTitle: Record<string, string> = {
    fr: 'Nous contacter',
    en: 'Contact us',
    it: 'Contattaci',
    es: 'Contacto',
    de: 'Kontakt',
  }

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-cols">
          <div className="footer-col">
            <div className="footer-logos">
              {ppp?.url && <img src={logoSrc(ppp)} loading="lazy" alt="PinkPawPal" height={28} width={Math.round(((ppp.width ?? 543) / (ppp.height ?? 122)) * 28)} />}
              {pbs?.url && (
                <img src={logoSrc(pbs)} loading="lazy" alt="Pet Beauty Store" height={34} width={Math.round(((pbs.width ?? 596) / (pbs.height ?? 235)) * 34)} />
              )}
            </div>
            {navigation.footerTagline && <p>{navigation.footerTagline}</p>}
          </div>
          <address className="footer-col" style={{ fontStyle: 'normal' }}>
            <strong>{contactTitle[locale]}</strong>
            <span>
              {settings.companyName}
              <br />
              {settings.street}
              <br />
              {settings.postalCode} {settings.city}
            </span>
            {settings.phone && (
              <a className="fl" href={`tel:${settings.phoneE164 || settings.phone}`}>
                {settings.phone}
              </a>
            )}
            {settings.email && (
              <a className="fl" href={`mailto:${settings.email}`}>
                {settings.email}
              </a>
            )}
          </address>
          {(navigation.footerColumns ?? []).map((col) => (
            <nav key={col.id} className="footer-col" aria-label={col.title}>
              <strong>{col.title}</strong>
              <ul>
                {(col.links ?? []).map((l) => {
                  const href = linkHref(l.link as LinkValue, locale)
                  return href ? (
                    <li key={l.id}>
                      <a className="fl" href={href}>
                        {l.link?.label}
                      </a>
                    </li>
                  ) : null
                })}
                {col.showSocials &&
                  (settings.socials ?? []).map((s) => (
                    <li key={s.id}>
                      <a className="fl" href={s.url} rel="me">
                        {networkLabel[s.network] ?? s.network}
                      </a>
                    </li>
                  ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <span>{navigation.copyright}</span>
          <ul>
            {(navigation.legalLinks ?? []).map((l) => {
              const href = linkHref(l.link as LinkValue, locale)
              return href ? (
                <li key={l.id}>
                  <a className="fl" href={href}>
                    {l.link?.label}
                  </a>
                </li>
              ) : null
            })}
            {settings.matomoUrl && settings.matomoSiteId && (
              <li>
                <AudienceOptOut {...(optOutLabels[locale] ?? optOutLabels.fr)} />
              </li>
            )}
          </ul>
        </div>
      </div>
    </footer>
  )
}
