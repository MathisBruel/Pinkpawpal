import type { CollectionConfig } from 'payload'
import { anyRole, publishedOrLoggedIn, staff } from '@/access/roles'
import { revalidateCollection, revalidateCollectionDelete } from '@/hooks/revalidate'
import { slugRedirects } from '@/hooks/slugRedirects'
import type { RoutedCollection } from '@/lib/routes'

/** Réglages communs aux contenus éditoriaux : brouillons, publication programmée, historique, accès, ISR. */
export const contentDefaults = (slug: RoutedCollection): Pick<CollectionConfig, 'access' | 'versions' | 'hooks'> => ({
  access: {
    read: publishedOrLoggedIn,
    create: staff,
    update: anyRole,
    delete: staff,
  },
  versions: {
    maxPerDoc: 50,
    drafts: { schedulePublish: true },
  },
  hooks: {
    afterChange: [slugRedirects(slug), revalidateCollection(slug)],
    afterDelete: [revalidateCollectionDelete(slug)],
  },
})
