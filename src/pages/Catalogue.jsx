import Button from '../components/ui/Button'
import AucunResultat from '../components/ui/AucunResultat'
import ProductCard from '../components/ui/ProductCard'
import GrilleAnimee from '../components/ui/GrilleAnimee'
import { Pagination, Pastilles, SearchField } from '../components/ui/Filters'
import PageHero from '../components/sections/PageHero'
import ContactCta from '../components/sections/ContactCta'
import { MODELES_PAR_PAGE, catalogueProducts, matieres } from '../data/products'
import { useFiltres } from '../hooks/useFiltres'
import { correspond } from '../utils/texte'
import heroCatalogue from '../assets/images/hero-catalogue.webp'
import contactCtaCatalogue from '../assets/images/contact-cta-catalogue.webp'
import cardDividerCatalogue from '../assets/icons/card-divider-catalogue.svg'

export default function Catalogue() {
  const { hautDeListe, filtre, recherche, page, sens, filtrer, rechercher, allerPage, effacer } = useFiltres('matiere')

  const modeles = catalogueProducts.filter(
    (product) =>
      (!filtre || product.matiere === filtre) &&
      correspond(
        recherche.trim(),
        product.name,
        product.category,
        product.reference,
        product.sizes,
        product.matiere,
      ),
  )
  const pages = Math.max(1, Math.ceil(modeles.length / MODELES_PAR_PAGE))
  const pageActuelle = Math.min(page, pages)
  const visibles = modeles.slice((pageActuelle - 1) * MODELES_PAR_PAGE, pageActuelle * MODELES_PAR_PAGE)

  return (
    <>
      <PageHero image={heroCatalogue} overlay="bg-[#332315bf]">
        <p className="w-full typo-eyebrow">Catalogue de l&apos;atelier</p>
        <div className="flex w-full flex-col gap-5">
          <h1 className="typo-h1">Nos modèles de paniers en fibres naturelles, fabriqués à Madagascar</h1>
          <p className="typo-lead">
            Parcourez nos créations artisanales en aravola, penjy, rabane, sisal et rariboka. Chaque modèle sert de base
            de production et reste entièrement personnalisable — formats, teintes, anses et finitions — pour vos
            collections.
          </p>
        </div>
      </PageHero>

      <section ref={hautDeListe} className="bg-ivoire-50">
        <div className="page flex flex-col pt-[51px] pb-[43px]">
          <div className="flex w-full flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <Pastilles label="Filtrer par matière" options={matieres} value={filtre} onChange={filtrer} />
            <div className="flex items-center gap-5 lg:justify-end">
              <SearchField
                value={recherche}
                onChange={rechercher}
                placeholder="Rechercher un modèle"
                className="w-full min-w-0 flex-1 sm:w-[405px] sm:flex-none"
              />
              <p aria-live="polite" className="shrink-0 typo-caption text-center text-marron-600 lg:w-[105px]">
                {modeles.length} modèle{modeles.length > 1 ? 's' : ''}
              </p>
            </div>
          </div>

          <div data-reveal className="mt-14">
            <GrilleAnimee
              items={visibles}
              getKey={({ slug }) => slug}
              vue={`page-${pageActuelle}`}
              sens={sens}
              className="grid grid-cols-1 gap-x-5 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
              renderItem={(product) => <ProductCard product={product} divider={cardDividerCatalogue} />}
              vide={
                <AucunResultat
                  titre="Aucun modèle ne correspond"
                  texte="Essayez une autre matière ou un autre mot. Notre atelier peut aussi créer le modèle que vous cherchez."
                  action="Voir tous les modèles"
                  onEffacer={effacer}
                >
                  <Button to="/contact?type=sur-mesure" variant="vert">
                    Demander un modèle sur-mesure
                  </Button>
                </AucunResultat>
              }
            />
          </div>

          {pages > 1 && (
            <div className="mt-[68px] flex justify-center">
              <Pagination pages={pages} current={pageActuelle} onChange={allerPage} />
            </div>
          )}
        </div>
      </section>

      <ContactCta
        image={contactCtaCatalogue}
        crop={{ left: 0, top: -26.6, width: 100, height: 126.68 }}
        contentLeft="lg:left-[clamp(20px,6.25vw,120px)]"
      >
        <div className="flex flex-col items-start gap-3">
          <p className="w-full typo-eyebrow text-or-500">Fabrication sur-mesure</p>
          <div className="flex w-full flex-col items-start gap-10">
            <div className="flex w-full max-w-[688px] flex-col justify-center gap-4 text-ivoire-50">
              <h2 className="typo-h2">Vous avez un design spécifique en tête ?</h2>
              <p className="typo-body">
                Notre catalogue présente nos bases les plus demandées, mais notre atelier développe également des
                modèles exclusifs à partir de vos croquis, dimensions et nuanciers.
              </p>
            </div>
            <Button to="/contact?type=sur-mesure" variant="ivoire">
              Soumettre mon projet
            </Button>
          </div>
        </div>
      </ContactCta>
    </>
  )
}
