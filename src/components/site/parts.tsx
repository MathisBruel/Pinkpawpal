import { RichText as LexicalRichText } from '@payloadcms/richtext-lexical/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import type { Faq, Media, Problem, Product } from '@/payload-types'
import { docPath, buyUrl } from '@/lib/urls'
import { formatPrice } from '@/lib/format'
import { Icon, Arrow } from './Icon'
import { Picture } from './Picture'
import { t, type Site } from './context'

export type Crumb = { label?: string | null; href?: string }

export function Breadcrumbs({ site, items }: { site: Site; items: Crumb[] }) {
  return (
    <nav className="breadcrumb" aria-label={t(site, 'labels', 'breadcrumb')}>
      <ol>
        <li>
          <a href={`/${site.locale}/`}>{t(site, 'labels', 'home')}</a>
        </li>
        {items.map((c, i) => (
          <li key={i}>{c.href && i < items.length - 1 ? <a href={c.href}>{c.label}</a> : <span aria-current="page">{c.label}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}

export function EnBref({ site, text, label }: { site: Site; text?: string | null; label?: string }) {
  if (!text) return null
  return (
    <div className="bref">
      <strong>{label ?? t(site, 'labels', 'inShort')}</strong> {text}
    </div>
  )
}

/** Nom affiché d’un produit : nom descriptif, puis gamme et numéro. */
export const productSub = (p: Product, site: Site) => {
  const no = t(site, 'labels', 'number')
  return `PinkPawPal ${p.rangeName}${p.number ? ` · ${no}${no.endsWith('.') ? ' ' : ''}${p.number}` : ''}`
}

export function ProductCard({ site, product, headingLevel = 3 }: { site: Site; product: Product; headingLevel?: 2 | 3 }) {
  const href = docPath('products', site.locale, product)
  const image = (product.gallery?.[0] as Media | undefined) ?? null
  const buy = buyUrl(product.buyPath, site.locale, site.settings)
  const Heading = `h${headingLevel}` as 'h2' | 'h3'
  return (
    <article className="prod">
      {href && (
        <a className="prod-img" href={href} tabIndex={-1} aria-hidden="true">
          <Picture media={image} sizes="(min-width: 1200px) 280px, (min-width: 600px) 45vw, 100vw" />
        </a>
      )}
      <div className="prod-body">
        <Heading style={{ fontSize: 'inherit' }}>
          {href ? (
            <a className="prod-name" href={href}>
              {product.name}
            </a>
          ) : (
            <span className="prod-name">{product.name}</span>
          )}
        </Heading>
        <span className="prod-range">{productSub(product, site)}</span>
        {product.cardText && <p className="prod-text">{product.cardText}</p>}
        <span className="prod-price">
          {t(site, 'buttons', 'from')} <strong>{formatPrice(product.fromPrice, site.locale)}</strong>
        </span>
      </div>
      {buy && (
        <a
          className="buy"
          href={buy}
          data-buy={product.pbsId}
          data-product={product.name}
          aria-label={`${t(site, 'buttons', 'buy')} : ${product.name} (Pet Beauty Store)`}
        >
          {t(site, 'buttons', 'buy')} <Arrow />
        </a>
      )}
    </article>
  )
}

export function ProblemTile({ site, problem }: { site: Site; problem: Problem }) {
  const href = docPath('problems', site.locale, problem)
  if (!href) return null
  return (
    <a className="tile" href={href}>
      <span className="ico">
        <Icon name={problem.icon} size={26} />
      </span>
      <span>{problem.label}</span>
      <span style={{ color: 'var(--teal)' }}>
        <Arrow />
      </span>
    </a>
  )
}

/** FAQ toujours visible (jamais repliée), questions en H3 sous un H2. */
export function FaqList({ faqs }: { faqs: (Faq | number)[] | null | undefined }) {
  const list = (faqs ?? []).filter((f): f is Faq => typeof f === 'object' && Boolean(f?.question && f?.answer))
  if (!list.length) return null
  return (
    <div>
      {list.map((f) => (
        <div className="qa" key={f.id}>
          <h3>{f.question}</h3>
          <p>{f.answer}</p>
        </div>
      ))}
    </div>
  )
}

export function RichText({ data }: { data: unknown }) {
  if (!data || typeof data !== 'object') return null
  return <LexicalRichText className="rich" data={data as SerializedEditorState} />
}

export function NumberedSteps({ items }: { items: { id?: string | null; text: string }[] | null | undefined }) {
  if (!items?.length) return null
  return (
    <ol className="steps-boxes">
      {items.map((s, i) => (
        <li key={s.id ?? i}>
          <span className="step-num" aria-hidden="true">
            {i + 1}
          </span>
          <span>
            <span className="sr-only">{i + 1}. </span>
            {s.text}
          </span>
        </li>
      ))}
    </ol>
  )
}

export function UpdatedOn({ site, date }: { site: Site; date?: string | null }) {
  if (!date) return null
  const d = new Date(date)
  return (
    <p className="updated">
      {t(site, 'labels', 'updatedOn').replace(/^./, (c) => c.toUpperCase())}{' '}
      <time dateTime={d.toISOString().slice(0, 10)}>
        {new Intl.DateTimeFormat(site.locale, { day: 'numeric', month: 'long', year: 'numeric' }).format(d)}
      </time>
    </p>
  )
}

export function Section({
  children,
  cream,
  id,
  labelledBy,
}: {
  children: React.ReactNode
  cream?: boolean
  id?: string
  labelledBy?: string
}) {
  return (
    <section className={`section${cream ? ' bg-cream' : ''}`} id={id} aria-labelledby={labelledBy}>
      <div className="wrap stack">{children}</div>
    </section>
  )
}

export { Icon, Arrow }
