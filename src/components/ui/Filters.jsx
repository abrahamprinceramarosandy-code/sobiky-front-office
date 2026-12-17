import { useId } from 'react'
import { LayoutGroup } from 'motion/react'
import * as m from 'motion/react-m'
import { ressortVif } from '../../mouvement'
import circleX from '../../assets/icons/circle-x.svg'
import searchIcon from '../../assets/icons/search.svg'
import chevronLeft from '../../assets/icons/chevron-left.svg'
import chevronRight from '../../assets/icons/chevron-right.svg'

/**
 * Rangée de pastilles de filtre (composant Figma « Chip/Pills »). Le fond vert glisse vers la pastille choisie.
 * options : [{ value, label }]
 */
export function Pastilles({ label, options, value, onChange }) {
  return (
    <LayoutGroup id={useId()}>
      <div role="group" aria-label={label} className="flex flex-wrap items-center gap-3 xl:gap-6">
        {options.map((option) => {
          const choisie = option.value === value
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={choisie}
              onClick={() => onChange(option.value)}
              className={`relative flex shrink-0 cursor-pointer items-center justify-center rounded-full border px-4 py-2 typo-small whitespace-nowrap transition-colors duration-300 ease-out ${
                choisie
                  ? 'border-transparent text-ivoire-50'
                  : 'border-gris-300 bg-ivoire-50 text-marron-600 hover:border-vert-500 hover:bg-vert-100 hover:text-vert-800'
              }`}
            >
              {choisie && (
                <m.span
                  layoutId="pastille"
                  transition={ressortVif}
                  style={{ borderRadius: 999 }}
                  className="absolute -inset-px bg-vert-500"
                />
              )}
              <span className="relative text-trim">{option.label}</span>
            </button>
          )
        })}
      </div>
    </LayoutGroup>
  )
}

/** Champ de recherche (composant Figma « Input Field / Search »), filtré pendant la frappe. */
export function SearchField({ value, onChange, placeholder, className = 'w-full sm:w-[405px]' }) {
  return (
    <div
      className={`flex h-10 min-w-0 items-center justify-between rounded-lg border bg-ivoire-50 px-4 py-3 transition-[border-color,box-shadow] duration-300 focus-within:border-vert-500 focus-within:ring-[0.5px] focus-within:ring-vert-500 ${value ? 'border-marron-400' : 'border-gris-300'} ${className}`}
    >
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="min-w-0 flex-1 bg-transparent typo-body text-marron-700 outline-none placeholder:text-gris-500"
      />
      {value ? (
        <button
          type="button"
          aria-label="Effacer la recherche"
          onClick={() => onChange('')}
          className="size-6 shrink-0 cursor-pointer"
        >
          <img src={circleX} alt="" className="block size-full" />
        </button>
      ) : (
        <img src={searchIcon} alt="" className="size-6 shrink-0" />
      )}
    </div>
  )
}

const chevronButton =
  'size-8 shrink-0 cursor-pointer rounded-full transition duration-300 hover:bg-terracota-100 disabled:pointer-events-none disabled:opacity-40'

/** Pagination (composant Figma « NavPage »). */
export function Pagination({ pages, current, onChange }) {
  return (
    <nav aria-label="Pagination" className="flex items-center gap-5">
      <button
        type="button"
        aria-label="Page précédente"
        disabled={current === 1}
        onClick={() => onChange(current - 1)}
        className={chevronButton}
      >
        <img src={chevronLeft} alt="" className="block size-full" />
      </button>
      <div className="flex items-center gap-3 whitespace-nowrap">
        {Array.from({ length: pages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            type="button"
            aria-label={`Page ${page}`}
            aria-current={page === current ? 'page' : undefined}
            onClick={() => onChange(page)}
            className={`relative flex cursor-pointer transition-colors duration-300 after:absolute after:-inset-x-1.5 after:-inset-y-3 ${
              page === current
                ? 'font-sans text-lg leading-6 font-bold text-vert-500'
                : 'typo-nav text-vert-300 hover:text-vert-600'
            }`}
          >
            <span className="text-trim">{page}</span>
          </button>
        ))}
      </div>
      <button
        type="button"
        aria-label="Page suivante"
        disabled={current === pages}
        onClick={() => onChange(current + 1)}
        className={chevronButton}
      >
        <img src={chevronRight} alt="" className="block size-full" />
      </button>
    </nav>
  )
}
