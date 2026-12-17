import { useId, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { ressort, ressortAmple, ressortVif, sortie } from '../../mouvement'
import chevronLeft from '../../assets/icons/chevron-left.svg'
import chevronRight from '../../assets/icons/chevron-right.svg'
import circleX from '../../assets/icons/circle-x.svg'

// Une seule photo par modèle existe pour l'instant : les vues de détail sont des cadrages serrés de cette photo,
// et passer de l'une à l'autre déplace l'objectif sur le panier. x et y : point visé, en % de la photo.
// Quand le Back-Office fournira plusieurs photos, remplacer ces cadrages par les vraies vues (fondu entre photos).
const vuesMaquette = [
  { label: 'Vue globale', zoom: 1, x: 50, y: 50 },
  { label: 'Détail des anses', zoom: 2, x: 50, y: 22 },
  { label: 'Détail du tressage', zoom: 2.4, x: 50, y: 66 },
  { label: 'Détail des finitions', zoom: 2.2, x: 28, y: 88 },
]

/** Points visés propres à un modèle : [[x, y], …] pour les anses, le tressage et les finitions. */
const vuesDuModele = (cadrages) =>
  vuesMaquette.map((vue, index) => {
    if (index === 0 || !cadrages) return vue
    const [x, y] = cadrages[index - 1]
    return { ...vue, zoom: 1.9, x, y }
  })

/** Agrandit la photo en gardant le point visé à sa place dans le cadre. */
const cadrer = ({ zoom, x, y }) => ({
  scale: zoom,
  x: `${(50 - x) * (zoom - 1)}%`,
  y: `${(50 - y) * (zoom - 1)}%`,
})

const rond =
  'z-10 flex size-12 cursor-pointer items-center justify-center rounded-full border border-ivoire-300 bg-ivoire-50 transition duration-300 ease-out hover:border-vert-500 hover:bg-vert-100 active:scale-95'
const fleche = `${rond} absolute top-1/2 -translate-y-1/2`

function Photo({ src, alt, vue }) {
  return (
    <m.img
      src={src}
      alt={alt}
      draggable="false"
      initial={false}
      animate={cadrer(vue)}
      transition={ressortAmple}
      className="absolute inset-0 size-full max-w-none object-cover"
    />
  )
}

/** Balayage tactile ou glisser à la souris sur la photo ; un simple clic appelle `onClic`. */
function useBalayage(changer, onClic) {
  const depart = useRef(null)
  const aGlisse = useRef(false)
  return {
    onPointerDown: (event) => {
      depart.current = event.clientX
      aGlisse.current = false
    },
    onPointerUp: (event) => {
      if (depart.current === null) return
      const dx = event.clientX - depart.current
      depart.current = null
      if (Math.abs(dx) <= 40) return
      aGlisse.current = true
      changer(dx < 0 ? 1 : -1)
    },
    onPointerCancel: () => {
      depart.current = null
    },
    // Au clic et non au lever du doigt : sur mobile, le clic arrive après et refermerait la photo à peine ouverte.
    onClick: () => {
      if (!aGlisse.current) onClic?.()
    },
  }
}

function PhotoAgrandie({ ref, image, nom, vues, active, changer, clavier, onFermer }) {
  const dialogue = useRef(null)
  const balayage = useBalayage(changer)

  useLayoutEffect(() => {
    dialogue.current.showModal()
    // La marge remplace l'ascenseur masqué : la page ne se décale pas derrière la photo.
    const page = document.documentElement
    page.style.paddingRight = `${window.innerWidth - page.clientWidth}px`
    page.style.overflow = 'hidden'
    return () => {
      page.style.overflow = ''
      page.style.paddingRight = ''
    }
  }, [])

  return (
    <m.dialog
      ref={(element) => {
        dialogue.current = element
        if (typeof ref === 'function') ref(element)
        else if (ref) ref.current = element
      }}
      aria-label={`${nom}, photo agrandie`}
      onKeyDown={clavier}
      onCancel={(event) => {
        // Échap : on joue la sortie au lieu de fermer d'un coup.
        event.preventDefault()
        onFermer()
      }}
      onClose={onFermer}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: sortie }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 m-0 flex size-full max-h-none max-w-none items-center justify-center overflow-hidden bg-transparent backdrop:bg-transparent"
    >
      <div className="absolute inset-0 bg-marron-800/80" onClick={onFermer} />
      <m.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.95, transition: sortie }}
        transition={ressort}
        className="relative h-[min(90dvh,900px,112vw)] w-[min(94vw,1263px)] overflow-hidden rounded-2xl bg-ivoire-200"
      >
        <div className="relative size-full touch-pan-y overflow-hidden select-none" {...balayage}>
          <Photo src={image} alt={nom} vue={vues[active]} />
        </div>
        <p
          aria-live="polite"
          className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-ivoire-50 px-4 py-2 typo-small whitespace-nowrap text-marron-600"
        >
          <span className="block text-trim">
            {vues[active].label} · {active + 1} / {vues.length}
          </span>
        </p>
        <button type="button" aria-label="Photo précédente" onClick={() => changer(-1)} className={`${fleche} left-4`}>
          <img src={chevronLeft} alt="" className="size-6" />
        </button>
        <button type="button" aria-label="Photo suivante" onClick={() => changer(1)} className={`${fleche} right-4`}>
          <img src={chevronRight} alt="" className="size-6" />
        </button>
        <button type="button" aria-label="Fermer" onClick={onFermer} className={`${rond} absolute top-4 right-4`}>
          <img src={circleX} alt="" className="size-6" />
        </button>
      </m.div>
    </m.dialog>
  )
}

