import type { Access, FieldAccess, PayloadRequest } from 'payload'
import type { Locale } from '@/i18n/locales'

export type Role = 'admin' | 'editor' | 'translator'

type MaybeUser = { role?: Role | null; translatorLocales?: Locale[] | null } | null | undefined

export const getRole = (req: PayloadRequest): Role | undefined =>
  ((req.user as MaybeUser)?.role ?? undefined) as Role | undefined

export const hasRole =
  (...roles: Role[]) =>
  (req: PayloadRequest): boolean => {
    const role = getRole(req)
    return Boolean(role && roles.includes(role))
  }

/** Accès collection */
export const adminOnly: Access = ({ req }) => hasRole('admin')(req)
export const staff: Access = ({ req }) => hasRole('admin', 'editor')(req)
export const anyRole: Access = ({ req }) => hasRole('admin', 'editor', 'translator')(req)
export const authenticated: Access = ({ req }) => Boolean(req.user)

/** Public : seulement les contenus publiés ; connecté : brouillons compris. */
export const publishedOrLoggedIn: Access = ({ req }) =>
  req.user ? true : { _status: { equals: 'published' } }

/** Accès champ */
export const adminFieldOnly: FieldAccess = ({ req }) => hasRole('admin')(req)

/** Le traducteur ne modifie que les champs traduits, et seulement dans ses langues. */
export const translatorCanEditLocale = (req: PayloadRequest): boolean => {
  const user = req.user as MaybeUser
  if (!user) return false
  if (user.role !== 'translator') return true
  const locale = req.locale as Locale | undefined
  return Boolean(locale && user.translatorLocales?.includes(locale))
}
