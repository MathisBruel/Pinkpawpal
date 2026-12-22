import type { Article, ArticleCategory, Author, Faq, Media, Page, Problem, Product } from '@/payload-types'
import { getArticles, getAuthorArticles, getProblems, getProducts } from '@/lib/data'
import { buyUrl, docPath } from '@/lib/urls'
import { fill, formatDate, formatPrice, plainText, readingMinutes } from '@/lib/format'
import { ArticleCard, Blocks, DataTable, TableWrap } from './Blocks'
import { Picture } from './Picture'
import { ClientSearch, type SearchItem } from './ClientSearch'
import { ProductBuyBox } from './ProductBuyBox'
import { SolutionsSelector } from './SolutionsSelector'
import {
  Arrow,
  Breadcrumbs,
  EnBref,
  FaqList,
  NumberedSteps,
  ProblemTile,
  ProductCard,
  RichText,
  Section,
  UpdatedOn,
  productSub,
} from './parts'
import { t, type Site } from './context'

const countryNames: Record<string, string> = { fr: 'Thaïlande', en: 'Thailand', it: 'Thailandia', es: 'Tailandia', de: 'Thailand' }

const pick = <T,>(list: (T | number)[] | null | undefined) => (list ?? []).filter((x): x is T => typeof x === 'object' && x !== null)

// ── Pages composées de blocs ───────────────────────────────────────────────

export async function PageTemplate({ page, site }: { page: Page; site: Site }) {
  const isHome = page.pageType === 'home'
  const crumbs = isHome ? undefined : [{ label: page.title }]
  const blocks = page.layout ?? []
  const hasHero = blocks.some((b) => b.blockType === 'hero')
  const bref = (
    <div className="wrap" style={{ paddingTop: 32 }}>
      <EnBref site={site} text={page.enBref} />
    </div>
  )
  const extra = page.pageType === 'solutions' ? <SolutionsBlock site={site} /> : null

  return (
    <>
      {!hasHero && (
        <section className="hero">
          <div className="wrap hero-inner">
            <div className="hero-text">
              {crumbs && <Breadcrumbs site={site} items={crumbs} />}
              <h1 className="h1-sm">{page.title}</h1>
            </div>
          </div>
        </section>
      )}
      <Blocks
        blocks={blocks}
        site={site}
        crumbs={crumbs}
        afterHero={
          <>
            {bref}
            {extra}
          </>
        }
      />
      {!hasHero && (
        <>
          {bref}
          {extra}
        </>
      )}
    </>
  )
}

async function SolutionsBlock({ site }: { site: Site }) {
  const problems = await getProblems(site.locale)
  const items = problems
    .map((p) => ({ key: String(p.id), label: p.label, href: docPath('problems', site.locale, p) }))
    .filter((i): i is { key: string; label: string; href: string } => Boolean(i.href))
  return (
    <section className="wrap" style={{ paddingTop: 40, paddingBottom: 72 }}>
      <SolutionsSelector
        items={items}
        label={t(site, 'labels', 'myPetHas')}
        groupLabel={t(site, 'labels', 'chooseProblem')}
        panels={problems.map((p) => (
          <ProblemPanel key={p.id} site={site} problem={p} />
        ))}
      />
    </section>
  )
}

function ProblemPanel({ site, problem }: { site: Site; problem: Problem }) {
  const href = docPath('problems', site.locale, problem)
  return (
    <>
      <h2>{problem.label}</h2>
      <p className="muted" style={{ fontSize: 18 }}>
        {problem.symptoms}
      </p>
      <EnBref site={site} text={problem.enBref} label={t(site, 'labels', 'whatToDo')} />
      <div className="stack" style={{ gap: 12 }}>
        <h3>{t(site, 'labels', 'stepByStep')}</h3>
        <NumberedSteps items={problem.steps} />
      </div>
      <div className="stack" style={{ gap: 12 }}>
        <h3>{t(site, 'labels', 'recommendedProducts')}</h3>
        <div className="grid">
          {pick<Product>(problem.recommendedProducts).map((p) => (
            <ProductCard key={p.id} site={site} product={p} headingLevel={3} />
          ))}
        </div>
      </div>
      {href && (
        <a className="btn2" href={href}>
          {problem.title}
        </a>
      )}
      <p className="vet">{problem.vetWarning}</p>
    </>
  )
}

