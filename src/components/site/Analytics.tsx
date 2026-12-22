'use client'

import { useEffect, useSyncExternalStore } from 'react'

/**
 * Mesure d’audience Matomo sans cookie (exemption de consentement CNIL).
 * Le script n’est chargé qu’une fois la page affichée, pour ne pas la ralentir.
 * Événements : « Clic Acheter » (produit, langue, page d’origine), « Clic Contact », « Clic Compte pro ».
 */

const OPT_OUT_KEY = 'ppp-mesure-refusee'
const OPT_OUT_EVENT = 'ppp-mesure'

type Command = [string, ...unknown[]]
declare global {
  interface Window {
    _paq?: Command[]
  }
}

function isOptedOut(): boolean {
  try {
    return window.localStorage.getItem(OPT_OUT_KEY) === '1'
  } catch {
    return false
  }
}

const CTA_EVENTS: Record<string, string> = { contact: 'Clic Contact', 'pro-signup': 'Clic Compte pro' }

export function Analytics({ url, siteId, locale }: { url: string; siteId: string; locale: string }) {
  useEffect(() => {
    if (isOptedOut()) return
    const base = url.replace(/\/*$/, '/')
    const paq = (window._paq = window._paq || [])
    paq.push(['disableCookies'])
    paq.push(['setDoNotTrack', true])
    paq.push(['setTrackerUrl', `${base}matomo.php`])
    paq.push(['setSiteId', siteId])
    paq.push(['trackPageView'])
    paq.push(['enableLinkTracking'])

    const load = () => {
      if (document.getElementById('matomo-js')) return
      const script = document.createElement('script')
      script.id = 'matomo-js'
      script.async = true
      script.src = `${base}matomo.js`
      document.head.appendChild(script)
    }
    if (document.readyState === 'complete') load()
    else window.addEventListener('load', load, { once: true })

    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLElement>('[data-buy],[data-cta]')
      if (!link || isOptedOut()) return
      const origin = `${locale} | ${window.location.pathname}`
      const { buy, product, size, cta } = link.dataset
      if (buy) {
        const action = [buy, product].filter(Boolean).join(' – ')
        window._paq?.push(['trackEvent', 'Clic Acheter', action, size ? `${origin} | ${size}` : origin])
      } else if (cta && CTA_EVENTS[cta]) {
        window._paq?.push(['trackEvent', CTA_EVENTS[cta], locale, origin])
      }
    }
    // Clic gauche et clic molette (ouverture dans un nouvel onglet).
    document.addEventListener('click', onClick)
    document.addEventListener('auxclick', onClick)
    return () => {
      window.removeEventListener('load', load)
      document.removeEventListener('click', onClick)
      document.removeEventListener('auxclick', onClick)
    }
  }, [url, siteId, locale])

  return null
}

function subscribe(callback: () => void) {
  window.addEventListener(OPT_OUT_EVENT, callback)
  window.addEventListener('storage', callback)
  return () => {
    window.removeEventListener(OPT_OUT_EVENT, callback)
    window.removeEventListener('storage', callback)
  }
}

/** Droit d’opposition : le choix est gardé dans le navigateur (aucun cookie, rien n’est envoyé). */
export function AudienceOptOut({ refuse, accept }: { refuse: string; accept: string }) {
  const optedOut = useSyncExternalStore(subscribe, isOptedOut, () => false)
  return (
    <button
      type="button"
      className="fl"
      onClick={() => {
        try {
          if (optedOut) window.localStorage.removeItem(OPT_OUT_KEY)
          else window.localStorage.setItem(OPT_OUT_KEY, '1')
        } catch {
          return
        }
        window.dispatchEvent(new Event(OPT_OUT_EVENT))
      }}
    >
      {optedOut ? accept : refuse}
    </button>
  )
}
