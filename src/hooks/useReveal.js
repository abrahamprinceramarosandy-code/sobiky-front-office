import { useEffect } from 'react'
import { animate, stagger } from 'motion/react'
import { ressortAmple } from '../mouvement'

const CIBLES = '[data-reveal]:not([data-visible]), [data-reveal-group]:not([data-visible])'

function reveler(cible) {
  // data-visible lève le masquage posé par index.css.
  cible.setAttribute('data-visible', '')
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const elements = cible.hasAttribute('data-reveal-group') ? [...cible.children] : [cible]
  if (elements.length === 0) return
  animate(elements, { opacity: [0, 1], y: [16, 0] }, { ...ressortAmple, delay: stagger(0.06) })
}

/**
 * Révèle au défilement tous les éléments [data-reveal] et, l'un après l'autre, les enfants des [data-reveal-group],
 * y compris ceux ajoutés plus tard (changement de page). Appelé une fois dans Layout.
 */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const visibilite = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting, boundingClientRect } of entries) {
          // Un élément déjà dépassé (retour en arrière au milieu de la page) est révélé aussi.
          if (!isIntersecting && boundingClientRect.top >= 0) continue
          visibilite.unobserve(target)
          reveler(target)
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )

    const observer = (racine) => {
      if (racine.matches(CIBLES)) visibilite.observe(racine)
      racine.querySelectorAll(CIBLES).forEach((element) => visibilite.observe(element))
    }

    observer(document.body)
    const ajouts = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        for (const noeud of mutation.addedNodes) if (noeud.nodeType === Node.ELEMENT_NODE) observer(noeud)
      }
    })
    ajouts.observe(document.body, { childList: true, subtree: true })

    return () => {
      visibilite.disconnect()
      ajouts.disconnect()
    }
  }, [])
}
