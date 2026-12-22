import type { Faq, Media, Page, Problem, Product } from '@/payload-types'
import { getArticles, getFamilies, getFaqs, getProblems, getProducts } from '@/lib/data'
import { docPath, linkHref, type LinkValue } from '@/lib/urls'
import { Picture, logoSrc } from './Picture'
import { Arrow, Breadcrumbs, FaqList, Icon, ProblemTile, ProductCard, RichText, Section, type Crumb } from './parts'
import { t, type Site } from './context'

type Block = NonNullable<Page['layout']>[number]
type BlockOf<T extends Block['blockType']> = Extract<Block, { blockType: T }>
type LinkRow = { id?: string | null; link?: LinkValue | null } | null | undefined

const firstLink = (rows: LinkRow[] | null | undefined, site: Site) => {
  const row = rows?.[0]
  const href = linkHref(row?.link, site.locale)
  return href ? { href, label: row?.link?.label ?? '' } : null
}

function Hero({ block, site, crumbs }: { block: BlockOf<'hero'>; site: Site; crumbs?: Crumb[] }) {
  const links = (block.links ?? []).map((r) => ({ href: linkHref(r.link as LinkValue, site.locale), label: r.link?.label }))
  const image = block.image as Media | null
  return (
    <section className="hero">
      <div className="wrap hero-inner">
        <div className="hero-text">
          {crumbs && <Breadcrumbs site={site} items={crumbs} />}
          <h1 className={crumbs ? 'h1-sm' : undefined}>{block.title}</h1>
          {block.text && <p className="lead">{block.text}</p>}
          {links.some((l) => l.href) && (
            <div className="actions">
              {links.map((l, i) =>
                l.href ? (
                  <a key={i} className={i === 0 ? 'btn' : 'btn2'} href={l.href}>
                    {l.label}
                    {i === 0 && <Arrow />}
                  </a>
                ) : null,
              )}
            </div>
          )}
        </div>
        {image && (
          <div className="hero-img">
            <Picture media={image} sizes="(min-width: 900px) 420px, 100vw" priority />
          </div>
        )}
      </div>
    </section>
  )
}

