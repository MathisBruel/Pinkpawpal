'use client'

import { useSearchParams } from 'next/navigation'
import { Suspense, useMemo, useState } from 'react'

export type SearchItem = { href: string; title: string; kind: string; text: string }

const norm = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

/**
 * Recherche interne (page « recherche ») : filtrage dans le navigateur sur un petit index
 * (produits, problèmes, articles) livré avec la page, qui reste ainsi statique.
 * Sans JavaScript, la liste complète reste affichée.
 */
type Props = { items: SearchItem[]; label: string; placeholder: string; empty: string }

export function ClientSearch(props: Props) {
  // Pendant le rendu statique, la requête n’est pas connue : on affiche toute la liste.
  return (
    <Suspense fallback={<SearchUI {...props} initial="" />}>
      <SearchFromUrl {...props} />
    </Suspense>
  )
}

function SearchFromUrl(props: Props) {
  const initial = useSearchParams().get('q') ?? ''
  return <SearchUI key={initial} {...props} initial={initial} />
}

function SearchUI({ items, label, placeholder, empty, initial }: Props & { initial: string }) {
  const [q, setQ] = useState(initial)
  const results = useMemo(() => {
    const terms = norm(q).split(/\s+/).filter(Boolean)
    if (!terms.length) return items
    return items.filter((i) => {
      const hay = norm(`${i.title} ${i.text}`)
      return terms.every((t) => hay.includes(t))
    })
  }, [q, items])

  return (
    <div className="stack">
      <form
        className="search-form"
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          const url = new URL(window.location.href)
          url.searchParams.set('q', q)
          window.history.replaceState(null, '', url)
        }}
      >
        <label className="sr-only" htmlFor="q">
          {label}
        </label>
        <input className="in" id="q" name="q" type="search" value={q} placeholder={placeholder} onChange={(e) => setQ(e.target.value)} />
        <button className="btn" type="submit">
          {label}
        </button>
      </form>
      <p className="small muted" aria-live="polite">
        {results.length ? `${results.length}` : empty}
      </p>
      <ul className="grid-tiles" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {results.map((r) => (
          <li key={r.href}>
            <a className="tile" href={r.href} style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <span className="small muted" style={{ fontWeight: 500 }}>
                {r.kind}
              </span>
              <span>{r.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
