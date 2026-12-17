import { useEffect, useRef, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useSearchParams } from 'react-router'
import Button from '../ui/Button'
import { catalogueProducts, trouverProduit } from '../../data/products'
import { ressort, ressortVif, sortie } from '../../mouvement'
import chevronDown from '../../assets/icons/chevron-down.svg'
import circleX from '../../assets/icons/circle-x.svg'

const typesDeDemande = [
  { value: 'devis', label: 'Demande de devis' },
  { value: 'sur-mesure', label: 'Projet sur-mesure' },
  { value: 'b2b', label: 'Partenariat B2B' },
  { value: 'autre', label: 'Autre' },
]
const volumes = ['Moins de 50 pièces', '50 à 200 pièces', 'Plus de 200 pièces']

// Modèles déjà sélectionnés dans la maquette, affichés si le visiteur arrive directement sur la page.
const exemplesMaquette = ['aravola-deux-tons-brode-fleur', 'sac-de-plage-zebre'].map((slug) => ({ slug, format: '' }))

/** /contact?modele=…&format=…&type=… : ce que le visiteur a choisi sur la page précédente. */
function lireParametres(params) {
  const product = trouverProduit(params.get('modele'))
  const format = params.get('format')
  const type = params.get('type')
  return {
    type: typesDeDemande.some(({ value }) => value === type) ? type : 'devis',
    modeles: product
      ? [{ slug: product.slug, format: product.formats.includes(format) ? format : '' }]
      : type
        ? []
        : exemplesMaquette,
  }
}

const controles = {
  nom: (valeur) => (valeur.trim() ? '' : 'Indiquez votre nom.'),
  email: (valeur) => {
    if (!valeur.trim()) return 'Indiquez votre email.'
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(valeur.trim())
      ? ''
      : 'Vérifiez votre email, par exemple nom@domaine.com.'
  },
  projet: (valeur) => (valeur.trim() ? '' : 'Décrivez votre projet en quelques mots.'),
}

// États Default / Focus / Filled / With feedback du composant Figma « Input Field ».
const cadre = (erreur, rempli) =>
  `rounded-lg border bg-ivoire-50 px-4 py-3 transition-[border-color,box-shadow] duration-300 ease-out ${
    erreur
      ? 'border-erreur'
      : `${rempli ? 'border-marron-400' : 'border-gris-300 hover:border-marron-400'} focus-within:border-vert-500 focus-within:ring-[0.5px] focus-within:ring-vert-500 focus:border-vert-500 focus:ring-[0.5px] focus:ring-vert-500`
  }`

function Champ({ id, label, erreur, className = '', children }) {
  return (
    <div className={`flex flex-col justify-center gap-2 ${className}`}>
      <label htmlFor={id} className="typo-small text-marron-600">
        {label}
      </label>
      {/* Le message se place dans l'espace entre deux champs : rien ne bouge quand il apparaît. */}
      <div className="relative">
        {children}
        <AnimatePresence>
          {erreur && (
            <m.p
              key="erreur"
              id={`${id}-erreur`}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, transition: sortie }}
              transition={ressortVif}
              className="absolute top-full left-0 mt-2 typo-caption text-erreur"
            >
              {erreur}
            </m.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function Select({ id, label, options, value, onChange }) {
  const [modifie, setModifie] = useState(false)
  return (
    <Champ id={id} label={label} className="min-h-[75px] w-full min-w-0 sm:flex-1">
      <div className={`relative flex h-10 items-center ${cadre('', modifie)}`}>
        <select
          id={id}
          value={value}
          onChange={(event) => {
            setModifie(true)
            onChange(event.target.value)
          }}
          className={`-mx-4 -my-3 h-10 min-w-0 flex-1 cursor-pointer appearance-none bg-transparent pr-12 pl-4 font-sans text-base outline-none ${modifie ? 'text-marron-700' : 'text-gris-500'}`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className="text-marron-700">
              {option.label}
            </option>
          ))}
        </select>
        <img src={chevronDown} alt="" className="pointer-events-none absolute right-4 size-6" />
      </div>
    </Champ>
  )
}

