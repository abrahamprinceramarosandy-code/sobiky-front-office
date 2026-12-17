import { useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { ressort, sortie } from '../../mouvement'

/**
 * Grille de cartes filtrable. Au filtrage, les cartes retirées s'effacent et les autres glissent à leur nouvelle place.
 * Au changement de page, la nouvelle grille arrive du côté où l’on avance.
 * - vue : identifie la page affichée ; sa valeur change avec la pagination, pas avec les filtres.
 * - sens : 1 vers la page suivante, -1 vers la précédente.
 * - vide : contenu affiché quand il n'y a aucun élément.
 */
export default function GrilleAnimee({ items, getKey, renderItem, vue, sens, className, vide = null }) {
  const estVide = items.length === 0
  const [affichee] = useState(estVide ? 'vide' : vue)
  const [aChange, setAChange] = useState(false)
  const cle = estVide ? 'vide' : vue
  if (!aChange && cle !== affichee) setAChange(true)
  return (
    <m.div
      key={cle}
      initial={!aChange ? false : { opacity: 0, x: estVide ? 0 : 40 * sens }}
      animate={{ opacity: 1, x: 0 }}
      transition={ressort}
      className={estVide ? undefined : `relative ${className}`}
    >
      {estVide ? (
        vide
      ) : (
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item) => (
            <m.div
              key={getKey(item)}
              layout="position"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94, transition: sortie }}
              transition={ressort}
              className="flex min-w-0 flex-col"
            >
              {renderItem(item)}
            </m.div>
          ))}
        </AnimatePresence>
      )}
    </m.div>
  )
}
