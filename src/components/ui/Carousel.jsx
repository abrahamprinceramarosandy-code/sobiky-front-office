import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { ressortAmple, ressortVif } from '../../mouvement'
import chevronLeft from '../../assets/icons/chevron-left.svg'
import chevronRight from '../../assets/icons/chevron-right.svg'

const fleche =
  'flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-ivoire-300 bg-ivoire-50 transition duration-300 ease-out hover:border-vert-500 hover:bg-vert-100 active:scale-95 disabled:pointer-events-none disabled:opacity-40'

const borner = (valeur, min, max) => Math.min(max, Math.max(min, valeur))

/**
 * Carrousel horizontal : flèches, balayage tactile, glisser à la souris et touches ← →.
 * S'il n'y a rien à faire défiler, les commandes disparaissent et il reste une simple rangée.
 * Le défilement est natif ; un ressort Motion l'anime pour les flèches et le lâcher de souris, en gardant l'élan du geste.
 *
 * - colonnes : nombre de cartes visibles par palier, via la variable --colonnes
 *   (ex. "[--colonnes:1.15] md:[--colonnes:2] lg:[--colonnes:3]"). 1.15 laisse deviner la suivante.
 * - espace : écart entre les cartes en px (au moins 20, la marge réservée à l'ombre des cartes).
 */
