import type { BrandIdentity, Navigation, SeoDefault, SiteSetting, UiString } from '@/payload-types'
import type { Locale } from '@/i18n/locales'
import { uiStringGroups } from '@/globals/UiStrings'

/** Contexte de rendu d’une page publique. */
export type Site = {
  locale: Locale
  ui: UiString
  settings: SiteSetting
  identity: BrandIdentity
  navigation: Navigation
  seo: SeoDefault
  /** URL de la même page dans chaque langue publiée (sélecteur de drapeaux, hreflang). */
  alternates: Partial<Record<Locale, string>>
  /** Entrée de menu à souligner. */
  navKey?: string | null
}

type Groups = typeof uiStringGroups

/** Texte commun traduit ; repli sur le texte français par défaut si le champ est vide. */
export const t = <G extends keyof Groups>(site: Site, group: G, key: keyof Groups[G]['keys']): string => {
  const value = (site.ui?.[group] as Record<string, string | null | undefined> | undefined)?.[key as string]
  return value || (uiStringGroups[group].keys as Record<string, string>)[key as string]
}