function ModeleChoisi({ product, format, onRetirer }) {
  const nom = product.nomCourt ?? product.name
  return (
    <div className="flex h-[89px] w-full min-w-0 items-center gap-1 overflow-clip rounded-2xl border border-ivoire-300 bg-ivoire-50">
      <div className="relative aspect-square h-full shrink-0 overflow-hidden rounded-xl">
        <img src={product.image} alt="" className="absolute inset-0 size-full max-w-none object-cover" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-4 px-3 py-4">
        <p className="font-sans text-sm leading-5 font-bold text-trim text-marron-700">{nom}</p>
        <p className="typo-caption whitespace-nowrap text-marron-500">
          {product.reference}
          {format && ` · ${format}`}
        </p>
      </div>
      <div className="flex h-full flex-col items-start px-1 py-2">
        <button
          type="button"
          aria-label={`Retirer ${nom}`}
          onClick={onRetirer}
          className="size-6 cursor-pointer rounded-full transition duration-300 ease-out hover:rotate-90 hover:bg-terracota-100"
        >
          <img src={circleX} alt="" className="block size-full" />
        </button>
      </div>
    </div>
  )
}

function AjouterModele({ disponibles, onAjouter }) {
  const [ouvert, setOuvert] = useState(false)
  const zone = useRef(null)
  const bouton = useRef(null)

  useEffect(() => {
    if (!ouvert) return
    const dehors = (event) => !zone.current.contains(event.target) && setOuvert(false)
    const echap = (event) => {
      if (event.key !== 'Escape') return
      setOuvert(false)
      bouton.current.focus()
    }
    document.addEventListener('pointerdown', dehors)
    document.addEventListener('keydown', echap)
    return () => {
      document.removeEventListener('pointerdown', dehors)
      document.removeEventListener('keydown', echap)
    }
  }, [ouvert])

  return (
    <div ref={zone} className="relative self-start">
      <button
        ref={bouton}
        type="button"
        aria-expanded={ouvert}
        aria-controls="liste-modeles"
        disabled={disponibles.length === 0}
        onClick={() => setOuvert((valeur) => !valeur)}
        className="relative flex h-12 cursor-pointer items-center justify-center gap-[10px] px-6 py-3 typo-button whitespace-nowrap text-terracota-500 transition-colors duration-300 ease-out after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:text-terracota-800 hover:after:scale-x-100 active:rounded-full active:bg-terracota-100 disabled:pointer-events-none disabled:text-gris-500 aria-expanded:text-terracota-800 aria-expanded:after:scale-x-100"
      >
        <span className="text-trim">+ Ajouter un modèle</span>
      </button>
      <AnimatePresence>
        {ouvert && (
          <m.ul
            key="liste"
            id="liste-modeles"
            aria-label="Modèles du catalogue"
            initial={{ opacity: 0, scale: 0.95, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, transition: sortie }}
            transition={ressortVif}
            style={{ transformOrigin: 'top left' }}
            className="absolute top-full left-0 z-20 mt-2 max-h-80 w-[min(380px,calc(100vw-80px))] overflow-y-auto rounded-2xl border border-ivoire-300 bg-ivoire-50 p-2 shadow-carte"
          >
            {disponibles.map((product) => (
              <li key={product.slug}>
                <button
                  type="button"
                  onClick={() => {
                    onAjouter(product.slug)
                    setOuvert(false)
                    bouton.current.focus()
                  }}
                  className="flex w-full cursor-pointer items-center gap-4 rounded-xl p-2 text-left transition-colors duration-200 hover:bg-vert-100"
                >
                  <img src={product.image} alt="" className="size-14 shrink-0 rounded-lg object-cover" />
                  <span className="flex min-w-0 flex-col gap-3">
                    <span className="block font-sans text-sm leading-5 font-bold text-trim text-marron-700">
                      {product.name}
                    </span>
                    <span className="block typo-caption text-marron-500">{product.formats.join(' · ')}</span>
                  </span>
                </button>
              </li>
            ))}
          </m.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

function Confirmation({ prenom, demande, modeles, onRecommencer }) {
  const titre = useRef(null)
  useEffect(() => {
    titre.current.focus({ preventScroll: true })
    titre.current.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [])
  return (
    <div data-reveal-group className="m-auto flex max-w-[560px] flex-col items-center gap-8 py-10 text-center">
      <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className="size-16 text-vert-500">
        <m.circle
          cx="32"
          cy="32"
          r="30"
          stroke="currentColor"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        />
        <m.path
          d="M20 33l8.5 8.5L45 25"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.3, ease: 'easeOut', opacity: { delay: 0.3, duration: 0.01 } }}
        />
      </svg>
      <div className="flex flex-col gap-6">
        <h2 ref={titre} tabIndex={-1} className="typo-h2 text-vert-500 outline-none">
          Merci {prenom} !
        </h2>
        <p className="typo-body text-marron-600">
          Votre demande a bien été enregistrée. Notre équipe l&apos;étudie et revient vers vous par email.
        </p>
      </div>
      <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-5 rounded-2xl border border-ivoire-300 px-6 py-6 text-left typo-small text-marron-600 *:text-trim [&_dt]:font-bold">
        <dt>Demande</dt>
        <dd>{demande.type}</dd>
        <dt>Volume</dt>
        <dd>{demande.volume}</dd>
        {modeles.length > 0 && (
          <>
            <dt>Modèles</dt>
            <dd>
              {modeles.map(({ slug, format }) => trouverProduit(slug).name + (format && ` (${format})`)).join(', ')}
            </dd>
          </>
        )}
      </dl>
      <div>
        <Button variant="outline-vert" onClick={onRecommencer}>
          Faire une autre demande
        </Button>
      </div>
    </div>
  )
}

const VIDE = { nom: '', email: '', projet: '', volume: volumes[0] }

/**
 * Formulaire de contact. Aucun serveur n'existe encore : `envoyer` SIMULE l'envoi et rien n'est transmis.
 * À remplacer par l'appel au Back-Office avant la mise en ligne.
 */
export default function FormulaireDevis() {
  const [params] = useSearchParams()
  const [initial] = useState(() => lireParametres(params))
  const [valeurs, setValeurs] = useState({ ...VIDE, type: initial.type })
  const [modeles, setModeles] = useState(initial.modeles)
  const [erreurs, setErreurs] = useState({})
  const [etape, setEtape] = useState('saisie') // saisie → envoi → envoye
  const minuteur = useRef(null)
  useEffect(() => () => clearTimeout(minuteur.current), [])

  const modifier = (nom) => (valeur) => {
    setValeurs((v) => ({ ...v, [nom]: valeur }))
    // Une erreur affichée disparaît dès que le champ devient correct.
    if (erreurs[nom]) setErreurs((e) => ({ ...e, [nom]: controles[nom](valeur) }))
  }
  // On ne reproche pas un champ vide à quelqu'un qui ne fait que passer : seul l'envoi signale les oublis.
  const verifier = (nom) => () => valeurs[nom] && setErreurs((e) => ({ ...e, [nom]: controles[nom](valeurs[nom]) }))

  // La liste reste cliquable pendant qu'elle s'efface : un double-clic ne doit pas ajouter le modèle deux fois.
  const ajouterModele = (slug) =>
    setModeles((liste) => (liste.some((modele) => modele.slug === slug) ? liste : [...liste, { slug, format: '' }]))

  const recommencer = () => {
    setValeurs({ ...VIDE, type: 'devis' })
    setModeles([])
    setErreurs({})
    setEtape('saisie')
  }

  const envoyer = (event) => {
    event.preventDefault()
    if (etape !== 'saisie') return
    const trouvees = Object.fromEntries(
      Object.entries(controles).map(([nom, controle]) => [nom, controle(valeurs[nom])]),
    )
    setErreurs(trouvees)
    const premiere = Object.keys(trouvees).find((nom) => trouvees[nom])
    if (premiere) {
      event.currentTarget.elements[premiere].focus()
      return
    }
    setEtape('envoi')
    minuteur.current = setTimeout(() => setEtape('envoye'), 900)
  }

  const champ = (nom) => ({
    id: nom,
    name: nom,
    value: valeurs[nom],
    onChange: (event) => modifier(nom)(event.target.value),
    onBlur: verifier(nom),
    'aria-required': true,
    'aria-invalid': Boolean(erreurs[nom]),
    'aria-describedby': erreurs[nom] ? `${nom}-erreur` : undefined,
  })
  const texte = 'w-full min-w-0 bg-transparent typo-body text-marron-700 outline-none placeholder:text-gris-500'
  const fondu = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.2 } },
  }
  // Les blocs situés sous la liste des modèles glissent quand elle grandit ou rétrécit.
  const suit = { layout: 'position', layoutDependency: modeles.length, transition: ressort }

  return (
    <div
      data-reveal
      className="flex w-full min-w-0 flex-col justify-center rounded-2xl bg-ivoire-50 px-5 py-6 sm:px-8 xl:min-h-[820px] xl:flex-[0_1_830px]"
    >
      {etape === 'envoye' ? (
        <m.div key="confirmation" {...fondu}>
          <Confirmation
            prenom={valeurs.nom.trim().split(/\s+/)[0]}
            demande={{
              type: typesDeDemande.find(({ value }) => value === valeurs.type).label,
              volume: valeurs.volume,
            }}
            modeles={modeles}
            onRecommencer={recommencer}
          />
        </m.div>
      ) : (
        <m.form
          key="formulaire"
          {...fondu}
          noValidate
          onSubmit={envoyer}
          aria-busy={etape === 'envoi'}
          className="flex w-full flex-col gap-12"
        >
          <div className="flex w-full flex-col gap-6">
            <Champ id="nom" label="Nom complet * | Entreprise / Marque" erreur={erreurs.nom} className="min-h-[75px]">
              <div className={`flex h-10 items-center ${cadre(erreurs.nom, valeurs.nom)}`}>
                <input type="text" autoComplete="name" placeholder="John Doe" className={texte} {...champ('nom')} />
              </div>
            </Champ>
            <Champ id="email" label="Email professionnel *" erreur={erreurs.email} className="min-h-[75px]">
              <div className={`flex h-10 items-center ${cadre(erreurs.email, valeurs.email)}`}>
                <input
                  type="email"
                  autoComplete="email"
                  placeholder="johndoe@gmail.com"
                  className={texte}
                  {...champ('email')}
                />
              </div>
            </Champ>
            <div className="flex w-full flex-col gap-6 sm:flex-row sm:items-center sm:gap-5">
              <Select
                id="type"
                label="Type de demande *"
                options={typesDeDemande}
                value={valeurs.type}
                onChange={modifier('type')}
              />
              <Select
                id="volume"
                label="Volume estimé"
                options={volumes.map((volume) => ({ value: volume, label: volume }))}
                value={valeurs.volume}
                onChange={modifier('volume')}
              />
            </div>

            <div className="flex w-full max-w-[546px] flex-col gap-2">
              <p className="typo-small text-marron-600">Modèle(s) sélectionné(s)</p>
              <ul
                className={`relative grid grid-cols-1 gap-5 sm:grid-cols-[repeat(2,minmax(0,263px))] ${modeles.length === 0 ? 'hidden' : ''}`}
              >
                <AnimatePresence mode="popLayout" initial={false}>
                  {modeles.map(({ slug, format }) => (
                    <m.li
                      key={slug}
                      layout="position"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.94, transition: sortie }}
                      transition={ressort}
                      className="min-w-0"
                    >
                      <ModeleChoisi
                        product={trouverProduit(slug)}
                        format={format}
                        onRetirer={() => setModeles((liste) => liste.filter((modele) => modele.slug !== slug))}
                      />
                    </m.li>
                  ))}
                </AnimatePresence>
              </ul>
              {modeles.length === 0 && (
                <p className="mt-2 typo-small text-gris-500">Aucun modèle pour l&apos;instant.</p>
              )}
            </div>

            <m.div {...suit} className="relative z-10 self-start">
              <AjouterModele
                disponibles={catalogueProducts.filter(({ slug }) => !modeles.some((modele) => modele.slug === slug))}
                onAjouter={ajouterModele}
              />
            </m.div>

            <m.div {...suit}>
              <Champ id="projet" label="Votre projet *" erreur={erreurs.projet} className="min-h-[155px]">
                <textarea
                  placeholder="Précisez vos formats (PM, MM, GM), coloris, finitions ou délais souhaités…"
                  className={`block h-[120px] w-full resize-none font-sans text-base leading-6 text-marron-700 outline-none placeholder:text-gris-500 ${cadre(erreurs.projet, valeurs.projet)}`}
                  {...champ('projet')}
                />
              </Champ>
            </m.div>
          </div>

          <m.div {...suit} className="flex w-full flex-col items-center gap-3">
            <Button type="submit" variant="vert" icon className="w-full" disabled={etape === 'envoi'}>
              {etape === 'envoi' ? 'Envoi en cours…' : 'Envoyer ma demande de devis'}
            </Button>
            <p className="w-full typo-caption text-center text-marron-600">
              Vos données restent strictement confidentielles
            </p>
          </m.div>
        </m.form>
      )}
    </div>
  )
}
