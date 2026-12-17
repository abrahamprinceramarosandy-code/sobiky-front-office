import { Fragment } from 'react'
import { Link } from 'react-router'

/** Fil d'Ariane des pages Blog, Article et Fiche produit. Le dernier élément n'a pas de lien. */
export default function Breadcrumb({ items, className = '' }) {
  return (
    <nav
      aria-label="Fil d'Ariane"
      className={`flex flex-wrap items-start gap-x-3 gap-y-4 typo-small whitespace-nowrap text-marron-600 *:text-trim ${className}`}
    >
      {items.map((item, index) => (
        <Fragment key={item.label}>
          {index > 0 && <span aria-hidden="true">/</span>}
          {item.to ? (
            <Link to={item.to} className="transition-colors duration-300 hover:text-terracota-500">
              {item.label}
            </Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </Fragment>
      ))}
    </nav>
  )
}
