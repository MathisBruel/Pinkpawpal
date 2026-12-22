import type { Media } from '@/payload-types'
import { localeNames, locales } from '@/i18n/locales'
import { linkHref, type LinkValue } from '@/lib/urls'
import { Flag } from './Flag'
import { Icon } from './Icon'
import { logoSrc } from './Picture'
import { MenuToggle } from './MenuToggle'
import { t, type Site } from './context'

export function Header({ site }: { site: Site }) {
  const { locale, navigation, identity, settings } = site
  const ppp = identity.brandLogo as Media | null
  const pbs = identity.distributorLogo as Media | null
  const shopUrl = (settings.shopBaseUrl || 'https://www.petbeautystore.com') + (settings.shopSearchPath || `/${locale}/`)

  return (
    <header className="site-header">
      <div className="wrap">
        <div className="header-top">
          <a className="brand" href={`/${locale}/`} aria-label={`PinkPawPal France, ${t(site, 'labels', 'home').toLowerCase()}`}>
            {ppp?.url && <img className="logo-ppp" src={logoSrc(ppp)} alt="PinkPawPal" width={ppp.width ?? 543} height={ppp.height ?? 122} />}
            <span className="brand-sep" aria-hidden="true" />
            {pbs?.url && (
              <img className="logo-pbs" src={logoSrc(pbs)} alt={pbs.alt || 'Pet Beauty Store'} width={pbs.width ?? 596} height={pbs.height ?? 235} />
            )}
          </a>
          <div className="header-tools">
            <nav aria-label={t(site, 'labels', 'chooseLanguage')}>
              <ul className="langs">
                {locales.map((l) => {
                  const href = site.alternates[l]
                  const current = l === locale
                  const content = (
                    <>
                      <Flag locale={l} />
                      <span>{l.toUpperCase()}</span>
                    </>
                  )
                  return (
                    <li key={l}>
                      {href ? (
                        <a
                          className="lang"
                          href={href}
                          hrefLang={l}
                          lang={l}
                          aria-current={current ? 'true' : undefined}
                          aria-label={`${l.toUpperCase()} – ${localeNames[l]}`}
                          title={localeNames[l]}
                        >
                          {content}
                        </a>
                      ) : (
                        <span className="lang is-off" aria-disabled="true" lang={l} title={localeNames[l]}>
                          {content}
                          <span className="sr-only">{localeNames[l]}</span>
                        </span>
                      )}
                    </li>
                  )
                })}
              </ul>
            </nav>
            <a className="shop-link" href={shopUrl}>
              <Icon name="shop" size={20} />
              {navigation.shopLinkLabel || 'Boutique Pet Beauty Store'}
            </a>
          </div>
        </div>
        <MenuToggle label={t(site, 'buttons', 'menu')} closeLabel={t(site, 'buttons', 'closeMenu')} />
        <nav id="main-nav" className="main-nav" aria-label={t(site, 'labels', 'mainNav')}>
          <ul>
            {(navigation.header ?? []).map((item) => {
              const href = linkHref(item.link as LinkValue, locale)
              if (!href) return null
              return (
                <li key={item.id}>
                  <a href={href} aria-current={item.navKey && item.navKey === site.navKey ? 'page' : undefined}>
                    {item.link?.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