async function ProblemGrid({ block, site }: { block: BlockOf<'problemGrid'>; site: Site }) {
  const chosen = (block.problems ?? []).filter((p): p is Problem => typeof p === 'object')
  const problems = chosen.length ? chosen : await getProblems(site.locale)
  return (
    <section className="wrap" style={{ paddingTop: 56 }}>
      <div className="stack" style={{ gap: 22 }}>
        {block.heading && <h2>{block.heading}</h2>}
        {block.intro && <p className="lead">{block.intro}</p>}
        <div className="grid-tiles">
          {problems.map((p) => (
            <ProblemTile key={p.id} site={site} problem={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

async function ProductGrid({ block, site }: { block: BlockOf<'productGrid'>; site: Site }) {
  const chosen = (block.products ?? []).filter((p): p is Product => typeof p === 'object')
  const products = chosen.length ? chosen : await getProducts(site.locale)
  const link = firstLink(block.link as LinkRow[], site)

  if (block.groupByFamily) {
    const families = await getFamilies(site.locale)
    const groups = families
      .map((f) => ({ family: f, items: products.filter((p) => (typeof p.family === 'object' ? p.family?.id : p.family) === f.id) }))
      .filter((g) => g.items.length)
    return (
      <>
        <div className="wrap" style={{ paddingTop: 32 }}>
          <ul className="chips">
            {groups.map((g) => (
              <li key={g.family.id}>
                <a href={`#${g.family.slug}`}>{g.family.name}</a>
              </li>
            ))}
          </ul>
        </div>
        {groups.map((g, i) => (
          <Section key={g.family.id} id={g.family.slug ?? undefined} cream={i % 2 === 1} labelledBy={`fam-${g.family.id}`}>
            <div className="stack" style={{ gap: 8 }}>
              <h2 id={`fam-${g.family.id}`}>{g.family.name}</h2>
              {g.family.description && <p className="muted">{g.family.description}</p>}
            </div>
            <div className="grid">
              {g.items.map((p) => (
                <ProductCard key={p.id} site={site} product={p} />
              ))}
            </div>
          </Section>
        ))}
      </>
    )
  }

  return (
    <Section>
      {block.heading && <h2>{block.heading}</h2>}
      {block.intro && <p className="lead">{block.intro}</p>}
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} site={site} product={p} />
        ))}
      </div>
      {link && (
        <a className="btn2" href={link.href}>
          {link.label}
        </a>
      )}
    </Section>
  )
}

function Steps({ block }: { block: BlockOf<'steps'> }) {
  const items = block.items ?? []
  return (
    <Section cream>
      <div className="stack" style={{ gap: 10 }}>
        {block.heading && <h2>{block.heading}</h2>}
        {block.intro && <p className="lead muted">{block.intro}</p>}
      </div>
      {block.style === 'list' ? (
        <ol className="steps-list">
          {items.map((s) => (
            <li key={s.id}>
              <strong>{s.title}</strong> {s.text}
            </li>
          ))}
        </ol>
      ) : (
        <ol className="steps-cards">
          {items.map((s, i) => (
            <li key={s.id} className="card">
              <span className="step-num" aria-hidden="true">
                {i + 1}
              </span>
              <strong className="card-title">{s.title}</strong>
              {s.text && <span className="muted">{s.text}</span>}
            </li>
          ))}
        </ol>
      )}
    </Section>
  )
}

function Features({ block }: { block: BlockOf<'features'> }) {
  const list = (
    <ul className="features">
      {(block.items ?? []).map((f) => (
        <li key={f.id} className="feature">
          <span>
            <Icon name={f.icon} size={30} />
          </span>
          <div>
            <strong>{f.title}</strong>
            {f.text && <span className="small">{f.text}</span>}
          </div>
        </li>
      ))}
    </ul>
  )
  if (block.heading) {
    return (
      <Section>
        <h2>{block.heading}</h2>
        {list}
      </Section>
    )
  }
  return (
    <div className="wrap" style={{ paddingTop: 48, paddingBottom: 24 }}>
      {list}
    </div>
  )
}

function Duo({ block, site }: { block: BlockOf<'duo'>; site: Site }) {
  const link = firstLink(block.link as LinkRow[], site)
  return (
    <Section cream>
      {block.heading && <h2>{block.heading}</h2>}
      <div className="grid-2">
        {(block.columns ?? []).map((c) => {
          const colLink = firstLink(c.link as LinkRow[], site)
          const logo = c.image as Media | null
          return (
            <div key={c.id} className="card" style={{ padding: 28, gap: 14 }}>
              {logo?.url && (
                <img
                  src={logoSrc(logo)}
                  alt={logo.alt ?? ''}
                  height={52}
                  width={Math.round(((logo.width ?? 400) / (logo.height ?? 100)) * 52)}
                  style={{ height: 52, width: 'auto', alignSelf: 'flex-start' }}
                  loading="lazy"
                />
              )}
              {c.title && (block.heading ? <h3>{c.title}</h3> : <h2 className="h3">{c.title}</h2>)}
              <p style={{ lineHeight: 1.65 }}>{c.text}</p>
              {colLink && (
                <a className="btn2" href={colLink.href}>
                  {colLink.label}
                </a>
              )}
            </div>
          )
        })}
      </div>
      {link && (
        <a className="btn2" href={link.href}>
          {link.label}
        </a>
      )}
    </Section>
  )
}

const rubricLabels: Record<string, Record<string, string>> = {
  fr: { buy: 'Acheter', shipping: 'Prix et livraison', usage: 'Utilisation', problems: 'Problèmes de pelage', brand: 'La marque', pros: 'Professionnels' },
  en: { buy: 'Buying', shipping: 'Prices and delivery', usage: 'Using the products', problems: 'Coat problems', brand: 'The brand', pros: 'Professionals' },
  it: { buy: 'Acquistare', shipping: 'Prezzi e consegna', usage: 'Utilizzo', problems: 'Problemi del pelo', brand: 'Il marchio', pros: 'Professionisti' },
  es: { buy: 'Comprar', shipping: 'Precios y envío', usage: 'Uso', problems: 'Problemas del pelaje', brand: 'La marca', pros: 'Profesionales' },
  de: { buy: 'Kaufen', shipping: 'Preise und Versand', usage: 'Anwendung', problems: 'Fellprobleme', brand: 'Die Marke', pros: 'Fachhandel' },
}
const rubricOrder = ['buy', 'shipping', 'usage', 'problems', 'brand', 'pros']

async function FaqBlock({ block, site }: { block: BlockOf<'faq'>; site: Site }) {
  const link = firstLink(block.link as LinkRow[], site)
  if (block.source === 'all') {
    const all = await getFaqs(site.locale)
    return (
      <div className="wrap" style={{ paddingTop: 40, paddingBottom: 40 }}>
        <div className="stack" style={{ maxWidth: 860 }}>
          {rubricOrder.map((r) => {
            const items = all.filter((f) => f.rubric === r)
            if (!items.length) return null
            return (
              <section key={r} aria-labelledby={`rub-${r}`}>
                <h2 id={`rub-${r}`}>{rubricLabels[site.locale]?.[r] ?? r}</h2>
                <FaqList faqs={items} />
              </section>
            )
          })}
        </div>
      </div>
    )
  }
  const faqs = (block.faqs ?? []).filter((f): f is Faq => typeof f === 'object')
  return (
    <Section>
      <h2>{block.heading || t(site, 'labels', 'faq')}</h2>
      <div style={{ maxWidth: 860 }}>
        <FaqList faqs={faqs} />
      </div>
      {link && (
        <a className="btn2" href={link.href}>
          {link.label}
        </a>
      )}
    </Section>
  )
}

function Callout({ block, site }: { block: BlockOf<'callout'>; site: Site }) {
  const link = firstLink(block.link as LinkRow[], site)
  if (block.tone === 'cream') {
    return (
      <div className="wrap" style={{ paddingBottom: 56 }}>
        <div className="callout-cream">
          <div className="callout-inner">
            <div className="stack" style={{ gap: 6 }}>
              <strong className="card-title">{block.title}</strong>
              {block.text && <p>{block.text}</p>}
            </div>
            {link && (
              <a className="btn" href={link.href}>
                {link.label} <Arrow />
              </a>
            )}
          </div>
        </div>
      </div>
    )
  }
  return (
    <section className="callout-navy">
      <div className="wrap callout-inner">
        <div className="stack" style={{ gap: 6 }}>
          <h2>{block.title}</h2>
          {block.text && <p>{block.text}</p>}
        </div>
        {link && (
          <a className="btn btn-white btn-lg" href={link.href}>
            {link.label} <Arrow />
          </a>
        )}
      </div>
    </section>
  )
}

function RichTextBlock({ block }: { block: BlockOf<'richText'> }) {
  return (
    <Section>
      {block.heading && <h2>{block.heading}</h2>}
      {block.citable && <p className="citable">{block.citable}</p>}
      <RichText data={block.content} />
    </Section>
  )
}

function Identity({ block, site }: { block: BlockOf<'identity'>; site: Site }) {
  const id = site.identity
  const labels: Record<string, Record<string, string>> = {
    fr: { brand: 'Marque', activity: 'Produits', origin: 'Origine', founders: 'Créateurs', cattery: 'Élevage', specialty: 'Spécialité', distributor: 'Distributeur en France', delivery: 'Livraison', range: 'Gamme en France', price: 'Prix' },
    en: { brand: 'Brand', activity: 'Products', origin: 'Origin', founders: 'Founders', cattery: 'Cattery', specialty: 'Specialty', distributor: 'Distributor in France', delivery: 'Delivery', range: 'Range in France', price: 'Prices' },
    it: { brand: 'Marchio', activity: 'Prodotti', origin: 'Origine', founders: 'Fondatori', cattery: 'Allevamento', specialty: 'Specialità', distributor: 'Distributore in Francia', delivery: 'Consegna', range: 'Gamma in Francia', price: 'Prezzi' },
    es: { brand: 'Marca', activity: 'Productos', origin: 'Origen', founders: 'Fundadores', cattery: 'Criadero', specialty: 'Especialidad', distributor: 'Distribuidor en Francia', delivery: 'Envío', range: 'Gama en Francia', price: 'Precios' },
    de: { brand: 'Marke', activity: 'Produkte', origin: 'Herkunft', founders: 'Gründer', cattery: 'Zucht', specialty: 'Spezialgebiet', distributor: 'Vertrieb in Frankreich', delivery: 'Versand', range: 'Sortiment in Frankreich', price: 'Preise' },
  }
  const L = labels[site.locale] ?? labels.fr
  const s = site.settings
  const rows: [string, string | null | undefined][] = [
    [L.brand, id.brandName],
    [L.activity, id.activity],
    [L.origin, id.origin],
    [L.founders, id.foundersSummary],
    [L.cattery, id.cattery],
    [L.specialty, id.specialty],
    [L.distributor, `${s.companyName}, ${s.street}, ${s.postalCode} ${s.city} — ${id.distributorStatus ?? ''}`],
    [L.delivery, id.delivery],
    [L.range, id.rangeSummary],
    [L.price, id.priceRange],
  ]
  return (
    <Section cream>
      {block.heading && <h2>{block.heading}</h2>}
      {id.citableSentence && <p className="citable">{id.citableSentence}</p>}
      <TableWrap label={block.heading || 'PinkPawPal'}>
        <table className="table table-info">
          <tbody>
            {rows
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </TableWrap>
    </Section>
  )
}

function ContactCta({ block, site }: { block: BlockOf<'contactCta'>; site: Site }) {
  const s = site.settings
  const pbs = site.identity.distributorLogo as Media | null
  const base = (s.shopBaseUrl || 'https://www.petbeautystore.com').replace(/\/$/, '')
  const isPro = block.target === 'pro'
  const path = isPro ? s.proSignupPath : s.shopContactPath
  const href = path ? base + path : null
  const label = block.buttonLabel || (isPro ? t(site, 'buttons', 'createProAccount') : t(site, 'buttons', 'contactShop'))
  return (
    <Section id={isPro ? 'compte-pro' : 'contact'}>
      {block.heading && <h2>{block.heading}</h2>}
      {block.intro && <p className="lead">{block.intro}</p>}
      <div className="contact-layout">
        {block.showContactCard && (
          <address className="contact-card" style={{ fontStyle: 'normal' }}>
            {pbs?.url && <img src={logoSrc(pbs)} alt="" height={60} width={153} style={{ height: 60, width: 'auto', alignSelf: 'flex-start' }} />}
            <strong className="card-title">{s.companyName}</strong>
            <span>
              {s.street}
              <br />
              {s.postalCode} {s.city}, France
            </span>
            {s.phone && (
              <a href={`tel:${s.phoneE164 || s.phone}`} style={{ minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>
                {s.phone}
              </a>
            )}
            {s.email && (
              <a href={`mailto:${s.email}`} style={{ minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>
                {s.email}
              </a>
            )}
          </address>
        )}
        {href && (
          <div style={{ flex: '2 1 320px', display: 'flex', alignItems: 'flex-start' }}>
            <a className="btn btn-lg" href={href} data-cta={isPro ? 'pro-signup' : 'contact'}>
              {label} <Arrow />
            </a>
          </div>
        )}
      </div>
    </Section>
  )
}

async function ArticleList({ block, site }: { block: BlockOf<'articleList'>; site: Site }) {
  const categoryId = typeof block.category === 'object' ? block.category?.id : (block.category ?? undefined)
  const articles = (await getArticles(site.locale, categoryId)).slice(0, block.limit ?? 12)
  return (
    <Section>
      {block.heading && <h2>{block.heading}</h2>}
      <div className="grid">
        {articles.map((a) => (
          <ArticleCard key={a.id} site={site} article={a} />
        ))}
      </div>
    </Section>
  )
}

export function ArticleCard({ site, article }: { site: Site; article: Awaited<ReturnType<typeof getArticles>>[number] }) {
  const href = docPath('articles', site.locale, article)
  if (!href) return null
  return (
    <a href={href} className="prod article-card">
      <span className="prod-img">
        <Picture media={article.image as Media} sizes="(min-width: 1200px) 280px, (min-width: 600px) 45vw, 100vw" alt="" />
      </span>
      <span className="prod-body">
        <strong>{article.title}</strong>
        <span className="small muted">{t(site, 'buttons', 'readArticle')}</span>
      </span>
    </a>
  )
}

function TableBlock({ block }: { block: BlockOf<'table'> }) {
  return (
    <Section cream>
      {block.heading && <h2>{block.heading}</h2>}
      <DataTable label={block.heading} columns={block.columns ?? []} rows={block.rows ?? []} />
    </Section>
  )
}

/** Tableau qui défile horizontalement sur mobile, y compris au clavier. */
export function TableWrap({ label, children }: { label?: string | null; children: React.ReactNode }) {
  return (
    <div className="table-wrap" role="region" aria-label={label || undefined} tabIndex={0}>
      {children}
    </div>
  )
}

export function DataTable({
  label,
  columns,
  rows,
}: {
  label?: string | null
  columns: { id?: string | null; label: string }[]
  rows: { id?: string | null; cells: { id?: string | null; value: string }[] }[]
}) {
  return (
    <TableWrap label={label || columns.map((c) => c.label).join(', ')}>
      <table className="table">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.id ?? c.label} scope="col">
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id ?? i}>
              {r.cells.map((c, j) =>
                j === 0 ? (
                  <th key={c.id ?? j} scope="row">
                    {c.value}
                  </th>
                ) : (
                  <td key={c.id ?? j}>{c.value}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </TableWrap>
  )
}

/** Rend les blocs d’une page. Le premier hero porte le H1 (et le fil d’Ariane hors accueil). */
export function Blocks({ blocks, site, crumbs, afterHero }: { blocks: Block[]; site: Site; crumbs?: Crumb[]; afterHero?: React.ReactNode }) {
  const heroIndex = blocks.findIndex((b) => b.blockType === 'hero')
  return (
    <>
      {blocks.map((block, i) => {
        let node: React.ReactNode = null
        switch (block.blockType) {
          case 'hero':
            // Un seul hero (un seul H1) ; « afterHero » (En bref…) s’affiche juste dessous.
            if (i !== heroIndex) return null
            return (
              <div key={block.id ?? i}>
                <Hero block={block} site={site} crumbs={crumbs} />
                {afterHero}
              </div>
            )
          case 'problemGrid':
            node = <ProblemGrid block={block} site={site} />
            break
          case 'productGrid':
            node = <ProductGrid block={block} site={site} />
            break
          case 'steps':
            node = <Steps block={block} />
            break
          case 'features':
            node = <Features block={block} />
            break
          case 'duo':
            node = <Duo block={block} site={site} />
            break
          case 'faq':
            node = <FaqBlock block={block} site={site} />
            break
          case 'callout':
            node = <Callout block={block} site={site} />
            break
          case 'richText':
            node = <RichTextBlock block={block} />
            break
          case 'identity':
            node = <Identity block={block} site={site} />
            break
          case 'contactCta':
            node = <ContactCta block={block} site={site} />
            break
          case 'articleList':
            node = <ArticleList block={block} site={site} />
            break
          case 'table':
            node = <TableBlock block={block} />
            break
        }
        return <div key={block.id ?? i}>{node}</div>
      })}
    </>
  )
}
