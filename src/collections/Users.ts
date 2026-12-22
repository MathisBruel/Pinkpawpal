import type { CollectionConfig } from 'payload'
import { adminFieldOnly, adminOnly, hasRole } from '@/access/roles'
import { localeNames, locales } from '@/i18n/locales'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Utilisateur', plural: 'Utilisateurs' },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'email', 'role'],
    group: 'Administration',
  },
  auth: { maxLoginAttempts: 5, lockTime: 15 * 60 * 1000 },
  access: {
    admin: ({ req }) => Boolean(req.user),
    create: adminOnly,
    delete: adminOnly,
    read: ({ req }) => (hasRole('admin')(req) ? true : req.user ? { id: { equals: req.user.id } } : false),
    update: ({ req }) => (hasRole('admin')(req) ? true : req.user ? { id: { equals: req.user.id } } : false),
  },
  fields: [
    { name: 'name', label: 'Nom', type: 'text', required: true },
    {
      name: 'role',
      label: 'Rôle',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      saveToJWT: true,
      access: { create: adminFieldOnly, update: adminFieldOnly },
      options: [
        { label: 'Administrateur (tout)', value: 'admin' },
        { label: 'Rédacteur (contenus et médias)', value: 'editor' },
        { label: 'Traducteur (champs de ses langues)', value: 'translator' },
      ],
    },
    {
      name: 'translatorLocales',
      label: 'Langues du traducteur',
      type: 'select',
      hasMany: true,
      saveToJWT: true,
      access: { create: adminFieldOnly, update: adminFieldOnly },
      options: locales.map((l) => ({ label: localeNames[l], value: l })),
      admin: {
        condition: (data) => data?.role === 'translator',
        description: 'Le traducteur ne peut modifier que les champs traduits de ces langues.',
      },
    },
  ],
}
