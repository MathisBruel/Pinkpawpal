/**
 * Client du webservice PrestaShop de Pet Beauty Store (lecture seule).
 * Utilisé par l’import des images, le seed et la synchronisation nocturne des prix.
 * Ressources lues : products, combinations, product_option_values, stock_availables,
 * specific_prices, tax_rules, taxes, images. Aucune donnée client n’est lue.
 */

const FRANCE_COUNTRY_ID = '8'
const EUR_CURRENCY_ID = '1'

type Json = Record<string, unknown>

export type PbsSize = {
  combinationId: number
  label: string
  /** Prix public TTC affiché en boutique (remises « tout le monde » comprises). */
  price: number
  /** Prix TTC avant remise. */
  basePrice: number
  gtin?: string
  inStock: boolean
  isDefault: boolean
}

export type PbsProduct = {
  id: number
  reference?: string
  gtin?: string
  active: boolean
  /** Identifiants d’image dans l’ordre de la galerie (la couverture en premier). */
  imageIds: number[]
  sizes: PbsSize[]
  /** Produit sans déclinaison : prix unique. */
  price?: number
  inStock: boolean
}

export class PrestaShopClient {
  private auth: string
  private taxCache = new Map<string, number>()
  private optionValues?: Map<string, string>

  constructor(
    private baseUrl = (process.env.PRESTASHOP_URL || 'https://www.petbeautystore.com').replace(/\/$/, ''),
    apiKey = process.env.PRESTASHOP_API_KEY || '',
  ) {
    if (!apiKey) throw new Error('PRESTASHOP_API_KEY manquante dans .env')
    this.auth = 'Basic ' + Buffer.from(`${apiKey}:`).toString('base64')
  }

  private async get<T = Json>(path: string, attempt = 1): Promise<T> {
    const sep = path.includes('?') ? '&' : '?'
    const res = await fetch(`${this.baseUrl}/api/${path}${sep}output_format=JSON`, {
      headers: { Authorization: this.auth, 'User-Agent': 'PinkPawPal-France-site/1.0' },
    })
    if (!res.ok) {
      if (attempt < 3 && res.status >= 500) return this.get(path, attempt + 1)
      throw new Error(`PrestaShop ${res.status} sur /api/${path.split('?')[0]}`)
    }
    const json = await res.json()
    // PrestaShop renvoie [] quand une liste filtrée est vide.
    return (Array.isArray(json) ? {} : json) as T
  }

  /** Taux de TVA France pour un groupe de règles de taxe (ex. 0,2). */
  async vatRate(taxRulesGroupId: string): Promise<number> {
    if (this.taxCache.has(taxRulesGroupId)) return this.taxCache.get(taxRulesGroupId)!
    let rate = 0.2
    if (taxRulesGroupId && taxRulesGroupId !== '0') {
      const rules = await this.get<{ tax_rules?: { id_tax: string }[] }>(
        `tax_rules?display=[id_tax]&filter[id_tax_rules_group]=${taxRulesGroupId}&filter[id_country]=${FRANCE_COUNTRY_ID}`,
      )
      const taxId = rules.tax_rules?.[0]?.id_tax
      if (taxId && taxId !== '0') {
        const tax = await this.get<{ tax?: { rate: string } }>(`taxes/${taxId}`)
        if (tax.tax?.rate) rate = Number(tax.tax.rate) / 100
      }
    } else {
      rate = 0
    }
    this.taxCache.set(taxRulesGroupId, rate)
    return rate
  }

  private async optionValueNames(): Promise<Map<string, string>> {
    if (this.optionValues) return this.optionValues
    const r = await this.get<{ product_option_values?: { id: number; name: string }[] }>(
      'product_option_values?display=[id,name]&language=1',
    )
    this.optionValues = new Map((r.product_option_values ?? []).map((o) => [String(o.id), String(o.name).trim()]))
    return this.optionValues
  }

  /** Identifiants des images d’un produit, dans l’ordre de la galerie. */
  async imageIds(productId: number): Promise<number[]> {
    const res = await fetch(`${this.baseUrl}/api/images/products/${productId}`, {
      headers: { Authorization: this.auth },
    })
    if (!res.ok) return []
    const xml = await res.text()
    return [...xml.matchAll(/declination id="(\d+)"/g)].map((m) => Number(m[1]))
  }