export default function Carousel({ label, items, getKey, renderItem, colonnes, espace = 32 }) {
  const piste = useRef(null)
  const glisse = useRef(null)
  const pageVisee = useRef(null)
  const position = useMotionValue(0)
  const reduit = useReducedMotion()
  const [etat, setEtat] = useState({ page: 0, pages: 1, debut: true, fin: true })

  useMotionValueEvent(position, 'change', (x) => {
    if (piste.current) piste.current.scrollLeft = x
  })

  const mesurer = useCallback(() => {
    const el = piste.current
    const carte = el?.firstElementChild
    if (!carte) return null
    const pas = carte.offsetWidth + espace
    const visibles = Math.max(1, Math.floor((el.clientWidth - 40 + espace + 1) / pas))
    return { el, pas, visibles, max: el.scrollWidth - el.clientWidth }
  }, [espace])

  const actualiser = useCallback(() => {
    const mesure = mesurer()
    if (!mesure) return
    const { el, pas, visibles, max } = mesure
    const debut = el.scrollLeft <= 2
    const fin = el.scrollLeft >= max - 2
    const pages = max <= 2 ? 1 : Math.ceil(items.length / visibles)
    const page = fin ? pages - 1 : Math.min(pages - 1, Math.round(el.scrollLeft / (pas * visibles)))
    setEtat((e) =>
      e.page === page && e.pages === pages && e.debut === debut && e.fin === fin ? e : { page, pages, debut, fin },
    )
  }, [items.length, mesurer])

  // Rend la main au défilement natif (accroche comprise).
  const relacher = useCallback(() => {
    pageVisee.current = null
    position.stop()
    if (piste.current) piste.current.style.scrollSnapType = ''
  }, [position])

  useEffect(() => {
    const el = piste.current
    // L'observateur se déclenche aussi une première fois dès l'observation.
    const taille = new ResizeObserver(actualiser)
    taille.observe(el)
    const options = { passive: true }
    el.addEventListener('scroll', actualiser, options)
    el.addEventListener('wheel', relacher, options)
    el.addEventListener('touchstart', relacher, options)
    return () => {
      taille.disconnect()
      el.removeEventListener('scroll', actualiser)
      el.removeEventListener('wheel', relacher)
      el.removeEventListener('touchstart', relacher)
      position.stop()
    }
  }, [actualiser, position, relacher])

  const defilerVers = (cible) => {
    const { el, max } = mesurer()
    const x = borner(cible, 0, max)
    if (reduit) {
      el.scrollLeft = x
      return
    }
    // En cours d'animation ou juste après un geste, le ressort repart de la vitesse actuelle.
    if (!position.isAnimating() && !glisse.current?.actif) position.jump(el.scrollLeft)
    el.style.scrollSnapType = 'none'
    animate(position, x, { ...ressortAmple, onComplete: relacher })
  }

  const allerA = (page) => {
    const { pas, visibles } = mesurer()
    const visee = borner(page, 0, etat.pages - 1)
    defilerVers(visee * visibles * pas)
    pageVisee.current = reduit ? null : visee
  }
  // Deux clics rapides avancent de deux pages, même si la première animation n'est pas finie.
  const avancer = (sens) => allerA((pageVisee.current ?? etat.page) + sens)

  // Glisser à la souris (le tactile utilise le défilement natif).
  const debuter = (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || etat.pages === 1) return
    relacher()
    position.jump(piste.current.scrollLeft)
    glisse.current = { x: event.clientX, depart: piste.current.scrollLeft, actif: false }
  }
  const deplacer = (event) => {
    const g = glisse.current
    if (!g) return
    const dx = event.clientX - g.x
    if (!g.actif && Math.abs(dx) > 6) {
      g.actif = true
      piste.current.setPointerCapture(event.pointerId)
      piste.current.style.scrollSnapType = 'none'
      piste.current.style.cursor = 'grabbing'
    }
    if (g.actif) position.set(borner(g.depart - dx, 0, piste.current.scrollWidth - piste.current.clientWidth))
  }
  const terminer = () => {
    const g = glisse.current
    if (!g) return
    if (!g.actif) {
      glisse.current = null
      return
    }
    const { el, pas } = mesurer()
    const depart = Math.round(g.depart / pas)
    const deplacement = el.scrollLeft - g.depart
    // L'élan compte : un geste vif va plus loin qu'un geste lent. Tout geste net avance d'au moins une carte.
    let carte = Math.round((el.scrollLeft + position.getVelocity() * 0.2) / pas)
    if (carte === depart && Math.abs(deplacement) > 40) carte = depart + Math.sign(deplacement)
    el.style.cursor = ''
    defilerVers(carte * pas)
    // Le clic qui suit un glissement ne doit pas ouvrir la carte.
    setTimeout(() => {
      if (glisse.current === g) glisse.current = null
    }, 0)
  }

  const clavier = (event) => {
    if (event.key === 'ArrowRight' && !etat.fin) avancer(1)
    else if (event.key === 'ArrowLeft' && !etat.debut) avancer(-1)
    else return
    event.preventDefault()
  }

  return (
    <section
      aria-label={label}
      aria-roledescription="carrousel"
      className="relative w-full min-w-0"
      onKeyDown={clavier}
    >
      <ul
        ref={piste}
        data-scroll
        data-reveal-group
        className={`sans-ascenseur -mx-5 -my-8 flex snap-x snap-mandatory scroll-px-5 items-stretch overflow-x-auto px-5 py-8 ${etat.pages > 1 ? 'cursor-grab' : ''} ${colonnes}`}
        style={{ gap: espace }}
        onPointerDown={debuter}
        onPointerMove={deplacer}
        onPointerUp={terminer}
        onPointerCancel={terminer}
        onDragStart={(event) => event.preventDefault()}
        onClickCapture={(event) => {
          if (glisse.current?.actif) {
            event.preventDefault()
            event.stopPropagation()
          }
        }}
      >
        {items.map((item) => (
          <li
            key={getKey(item)}
            className="flex shrink-0 snap-start flex-col"
            style={{ width: `calc((100% - (var(--colonnes) - 1) * ${espace}px) / var(--colonnes))` }}
          >
            {renderItem(item)}
          </li>
        ))}
      </ul>

      {etat.pages > 1 && (
        // Sur grand écran, les flèches se placent dans les marges de la page ; en dessous, sous les cartes.
        <div className="relative mt-6 flex items-center justify-center gap-5 xl:static xl:mt-0">
          <button
            type="button"
            aria-label="Précédent"
            disabled={etat.debut}
            onClick={() => avancer(-1)}
            className={`${fleche} xl:absolute xl:top-1/2 xl:-left-16 xl:-translate-y-1/2`}
          >
            <img src={chevronLeft} alt="" className="size-6" />
          </button>
          <div className="flex items-center gap-2 xl:hidden">
            {Array.from({ length: etat.pages }, (_, page) => (
              <m.button
                key={page}
                layout
                layoutDependency={etat.page}
                transition={ressortVif}
                style={{ borderRadius: 999 }}
                type="button"
                aria-label={`Aller à la page ${page + 1} sur ${etat.pages}`}
                aria-current={page === etat.page ? 'true' : undefined}
                onClick={() => allerA(page)}
                className={`relative h-2 cursor-pointer transition-colors duration-300 after:absolute after:-inset-x-1 after:-inset-y-3 ${
                  page === etat.page ? 'w-6 bg-vert-500' : 'w-2 bg-vert-300 hover:bg-vert-500'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            aria-label="Suivant"
            disabled={etat.fin}
            onClick={() => avancer(1)}
            className={`${fleche} xl:absolute xl:top-1/2 xl:-right-16 xl:-translate-y-1/2`}
          >
            <img src={chevronRight} alt="" className="size-6" />
          </button>
        </div>
      )}
    </section>
  )
}
