import { useRef, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router'

/**
 * État d'une liste (filtre, recherche, page) conservé dans l'URL : le bouton « retour » et les liens
 * partagés retrouvent la même vue. `cle` est le nom du filtre (ex. « matiere » → ?matiere=aravola).
 */
export function useFiltres(cle) {
  const [params, setParams] = useSearchParams()
  const { key, state } = useLocation()
  const hautDeListe = useRef(null)

  // Le champ garde sa propre valeur : l'URL est mise à jour juste après et ne doit pas retarder la frappe.
  // Toute navigation qui ne vient pas de la frappe (retour, filtre, lien) impose la valeur de l'URL.
  const q = params.get('q') ?? ''
  const [saisie, setSaisie] = useState({ key, valeur: q })
  if (saisie.key !== key && !state?.frappe) setSaisie({ key, valeur: q })

  // Sens du dernier changement de page, pour faire glisser la liste du bon côté.
  const page = Math.max(1, Number.parseInt(params.get('page'), 10) || 1)
  const [precedente, setPrecedente] = useState({ page, sens: 1 })
  if (precedente.page !== page) setPrecedente({ page, sens: page > precedente.page ? 1 : -1 })

  const changer = (nom, valeur, options) =>
    setParams((actuels) => {
      const suivants = new URLSearchParams(actuels)
      if (valeur) suivants.set(nom, valeur)
      else suivants.delete(nom)
      if (nom !== 'page') suivants.delete('page')
      return suivants
    }, options)

  return {
    hautDeListe,
    filtre: params.get(cle) ?? '',
    recherche: saisie.valeur,
    page,
    sens: precedente.sens,
    filtrer: (valeur) => changer(cle, valeur),
    // Une entrée d'historique par lettre tapée serait pénible : la recherche remplace l'entrée en cours.
    rechercher: (valeur) => {
      setSaisie({ key, valeur })
      changer('q', valeur, { replace: true, state: { frappe: true } })
    },
    allerPage: (suivante) => {
      changer('page', suivante > 1 ? String(suivante) : '')
      hautDeListe.current?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
    },
    effacer: () => setParams({}),
  }
}
