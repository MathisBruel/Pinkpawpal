/**
 * Contrôle d’une traduction avant import : npm run check:translation -- --locale=it
 * « En bref » 40–60 mots, titres SEO ≤ 60 caractères, accroches ≤ 120, FAQ ≤ 2 phrases,
 * contenus et textes communs complets, même nombre de blocs que le français.
 */
import { en } from '@/seed/data/i18n/en'
import { it } from '@/seed/data/i18n/it'
import { es } from '@/seed/data/i18n/es'
import { de } from '@/seed/data/i18n/de'
import type { Translation } from '@/seed/data/i18n/types'
import { products } from '@/seed/data/products'
import { faqs, problems } from '@/seed/data/editorial'
import { pages } from '@/seed/data/pages'
import { uiStringGroups } from '@/globals/UiStrings'

const all: Record<string, Translation> = { en, it, es, de }
const locale = process.argv.find((a) => a.startsWith('--locale='))?.split('=')[1] ?? ''
const tr = all[locale]
if (!tr) throw new Error(`Langue inconnue : ${locale}`)

const wc = (s: string) => s.trim().split(/\s+/).length
const sentences = (v: string) =>
  v
    .replace(/\b(No|Nr|Núm|Dr|St|M|Mme|etc|ca|z\.B|bzw)\.\s/gi, '$1 ')
    .trim()
    .split(/(?<=[.!?])\s+(?=[A-ZÀ-ÖØ-Þ0-9«"“¿¡])/u)
    .filter(Boolean)
const bad: string[] = []
const bref = (k: string, s?: string) => {
  if (!s) return bad.push(`En bref manquant : ${k}`)
  const n = wc(s)
  if (n < 40 || n > 60) bad.push(`En bref ${k} : ${n} mots`)
}
const title = (k: string, s?: string) => s && s.length > 60 && bad.push(`Titre ${k} : ${s.length} caractères`)

for (const p of products) {
  const t = tr.products[p.pbsId]
  if (!t) {
    bad.push(`Produit manquant : ${p.pbsId}`)
    continue
  }
  bref(`produit ${p.pbsId}`, t.enBref)
  title(`produit ${p.pbsId}`, t.metaTitle)
  if (t.cardText.length > 120) bad.push(`Accroche ${p.pbsId} : ${t.cardText.length}`)
}
for (const p of problems) {
  const t = tr.problems[p.key]
  if (!t) bad.push(`Problème manquant : ${p.key}`)
  else {
    bref(`problème ${p.key}`, t.enBref)
    title(`problème ${p.key}`, t.metaTitle)
  }
}
for (const f of faqs) {
  const t = tr.faqs[f.key]
  if (!t) bad.push(`FAQ manquante : ${f.key}`)
  else if (sentences(t.answer).length > 2) bad.push(`FAQ ${f.key} : ${sentences(t.answer).length} phrases`)
}
for (const pg of pages) {
  const t = tr.pages[pg.key]
  if (!t) {
    bad.push(`Page manquante : ${pg.key}`)
    continue
  }
  bref(`page ${pg.key}`, t.enBref)
  title(`page ${pg.key}`, t.metaTitle)
  if (t.layout.length !== pg.layout.length) bad.push(`Page ${pg.key} : ${t.layout.length} blocs au lieu de ${pg.layout.length}`)
}
bref('article', tr.article.enBref)
title('article', tr.article.metaTitle)
for (const [g, def] of Object.entries(uiStringGroups)) for (const k of Object.keys(def.keys)) if (!tr.ui[g]?.[k]) bad.push(`Texte commun manquant : ${g}.${k}`)
console.log(bad.length ? bad.join('\n') : `${locale.toUpperCase()} conforme`)
process.exit(bad.length ? 1 : 0)
