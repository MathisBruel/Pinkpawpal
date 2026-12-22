'use client'

import { useState } from 'react'

type Size = { id: string; label: string; price: string; available: boolean }

/**
 * Choix de la taille + bouton d’achat. Le prix « dès » est rendu côté serveur ; choisir une
 * taille affiche son prix. L’achat se fait sur Pet Beauty Store (taille choisie là-bas).
 */
export function ProductBuyBox(props: {
  sizes: Size[]
  fromLabel: string
  fromPrice: string
  chooseSize: string
  buyLabel: string
  buyHref: string | null
  pbsId: number
  productName: string
  inStock: boolean
}) {
  const [selected, setSelected] = useState<string | null>(null)
  const current = props.sizes.find((s) => s.id === selected)
  const showSizes = props.sizes.length > 1

  return (
    <div className="stack" style={{ gap: 22 }}>
      {showSizes && (
        <div className="stack" style={{ gap: 10 }}>
          <span id="size-label" style={{ fontWeight: 600, color: 'var(--navy)' }}>
            {props.chooseSize}
          </span>
          <div className="sizes" role="group" aria-labelledby="size-label">
            {props.sizes.map((s) => (
              <button
                key={s.id}
                type="button"
                className="size"
                aria-pressed={s.id === selected}
                disabled={!s.available}
                onClick={() => setSelected(s.id)}
              >
                {s.label}
                <small>{s.price}</small>
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="price-row">
        <span className="price-big" aria-live="polite">
          {current ? current.price : `${props.fromLabel} ${props.fromPrice}`}
        </span>
        {props.buyHref && (
          <a className="btn btn-lg" href={props.buyHref} data-buy={props.pbsId} data-product={props.productName} data-size={current?.label}>
            {props.buyLabel}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        )}
      </div>
    </div>
  )
}