// ── Page problème ──────────────────────────────────────────────────────────

export async function ProblemTemplate({ problem, site, solutionsPage }: { problem: Problem; site: Site; solutionsPage?: Page | null }) {
  const products = pick<Product>(problem.recommendedProducts)
  const articles = pick<Article>(problem.relatedArticles)
  const others = (await getProblems(site.locale)).filter((p) => p.id !== problem.id)
  const solutionsHref = solutionsPage ? docPath('pages', site.locale, solutionsPage) : null
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-text">
            <Breadcrumbs
              site={site}
              items={[{ label: solutionsPage?.title ?? 'Solutions', href: solutionsHref ?? undefined }, { label: problem.label }]}
            />
            <h1 className="h1-sm">{problem.title}</h1>
            <p className="lead muted">{problem.symptoms}</p>
          </div>
        </div>
      </section>
      <Section>
        <EnBref site={site} text={problem.enBref} label={t(site, 'labels', 'whatToDo')} />
        <div className="stack" style={{ gap: 14 }}>
          <h2>{t(site, 'labels', 'stepByStep')}</h2>
          <NumberedSteps items={problem.steps} />
        </div>
        <div className="stack" style={{ gap: 14 }}>
          <h2>{t(site, 'labels', 'recommendedProducts')}</h2>
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p.id} site={site} product={p} />
            ))}
          </div>
        </div>
        <RichText data={problem.body} />
        <p className="vet">{problem.vetWarning}</p>
        <UpdatedOn site={site} date={problem.updatedAt} />
      </Section>
      {pick<Faq>(problem.faqs).length > 0 && (
        <Section cream>
          <h2>{t(site, 'labels', 'faq')}</h2>
          <FaqList faqs={problem.faqs} />
        </Section>
      )}
      {articles.length > 0 && (
        <Section>
          <h2>{t(site, 'labels', 'relatedArticles')}</h2>
          <div className="grid">
            {articles.map((a) => (
              <ArticleCard key={a.id} site={site} article={a} />
            ))}
          </div>
        </Section>
      )}
      <Section cream>
        <h2>{solutionsPage?.title ?? t(site, 'buttons', 'findSolution')}</h2>
        <div className="grid-tiles">
          {others.map((p) => (
            <ProblemTile key={p.id} site={site} problem={p} />
          ))}
        </div>
      </Section>
    </>
  )
}

// ── Fiche produit ──────────────────────────────────────────────────────────

