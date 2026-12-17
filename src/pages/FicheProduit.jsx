import { useId, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { Navigate, useParams } from 'react-router'
import EspaceNavbar from '../components/layout/EspaceNavbar'
import Badge from '../components/ui/Badge'
import Breadcrumb from '../components/ui/Breadcrumb'
import Button, { ArrowLink } from '../components/ui/Button'
import Carousel from '../components/ui/Carousel'
import ProductCard from '../components/ui/ProductCard'
import ContactCta from '../components/sections/ContactCta'
import GalerieProduit from '../components/sections/GalerieProduit'
import { catalogueProducts, trouverProduit } from '../data/products'
import { ressortVif, sortie } from '../mouvement'
import contactCtaFiche from '../assets/images/contact-cta-fiche-produit.webp'
import cardDividerCatalogue from '../assets/icons/card-divider-catalogue.svg'

// Ordre de la maquette pour les quatre premiers modèles proposés, puis ceux de la même matière, puis le reste.
const ordreSuggestions = [
  'panier-rabane-brode',
  'panier-dame-pirogue',
  'sac-de-plage-zebre',
  'aravola-deux-tons-brode-fleur',
]
const NOMBRE_SUGGESTIONS = 8
const suggerer = ({ slug, matiere }) => {
  const autres = catalogueProducts.filter((product) => !ordreSuggestions.includes(product.slug))
  return [
    ...ordreSuggestions.map(trouverProduit),
    ...autres.filter((product) => product.matiere === matiere),
    ...autres.filter((product) => product.matiere !== matiere),
  ]
    .filter((product) => product.slug !== slug)
    .slice(0, NOMBRE_SUGGESTIONS)
}

/** « PM · MM · GM » : l'apparence de la maquette, mais chaque format se choisit et part avec la demande de devis. */
function ChoixFormat({ formats, choisi, onChange }) {
  const id = useId()
  return (
    <div
      role="radiogroup"
      aria-label="Format souhaité"
      className="flex flex-wrap items-center gap-y-3 typo-small text-marron-500"
    >
      {formats.map((format, index) => (
        <span key={format} className="flex items-center">
          {index > 0 && (
            <span aria-hidden="true" className="block text-trim whitespace-pre">
              {' · '}
            </span>
          )}
          <button
            type="button"
            role="radio"
            aria-checked={choisi === format}
            onClick={() => onChange(choisi === format ? '' : format)}
            className={`relative block cursor-pointer transition-colors duration-300 before:absolute before:-inset-x-1 before:-inset-y-3 after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:bg-current after:transition-transform after:duration-300 hover:text-vert-600 after:scale-x-0 ${choisi === format ? 'text-vert-600' : 'hover:after:scale-x-100'}`}
          >
            <span className="block text-trim">{format}</span>
            <AnimatePresence>
              {choisi === format && (
                <m.span
                  layoutId={`format-${id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: sortie }}
                  transition={ressortVif}
                  className="absolute inset-x-0 -bottom-1.5 block h-0.5 bg-current"
                />
              )}
            </AnimatePresence>
          </button>
        </span>
      ))}
    </div>
  )
}

function Informations({ product }) {
  const [format, setFormat] = useState('')
  const demande = new URLSearchParams({ modele: product.slug, ...(format && { format }) })
  return (
    <div
      data-reveal
      className="flex w-full min-w-0 flex-col items-start gap-12 lg:flex-[0_1_688px] lg:gap-20 lg:pt-[41px]"
    >
      <div className="flex w-full flex-col items-start gap-6">
        <div className="flex h-5 items-center gap-3">
          <Badge className="w-[85px] justify-center">{product.category}</Badge>
          <Badge className="w-[85px] justify-center">{product.reference}</Badge>
        </div>
        <div className="flex w-full flex-col items-start gap-10">
          <div className="flex w-full flex-col gap-6">
            <h1 className="typo-h1 text-terracota-500">{product.name}</h1>
            <p className="typo-body text-marron-600">{product.description}</p>
          </div>
          <div className="flex flex-col gap-5">
            <h2 className="typo-eyebrow text-vert-500">Formats réalisables</h2>
            <ChoixFormat formats={product.formats} choisi={format} onChange={setFormat} />
          </div>
          <div className="flex w-full max-w-[440px] flex-col gap-5">
            <h2 className="typo-eyebrow text-vert-500">Caractéristiques &amp; Finitions</h2>
            <ul className="flex flex-col gap-4">
              {product.caracteristiques.map((item) => (
                <li key={item.label} className="typo-small text-marron-500">
                  <strong className="font-bold">{item.label}</strong> {item.value}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="flex w-full max-w-[546px] flex-col items-start gap-4">
        <p className="typo-body text-terracota-500">Tarif atelier sur devis</p>
        <Button to={`/contact?${demande}`} variant="vert">
          Demander un devis pour ce modèle
        </Button>
      </div>
    </div>
  )
}

function AutresModeles({ product }) {
  return (
    <div className="mt-20 flex w-full flex-col items-center gap-10">
      <div className="flex w-full flex-col gap-6">
        <h2 className="typo-h4 text-terracota-500">Autres modèles disponibles</h2>
        <Carousel
          label="Autres modèles disponibles"
          items={suggerer(product)}
          getKey={({ slug }) => slug}
          colonnes="[--colonnes:1.15] sm:[--colonnes:2] lg:[--colonnes:3] xl:[--colonnes:4]"
          espace={20}
          renderItem={(autre) => <ProductCard product={autre} divider={cardDividerCatalogue} photo="max-h-[257.4px]" />}
        />
      </div>
      <Button to="/catalogue" variant="outline-vert">
        Voir tout le catalogue
      </Button>
    </div>
  )
}

export default function FicheProduit() {
  const product = trouverProduit(useParams().slug)
  if (!product) return <Navigate to="/catalogue" replace />

  return (
    <>
      <EspaceNavbar />
      <section className="bg-ivoire-50">
        {/* À 1920 px : fil d'Ariane à 52 px, galerie à 109 px, infos à 150 px, autres modèles à 992 px. */}
        <div className="page pt-[52px] pb-[94px]">
          <Breadcrumb
            items={[{ label: 'Accueil', to: '/' }, { label: 'Catalogue', to: '/catalogue' }, { label: product.name }]}
          />
          {/* key : en passant d'un modèle à l'autre, la galerie et le format choisi repartent de zéro. */}
          <div
            key={product.slug}
            className="mt-[47px] flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between"
          >
            <GalerieProduit image={product.imageHd} nom={product.name} cadrages={product.cadrages} />
            <Informations product={product} />
          </div>
          <AutresModeles key={`autres-${product.slug}`} product={product} />
        </div>
      </section>
      <ContactCta image={contactCtaFiche} crop={{ left: 0, top: -26.73, width: 100, height: 126.68 }}>
        <div className="flex flex-col items-start gap-4">
          <h2 className="w-full typo-h2 text-ivoire-50">Découvrez le fruit de notre savoir-faire</h2>
          <ArrowLink to="/blog" tone="ivoire" className="gap-[10px] py-3 pr-6">
            Visiter le blog
          </ArrowLink>
        </div>
      </ContactCta>
    </>
  )
}
