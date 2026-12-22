'use client'

import { useState } from 'react'

type Item = { key: string; label: string; href: string }

/**
 * Sélecteur « Mon animal a… ». Chaque choix est un vrai lien vers la page problème (indexable,
 * utilisable sans JavaScript) ; avec JavaScript, le panneau correspondant s’affiche sur place.
 * Tous les panneaux sont présents dans le HTML initial.
 */
export function SolutionsSelector({ items, panels, label, groupLabel }: { items: Item[]; panels: React.ReactNode[]; label: string; groupLabel: string }) {
  const [current, setCurrent] = useState(items[0]?.key)
  return (
    <div className="selector">
      <nav aria-label={groupLabel} style={{ flex: '1 1 300px' }}>
        <p style={{ fontWeight: 600, color: 'var(--navy)', marginBottom: 10 }}>{label}</p>
        <ul className="selector-list">
          {items.map((item) => (
            <li key={item.key}>
              <a
                href={item.href}
                aria-current={item.key === current ? 'true' : undefined}
                aria-controls={`panel-${item.key}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey) return
                  e.preventDefault()
                  setCurrent(item.key)
                  document.getElementById(`panel-${item.key}`)?.focus({ preventScroll: window.innerWidth >= 900 })
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {items.map((item, i) => (
        <div
          key={item.key}
          id={`panel-${item.key}`}
          className="selector-panel"
          hidden={item.key !== current}
          tabIndex={-1}
          aria-live="polite"
        >
          {panels[i]}
        </div>
      ))}
    </div>
  )
}
