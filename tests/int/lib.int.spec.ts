import { describe, expect, it } from 'vitest'
import { fill, formatPrice, plainText, readingMinutes } from '@/lib/format'
import { buildPath } from '@/lib/routes'
import { slugify } from '@/lib/slugify'
import { buyUrl, docPath } from '@/lib/urls'

const spaces = (s: string) => s.replace(/[\u00a0\u202f]/g, ' ')

describe('format', () => {
  it('écrit les prix au format de chaque langue', () => {
    expect(spaces(formatPrice(21, 'fr'))).toBe('21,00 €')
    expect(spaces(formatPrice(21, 'en'))).toBe('€21.00')
    expect(spaces(formatPrice(21.5, 'de'))).toBe('21,50 €')
    expect(formatPrice(null, 'fr')).toBe('')
  })
  it('remplace les variables et ignore les clés techniques', () => {
    expect(fill('Dès {amount}', { amount: '69 €' })).toBe('Dès 69 €')
    expect(plainText([{ blockType: 'text', id: 'x', title: 'Bonjour' }])).toBe('Bonjour')
    expect(readingMinutes('mot '.repeat(400))).toBe(2)
  })
})

describe('adresses', () => {
  it('traduit les segments et termine par un slash', () => {
    expect(buildPath('products', 'de', 'x')).toBe('/de/produkte/x/')
    expect(buildPath('problems', 'it', 'x')).toBe('/it/soluzioni/x/')
    expect(buildPath('article-categories', 'es', 'x')).toBe('/es/consejos/c/x/')
    expect(buildPath('pages', 'fr', 'accueil', 'home')).toBe('/fr/')
  })
  it('crée des slugs ASCII', () => {
    expect(slugify('Shampooing blanchissant N°5')).toBe('shampooing-blanchissant-n5')
    expect(slugify('Fell weiß')).toBe('fell-weiss')
  })
  it('ne donne pas de lien vers un contenu qui n’est pas en ligne', () => {
    expect(docPath('products', 'it', { slug: 'x', translationStatus: 'machine' })).toBeNull()
    expect(docPath('products', 'it', { slug: 'x', _status: 'draft' })).toBeNull()
    expect(docPath('products', 'it', { slug: 'x', translationStatus: 'validated' })).toBe('/it/prodotti/x/')
  })
  it('ajoute les paramètres UTM au lien d’achat', () => {
    const url = new URL(buyUrl('/fr/a/1-b.html', 'fr', {})!)
    expect(url.origin + url.pathname).toBe('https://www.petbeautystore.com/fr/a/1-b.html')
    expect(Object.fromEntries(url.searchParams)).toEqual({ utm_source: 'pinkpawpal-site', utm_medium: 'referral', utm_campaign: 'fr' })
    expect(buyUrl(null, 'fr', {})).toBeNull()
  })
})
