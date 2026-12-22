import type { PbsProduct, PbsSize } from '@/lib/prestashop'

/** Boutique fictive pour l’intégration continue (SEED_OFFLINE=true) : jamais utilisée en production. */
const size = (combinationId: number, label: string, price: number): PbsSize => ({
  combinationId,
  label,
  price,
  basePrice: price,
  inStock: true,
  isDefault: combinationId % 10 === 1,
})

export const offlineShop = {
  product: async (id: number): Promise<PbsProduct> => ({
    id,
    active: true,
    imageIds: [],
    sizes: [size(id * 10 + 1, '300 ml', 12), size(id * 10 + 2, '1000 ml', 29.5)],
    inStock: true,
  }),
}