export function ProductTemplate({ product, site, productsPage }: { product: Product; site: Site; productsPage?: Page | null }) {
  const gallery = pick<Media>(product.gallery)
  const related = pick<Product>(product.relatedProducts)
  const problems = pick<Problem>(product.problems)
  const buy = buyUrl(product.buyPath, site.locale, site.settings)
  const productsHref = productsPage ? docPath('pages', site.locale, productsPage) : null
  const animals = product.animals ?? []
  const forWhom =
    animals.includes('cat') && animals.includes('dog')
      ? t(site, 'labels', 'catsAndDogs')
      : animals.includes('cat')
        ? t(site, 'labels', 'cats')
        : t(site, 'labels', 'dogs')
  const threshold = site.settings.freeShippingThreshold
  const sizes = (product.sizes ?? []).map((s) => ({
    id: s.id ?? s.label ?? '',
    label: s.label ?? '',
    price: formatPrice(s.price, site.locale),
    available: s.available !== false,
  }))

  return (
    <>
      <section className="wrap" style={{ paddingTop: 28, paddingBottom: 56 }}>
        <div className="stack" style={{ gap: 24 }}>
          <Breadcrumbs
            site={site}
            items={[{ label: productsPage?.title ?? 'Produits', href: productsHref ?? undefined }, { label: product.name }]}
          />
          <div className="product-top">
            <ProductGallery images={gallery} />
            <div className="stack" style={{ gap: 22 }}>
              <div>
                <h1 className="h1-sm" style={{ fontSize: 'clamp(30px, 4vw, 40px)' }}>
                  {product.name}
                </h1>
                <p className="muted" style={{ marginTop: 8, fontSize: 18 }}>
                  {productSub(product, site)}
                </p>
              </div>
              <EnBref site={site} text={product.enBref} />
              {(product.benefits?.length ?? 0) > 0 && (
                <ul className="checks">
                  {product.benefits!.map((b) => (
                    <li key={b.id}>
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                      <span>{b.text}</span>
                    </li>
                  ))}
                </ul>
              )}
              <ProductBuyBox
                sizes={sizes}
                fromLabel={t(site, 'buttons', 'from')}
                fromPrice={formatPrice(product.fromPrice, site.locale)}
                chooseSize={t(site, 'buttons', 'chooseSize')}
                buyLabel={t(site, 'buttons', 'buyOnShop')}
                buyHref={buy}
                pbsId={product.pbsId}
                productName={product.name ?? ''}
                inStock={product.inStock !== false}
              />
              {threshold ? (
                <p className="small muted">
                  {fill(t(site, 'labels', 'shipping'), { amount: formatPrice(threshold, site.locale).replace(/,00/, '') })}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {(product.usageSteps?.length ?? 0) > 0 && (
        <Section cream>
          <h2>{t(site, 'labels', 'howToUse')}</h2>
          <NumberedSteps items={product.usageSteps} />
        </Section>
      )}

      {product.description && (
        <Section>
          <RichText data={product.description} />
        </Section>
      )}

      <Section cream={!product.description}>
        <h2>{t(site, 'labels', 'composition')}</h2>
        <TableWrap label={t(site, 'labels', 'composition')}>
          <table className="table table-info">
            <tbody>
              {product.actives && (
                <tr>
                  <th scope="row">{t(site, 'labels', 'keyIngredients')}</th>
                  <td>{product.actives}</td>
                </tr>
              )}
              {product.freeFrom && (
                <tr>
                  <th scope="row">{t(site, 'labels', 'freeFrom')}</th>
                  <td>{product.freeFrom}</td>
                </tr>
              )}
              <tr>
                <th scope="row">{t(site, 'labels', 'forAnimals')}</th>
                <td>{forWhom}</td>
              </tr>
              {(product.sizes?.length ?? 0) > 0 && (
                <tr>
                  <th scope="row">{t(site, 'labels', 'sizes')}</th>
                  <td>{sizes.map((s) => `${s.label} : ${s.price}`).join(' · ')}</td>
                </tr>
              )}
              <tr>
                <th scope="row">{t(site, 'labels', 'brand')}</th>
                <td>
                  {site.identity.brandName} ({countryNames[site.locale]})
                </td>
              </tr>
              <tr>
                <th scope="row">{t(site, 'labels', 'shopReference')}</th>
                <td>{product.pbsId}</td>
              </tr>
            </tbody>
          </table>
        </TableWrap>
        {problems.length > 0 && (
          <div className="actions">
            {problems.map((p) => {
              const href = docPath('problems', site.locale, p)
              return href ? (
                <a key={p.id} className="btn2" href={href}>
                  {p.title}
                </a>
              ) : null
            })}
          </div>
        )}
      </Section>

      {pick<Faq>(product.faqs).length > 0 && (
        <Section cream={Boolean(product.description)}>
          <h2>{t(site, 'labels', 'productQuestions')}</h2>
          <div style={{ maxWidth: 860 }}>
            <FaqList faqs={product.faqs} />
          </div>
        </Section>
      )}

      {related.length > 0 && (
        <Section>
          <h2>{t(site, 'labels', 'oftenUsedWith')}</h2>
          <div className="grid">
            {related.map((p) => (
              <ProductCard key={p.id} site={site} product={p} />
            ))}
          </div>
        </Section>
      )}
    </>
  )
}

function ProductGallery({ images }: { images: Media[] }) {
  if (!images.length) return <div />
  return (
    <div className="gallery">
      <div className="gallery-main">
        <Picture media={images[0]} sizes="(min-width: 1000px) 560px, 100vw" priority />
      </div>
      {images.length > 1 && (
        <ul className="thumbs">
          {images.slice(1).map((img) => (
            <li key={img.id}>
              <Picture media={img} sizes="160px" />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

// ── Article ────────────────────────────────────────────────────────────────

export function ArticleTemplate({ article, site, articlesPage }: { article: Article; site: Site; articlesPage?: Page | null }) {
  const author = typeof article.author === 'object' ? (article.author as Author) : null
  const authorHref = author ? docPath('authors', site.locale, author) : null
  const articlesHref = articlesPage ? docPath('pages', site.locale, articlesPage) : null
  // Blocs produits exclus : seuls les textes de l’article comptent.
  const minutes = readingMinutes(
    [article.enBref, plainText(article.keyPoints), plainText((article.body ?? []).filter((b) => b.blockType !== 'productCallout'))].join(' '),
  )
  const problems = pick<Problem>(article.problems)
  const category = typeof article.category === 'object' ? (article.category as ArticleCategory) : null
  const categoryHref = category ? docPath('article-categories', site.locale, category) : null

  return (
    <article>
      <div className="wrap" style={{ paddingTop: 28, paddingBottom: 72 }}>
        <div className="article stack">
          <Breadcrumbs
            site={site}
            items={[
              { label: articlesPage?.title ?? 'Conseils', href: articlesHref ?? undefined },
              ...(category ? [{ label: category.name, href: categoryHref ?? undefined }] : []),
              { label: article.title },
            ]}
          />
          <h1 className="h1-sm">{article.title}</h1>
          <p className="byline">
            {t(site, 'labels', 'by')} {authorHref ? <a href={authorHref} rel="author">{author?.name}</a> : author?.name}
            {article.dateModified && (
              <>
                {' · '}
                {t(site, 'labels', 'updatedOn')}{' '}
                <time dateTime={article.dateModified.slice(0, 10)}>{formatDate(article.dateModified, site.locale)}</time>
              </>
            )}
            {' · '}
            {fill(t(site, 'labels', 'readingTime'), { n: minutes })}
          </p>
          <EnBref site={site} text={article.enBref} />
          {(article.keyPoints?.length ?? 0) > 0 && (
            <section aria-labelledby="key-points">
              <h2 id="key-points" style={{ fontSize: 22 }}>
                {t(site, 'labels', 'keyPoints')}
              </h2>
              <ul className="checks" style={{ marginTop: 12 }}>
                {article.keyPoints!.map((k) => (
                  <li key={k.id}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M5 12l5 5L20 7" />
                    </svg>
                    <span>{k.text}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="article-body">
            {(article.body ?? []).map((b, i) => (
              <ArticleBlock key={b.id ?? i} block={b} site={site} />
            ))}
          </div>
          {pick<Faq>(article.faqs).length > 0 && (
            <section aria-labelledby="faq">
              <h2 id="faq">{t(site, 'labels', 'faq')}</h2>
              <FaqList faqs={article.faqs} />
            </section>
          )}
          {problems.length > 0 && (
            <section className="stack" style={{ gap: 14 }} aria-labelledby="related">
              <h2 id="related" style={{ fontSize: 24 }}>
                {t(site, 'labels', 'relatedArticles')}
              </h2>
              <div className="grid-tiles">
                {problems.map((p) => (
                  <ProblemTile key={p.id} site={site} problem={p} />
                ))}
              </div>
            </section>
          )}
          {(article.sources?.length ?? 0) > 0 && (
            <section className="sources" aria-labelledby="sources">
              <h2 id="sources" style={{ fontSize: 18, color: 'var(--text)' }}>
                {t(site, 'labels', 'sources')}
              </h2>
              <ol>
                {article.sources!.map((s) => (
                  <li key={s.id}>
                    {s.url ? <a href={s.url}>{s.title}</a> : s.title}
                    {s.publisher ? `, ${s.publisher}` : ''}
                    {s.year ? ` (${s.year})` : ''}
                  </li>
                ))}
              </ol>
            </section>
          )}
          {author && (
            <aside className="bg-cream" style={{ padding: 24 }} aria-label={t(site, 'labels', 'by')}>
              <strong className="card-title">{authorHref ? <a href={authorHref}>{author.name}</a> : author.name}</strong>
              <p className="small muted">{author.role}</p>
              <p className="small" style={{ marginTop: 8 }}>
                {author.bio}
              </p>
            </aside>
          )}
        </div>
      </div>
    </article>
  )
}

function ArticleBlock({ block, site }: { block: NonNullable<Article['body']>[number]; site: Site }) {
  switch (block.blockType) {
    case 'text':
      return (
        <section className="stack" style={{ gap: 14 }}>
          {block.heading && <h2>{block.heading}</h2>}
          {block.citable && <p className="citable">{block.citable}</p>}
          <RichText data={block.content} />
        </section>
      )
    case 'steps':
      return (
        <section className="stack" style={{ gap: 14 }}>
          {block.heading && <h2>{block.heading}</h2>}
          <ol className="steps-boxes">
            {(block.items ?? []).map((s, i) => (
              <li key={s.id ?? i}>
                <span className="step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  {s.title && <strong>{s.title} : </strong>}
                  {s.text}
                </span>
              </li>
            ))}
          </ol>
        </section>
      )
    case 'productCallout': {
      const products = pick<Product>(block.products)
      return (
        <section className="stack" style={{ gap: 14 }}>
          {block.heading && <h3>{block.heading}</h3>}
          {block.note && <p>{block.note}</p>}
          {products.map((p) => {
            const href = docPath('products', site.locale, p)
            const buy = buyUrl(p.buyPath, site.locale, site.settings)
            return (
              <div key={p.id} className="callout-prod">
                <Picture media={p.gallery?.[0] as Media} sizes="96px" />
                <div>
                  <strong className="card-title">{href ? <a href={href}>{p.name}</a> : p.name}</strong>
                  <div className="small muted">
                    {productSub(p, site)} · {t(site, 'buttons', 'from')} {formatPrice(p.fromPrice, site.locale)}
                  </div>
                </div>
                {buy && (
                  <a className="btn" href={buy} data-buy={p.pbsId} data-product={p.name} aria-label={`${t(site, 'buttons', 'buy')} : ${p.name}`}>
                    {t(site, 'buttons', 'buy')} <Arrow />
                  </a>
                )}
              </div>
            )
          })}
        </section>
      )
    }
    case 'quote':
      return (
        <figure style={{ margin: 0 }}>
          <blockquote>{block.text}</blockquote>
          {block.author && (
            <figcaption className="small muted" style={{ marginTop: 8 }}>
              {block.author}
              {block.role ? `, ${block.role}` : ''}
            </figcaption>
          )}
        </figure>
      )
    case 'image':
      return (
        <figure style={{ margin: 0 }}>
          <Picture media={block.image as Media} sizes="(min-width: 900px) 820px, 100vw" />
          {block.caption && (
            <figcaption className="small muted" style={{ marginTop: 8 }}>
              {block.caption}
            </figcaption>
          )}
        </figure>
      )
    case 'mistakes':
      return (
        <section className="stack mistakes" style={{ gap: 12 }}>
          {block.heading && <h2>{block.heading}</h2>}
          <ul style={{ margin: 0, paddingLeft: 22, display: 'flex', flexDirection: 'column', gap: 6 }}>
            {(block.items ?? []).map((m) => (
              <li key={m.id}>{m.text}</li>
            ))}
          </ul>
        </section>
      )
    case 'table':
      return (
        <section className="stack" style={{ gap: 14 }}>
          {block.heading && <h2>{block.heading}</h2>}
          <DataTable columns={block.columns ?? []} rows={block.rows ?? []} />
        </section>
      )
  }
}

// ── Catégorie, auteur, recherche ───────────────────────────────────────────

export async function CategoryTemplate({ category, site, articlesPage }: { category: ArticleCategory; site: Site; articlesPage?: Page | null }) {
  const articles = await getArticles(site.locale, category.id)
  const articlesHref = articlesPage ? docPath('pages', site.locale, articlesPage) : null
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-text">
            <Breadcrumbs site={site} items={[{ label: articlesPage?.title ?? 'Conseils', href: articlesHref ?? undefined }, { label: category.name }]} />
            <h1 className="h1-sm">{category.name}</h1>
            {category.description && <p className="lead">{category.description}</p>}
          </div>
        </div>
      </section>
      <Section>
        <div className="grid">
          {articles.map((a) => (
            <ArticleCard key={a.id} site={site} article={a} />
          ))}
        </div>
      </Section>
    </>
  )
}

export async function AuthorTemplate({ author, site }: { author: Author; site: Site }) {
  const articles = await getAuthorArticles(site.locale, author.id)
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-text">
            <Breadcrumbs site={site} items={[{ label: author.name }]} />
            <h1 className="h1-sm">{author.name}</h1>
            <p className="lead">{author.role}</p>
            <p>{author.bio}</p>
            {(author.links?.length ?? 0) > 0 && (
              <ul className="actions" style={{ listStyle: 'none', padding: 0 }}>
                {author.links!.map((l) => (
                  <li key={l.id}>
                    <a className="btn2" href={l.url} rel="me">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
      {articles.length > 0 && (
        <Section>
          <h2>{t(site, 'labels', 'allArticles')}</h2>
          <div className="grid">
            {articles.map((a) => (
              <ArticleCard key={a.id} site={site} article={a} />
            ))}
          </div>
        </Section>
      )}
    </>
  )
}

const kindLabels: Record<string, [string, string, string]> = {
  fr: ['Produit', 'Problème', 'Conseil'],
  en: ['Product', 'Problem', 'Advice'],
  it: ['Prodotto', 'Problema', 'Consiglio'],
  es: ['Producto', 'Problema', 'Consejo'],
  de: ['Produkt', 'Problem', 'Ratgeber'],
}

export async function SearchResults({ site, title }: { site: Site; title: string }) {
  const [products, problems, articles] = await Promise.all([getProducts(site.locale), getProblems(site.locale), getArticles(site.locale)])
  const [kProduct, kProblem, kArticle] = kindLabels[site.locale]
  const items: SearchItem[] = [
    ...problems.map((x) => ({ href: docPath('problems', site.locale, x), title: x.label, kind: kProblem, text: `${x.title} ${x.symptoms}` })),
    ...products.map((x) => ({
      href: docPath('products', site.locale, x),
      title: x.name,
      kind: kProduct,
      text: `${x.rangeName} ${x.number ? `N°${x.number} n${x.number}` : ''} ${x.cardText ?? ''}`,
    })),
    ...articles.map((x) => ({ href: docPath('articles', site.locale, x), title: x.title, kind: kArticle, text: x.enBref ?? '' })),
  ].filter((i): i is SearchItem => Boolean(i.href && i.title))
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-text">
            <Breadcrumbs site={site} items={[{ label: title }]} />
            <h1 className="h1-sm">{title}</h1>
          </div>
        </div>
      </section>
      <Section>
        <ClientSearch items={items} label={title} placeholder={t(site, 'errors', 'searchPlaceholder')} empty="0" />
      </Section>
    </>
  )
}

export function SearchForm({ site, q }: { site: Site; q?: string }) {
  const seg: Record<string, string> = { fr: 'recherche', en: 'search', it: 'ricerca', es: 'buscar', de: 'suche' }
  return (
    <form className="search-form" role="search" action={`/${site.locale}/${seg[site.locale]}/`} method="get">
      <label className="sr-only" htmlFor="q">
        {t(site, 'errors', 'search')}
      </label>
      <input className="in" id="q" name="q" type="search" defaultValue={q} placeholder={t(site, 'errors', 'searchPlaceholder')} />
      <button className="btn" type="submit">
        {t(site, 'errors', 'search')}
      </button>
    </form>
  )
}

export async function NotFoundContent({ site }: { site: Site }) {
  const [problems, products] = await Promise.all([getProblems(site.locale), getProducts(site.locale)])
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-text">
            <h1 className="h1-sm">{t(site, 'errors', 'notFoundTitle')}</h1>
            <p className="lead">{t(site, 'errors', 'notFoundText')}</p>
            <SearchForm site={site} />
          </div>
        </div>
      </section>
      <Section>
        <h2>{t(site, 'buttons', 'findSolution')}</h2>
        <div className="grid-tiles">
          {problems.map((p) => (
            <ProblemTile key={p.id} site={site} problem={p} />
          ))}
        </div>
      </Section>
      <Section cream>
        <h2>{t(site, 'buttons', 'seeAllProducts')}</h2>
        <div className="grid">
          {products.slice(0, 4).map((p) => (
            <ProductCard key={p.id} site={site} product={p} />
          ))}
        </div>
      </Section>
    </>
  )
}