export default function GalerieProduit({ image, nom, cadrages }) {
  const vues = vuesDuModele(cadrages)
  const [active, setActive] = useState(0)
  const [agrandie, setAgrandie] = useState(false)
  const scene = useRef(null)
  const id = useId()

  const changer = (sens) => setActive((index) => (index + sens + vues.length) % vues.length)
  const balayage = useBalayage(changer, () => setAgrandie(true))
  const clavier = (event) => {
    if (event.key === 'ArrowRight') changer(1)
    else if (event.key === 'ArrowLeft') changer(-1)
    else return
    event.preventDefault()
  }

  return (
    <div className="flex w-full min-w-0 flex-col gap-5 lg:flex-[0_1_830px]" data-reveal>
      <section
        aria-label={`Photos : ${nom}`}
        aria-roledescription="carrousel"
        onKeyDown={clavier}
        className="group/galerie relative flex aspect-[830/591] w-full flex-col justify-center overflow-clip rounded-2xl border-[1.5px] border-vert-500 bg-ivoire-50 p-4"
      >
        <div
          ref={scene}
          role="button"
          tabIndex={0}
          aria-label={`Agrandir la photo : ${vues[active].label}`}
          onKeyDown={(event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return
            event.preventDefault()
            setAgrandie(true)
          }}
          className="relative min-h-px w-full flex-1 cursor-zoom-in touch-pan-y overflow-hidden rounded-xl bg-ivoire-200 select-none"
          {...balayage}
        >
          <Photo src={image} alt={nom} vue={vues[active]} />
        </div>
        <button
          type="button"
          aria-label="Photo précédente"
          onClick={() => changer(-1)}
          className={`${fleche} left-7 lg:opacity-0 lg:group-focus-within/galerie:opacity-100 lg:group-hover/galerie:opacity-100`}
        >
          <img src={chevronLeft} alt="" className="size-6" />
        </button>
        <button
          type="button"
          aria-label="Photo suivante"
          onClick={() => changer(1)}
          className={`${fleche} right-7 lg:opacity-0 lg:group-focus-within/galerie:opacity-100 lg:group-hover/galerie:opacity-100`}
        >
          <img src={chevronRight} alt="" className="size-6" />
        </button>
      </section>

      <div className="flex w-full items-center gap-3 sm:gap-5">
        {vues.map((vue, index) => (
          <button
            key={vue.label}
            type="button"
            aria-label={vue.label}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
            className="relative flex aspect-square min-w-0 flex-1 cursor-pointer flex-col justify-center rounded-2xl border border-ivoire-300 bg-ivoire-50 p-2 transition duration-300 ease-out hover:border-vert-500 hover:shadow-carte sm:p-4"
          >
            <span className="relative block min-h-px w-full flex-1 overflow-hidden rounded-xl bg-ivoire-200">
              <Photo src={image} alt="" vue={vue} />
            </span>
            {index === active && (
              <m.span
                layoutId={`cadre-${id}`}
                transition={ressortVif}
                className="pointer-events-none absolute -inset-px rounded-2xl border-[1.5px] border-vert-500"
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence onExitComplete={() => scene.current?.focus({ preventScroll: true })}>
        {agrandie && (
          <PhotoAgrandie
            key="agrandie"
            image={image}
            nom={nom}
            vues={vues}
            active={active}
            changer={changer}
            clavier={clavier}
            onFermer={() => setAgrandie(false)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