  /** URL de l’original haute définition : chaque chiffre de l’ID devient un dossier. */
  originalImageUrl(imageId: number): string {
    return `${this.baseUrl}/img/p/${String(imageId).split('').join('/')}/${imageId}.jpg`
  }

  async product(productId: number): Promise<PbsProduct> {
    const p = (
      await this.get<{ products: Json[] }>(
        `products?display=[id,reference,ean13,price,id_tax_rules_group,active,id_default_image]&filter[id]=${productId}`,
      )
    ).products?.[0]
    if (!p) throw new Error(`Produit ${productId} introuvable`)
    const vat = await this.vatRate(String(p.id_tax_rules_group))
    const basePriceHT = Number(p.price)

    const [combos, stocks, specifics, images, names] = await Promise.all([
      this.get<{ combinations?: Json[] }>(`combinations?display=full&filter[id_product]=${productId}`),
      this.get<{ stock_availables?: Json[] }>(
        `stock_availables?display=[id_product_attribute,quantity,out_of_stock]&filter[id_product]=${productId}`,
      ),
      this.get<{ specific_prices?: Json[] }>(`specific_prices?display=full&filter[id_product]=${productId}`),
      this.imageIds(productId),
      this.optionValueNames(),
    ])

    const stockOf = (attr: string) => {
      const s = stocks.stock_availables?.find((x) => String(x.id_product_attribute) === attr)
      // out_of_stock = 1 : commande autorisée hors stock.
      return s ? Number(s.quantity) > 0 || String(s.out_of_stock) === '1' : true
    }

    const now = Date.now()
    const inRange = (from: unknown, to: unknown) => {
      const f = String(from)
      const t = String(to)
      if (!f.startsWith('0000') && Date.parse(f.replace(' ', 'T')) > now) return false
      if (!t.startsWith('0000') && Date.parse(t.replace(' ', 'T')) < now) return false
      return true
    }
    // Remises publiques uniquement : tout client, tout groupe, France ou tous pays, euro, dès 1 unité.
    const publicSpecifics = (specifics.specific_prices ?? []).filter(
      (s) =>
        String(s.id_customer) === '0' &&
        String(s.id_group) === '0' &&
        ['0', FRANCE_COUNTRY_ID].includes(String(s.id_country)) &&
        ['0', EUR_CURRENCY_ID].includes(String(s.id_currency)) &&
        Number(s.from_quantity) <= 1 &&
        inRange(s.from, s.to),
    )

    const publicPrice = (priceHT: number, attr: string) => {
      const ttc = priceHT * (1 + vat)
      const rule =
        publicSpecifics.find((s) => String(s.id_product_attribute) === attr) ??
        publicSpecifics.find((s) => String(s.id_product_attribute) === '0')
      if (!rule) return round(ttc)
      let price = Number(rule.price) >= 0 ? Number(rule.price) * (1 + vat) : ttc
      const red = Number(rule.reduction)
      if (rule.reduction_type === 'percentage') price = price * (1 - red)
      else price = price - (String(rule.reduction_tax) === '1' ? red : red * (1 + vat))
      return round(price)
    }

    const sizes: PbsSize[] = (combos.combinations ?? [])
      .map((c) => {
        const attr = String(c.id)
        const ov = (c.associations as { product_option_values?: { id: string }[] } | undefined)?.product_option_values
        const label = ov?.map((o) => names.get(String(o.id))).filter(Boolean).join(' – ') || attr
        const priceHT = basePriceHT + Number(c.price)
        return {
          combinationId: Number(c.id),
          label,
          price: publicPrice(priceHT, attr),
          basePrice: round(priceHT * (1 + vat)),
          gtin: String(c.ean13 || '') || undefined,
          inStock: stockOf(attr),
          isDefault: String(c.default_on) === '1',
        }
      })
      .sort((a, b) => a.basePrice - b.basePrice)

    return {
      id: productId,
      reference: (p.reference as string) || undefined,
      gtin: String(p.ean13 || '') || undefined,
      active: String(p.active) === '1',
      imageIds: images,
      sizes,
      price: sizes.length ? undefined : publicPrice(basePriceHT, '0'),
      inStock: sizes.length ? sizes.some((s) => s.inStock) : stockOf('0'),
    }
  }
}

const round = (n: number) => Math.round(n * 100) / 100
