import { useLayoutEffect, useState } from 'react'

const positions = new Map()

/**
 * Nouvelle page : on arrive en haut. Bouton « retour » du navigateur : on retrouve sa position.
 * Placé à la fin de chaque page, il agit une fois le contenu en place. `cle` identifie l'entrée d'historique ;
 * elle change aussi avec les filtres, sans que la page soit remontée : la position est alors conservée.
 */
export default function PositionDefilement({ cle, retour }) {
  const [arrivee] = useState({ cle, retour })

  useLayoutEffect(() => {
    window.history.scrollRestoration = 'manual'
    window.scrollTo({ top: arrivee.retour ? (positions.get(arrivee.cle) ?? 0) : 0, behavior: 'instant' })
  }, [arrivee])

  useLayoutEffect(() => {
    const enregistrer = () => positions.set(cle, window.scrollY)
    enregistrer()
    window.addEventListener('scroll', enregistrer, { passive: true })
    return () => window.removeEventListener('scroll', enregistrer)
  }, [cle])

  return null
}
