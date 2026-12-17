import Button from '../components/ui/Button'
import CroppedImage from '../components/ui/CroppedImage'
import PageHero from '../components/sections/PageHero'
import ContactCta from '../components/sections/ContactCta'
import heroAPropos from '../assets/images/hero-a-propos.webp'
import historiqueArtisans from '../assets/images/historique-artisans.webp'
import historiqueTressage from '../assets/images/historique-tressage.webp'
import valeurImpact from '../assets/images/valeur-impact-social.webp'
import valeurFibres from '../assets/images/valeur-fibres.webp'
import valeurExigence from '../assets/images/valeur-exigence.webp'
import contactCtaAPropos from '../assets/images/contact-cta-a-propos.webp'

const valeurs = [
  {
    title: 'Impact social & emploi local',
    text: 'Notre atelier repose sur le talent de nos artisans vanniers. Nous valorisons leur savoir-faire par un cadre de travail stable et une rémunération juste, contribuant directement au dynamisme économique local à Madagascar.',
    image: valeurImpact,
  },
  {
    title: 'Respect des fibres naturelles',
    text: 'Nous travaillons exclusivement des matières végétales issues de la flore malgache — raphia, aravola, penjy, rabane et sisal — sélectionnées dans le respect de leur cycle naturel pour créer des paniers authentiques et biodégradables.',
    image: valeurFibres,
  },
  {
    title: 'Exigence & durabilité',
    text: "À l'opposé de la production industrielle standardisée, chaque pièce Sobiky est pensée pour traverser les saisons. La rigueur du tressage, le choix de cuirs robustes et nos contrôles qualité garantissent des finitions irréprochables.",
    image: valeurExigence,
  },
]

const etapes = [
  {
    number: '01',
    title: 'Récolte et sélection',
    text: 'Tout commence par la cueillette raisonnée des fibres végétales locales. Seuls les brins les plus souples et les plus résistants sont retenus pour intégrer nos productions.',
  },
  {
    number: '02',
    title: 'Préparation et teinture',
    text: 'Les fibres sont triées, séchées au soleil malgache, puis assouplies à la main. Selon les collections, elles conservent leur teinte naturelle ou sont colorées avec soin pour obtenir des nuances durables.',
  },
  {
    number: '03',
    title: 'Tressage à la main',
    text: "C'est le cœur de notre métier. Nos artisans façonnent chaque panier maille après maille, donnant vie aux volumes (PM, MM, GM), aux motifs brodés ou rayés et aux bordures spécifiques.",
  },
  {
    number: '04',
    title: 'Finitions en atelier',
    text: 'Chaque pièce est finalisée avec précision : pose des anses et coins en cuir rivetés ou cousus main, assemblage des pochons intérieurs, doublures et systèmes de fermeture.',
  },
]

function Historique() {
  return (
    <section className="bg-ivoire-100">
      {/* À 1920 px : deux colonnes de 830 px ; texte à 160 px, photos à 102 et 427 px, second texte à 606 px. */}
      <div className="page grid grid-cols-1 gap-12 py-16 lg:grid-cols-2 lg:gap-x-5 lg:gap-y-0 lg:py-[102px]">
        <div className="flex flex-col gap-12 lg:min-h-[min(704px,36.667vw)] lg:justify-between lg:gap-8 lg:pt-[58px]">
          <div data-reveal className="flex w-full max-w-[682px] flex-col gap-3">
            <p className="typo-eyebrow text-terracota-500">Notre histoire</p>
            <div className="flex flex-col gap-6">
              <h2 className="max-w-[546px] typo-h2 text-vert-500">
                Une transmission familiale ancrée dans le terroir malgache
              </h2>
              <p className="typo-body text-marron-700">
                Sobiky est né d&apos;un héritage familial et d&apos;une conviction simple : faire rayonner la richesse
                de la vannerie malgache bien au-delà de nos frontières. De génération en génération, les gestes précis
                du tressage se sont transmis au sein de notre communauté, forgeant l&apos;identité et l&apos;âme de
                notre atelier.
              </p>
            </div>
          </div>
          <div data-reveal className="relative aspect-[830/379] w-full overflow-hidden rounded-2xl">
            <img
              src={historiqueTressage}
              alt="Artisane en train de tresser un panier"
              className="absolute inset-0 size-full max-w-none object-cover"
            />
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:gap-0">
          <div data-reveal className="relative aspect-[830/379] w-full overflow-hidden rounded-2xl">
            <CroppedImage
              src={historiqueArtisans}
              alt="Les artisans de l'atelier Sobiky"
              frame={[830, 379]}
              crop={{ left: 0, top: -2.3, width: 100, height: 145.96 }}
            />
          </div>
          <p data-reveal className="max-w-[772px] typo-body text-marron-700 lg:mt-[125px] lg:ml-[29px]">
            Aujourd&apos;hui, Sobiky est un atelier de fabrication structuré, capable d&apos;allier cette tradition
            artisanale aux exigences des professionnels. Nous mettons notre maîtrise technique au service des enseignes,
            créateurs et décorateurs souhaitant proposer des pièces uniques, durables et porteuses de sens.
          </p>
        </div>
      </div>
    </section>
  )
}

function Valeurs() {
  return (
    <section className="bg-vert-500">
      <div className="page pt-[74px] pb-16 lg:min-h-[750px]">
        <div className="mx-auto flex w-full max-w-[1396px] flex-col items-center gap-[53px]">
          <div data-reveal-group className="flex w-full max-w-[545px] flex-col items-center gap-3 text-center">
            <p className="w-full typo-eyebrow text-or-500">Nos engagements</p>
            <h2 className="w-full typo-h2 text-ivoire-200">
              Un artisanat responsable, humain et respectueux de la nature
            </h2>
          </div>
          <div
            data-reveal-group
            className="grid w-full grid-cols-1 gap-8 md:grid-cols-3 md:gap-5 xl:grid-cols-[repeat(3,minmax(0,405px))] xl:justify-between"
          >
            {valeurs.map((valeur) => (
              <article
                key={valeur.title}
                className="group/carte carte-survol flex flex-col justify-start gap-4 overflow-clip rounded-2xl border border-ivoire-300 bg-ivoire-50 pb-4"
              >
                <div className="relative h-60 w-full shrink-0 overflow-hidden rounded-t-xl">
                  <img
                    src={valeur.image}
                    alt=""
                    className="absolute inset-0 size-full max-w-none object-cover transition-transform duration-500 ease-out group-hover/carte:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center gap-4 p-4">
                  <h3 className="typo-h3 text-marron-700 transition-colors duration-300 ease-out group-hover/carte:text-vert-600">
                    {valeur.title}
                  </h3>
                  <p className="typo-small text-marron-500">{valeur.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Processus() {
  return (
    <section className="bg-ivoire-200">
      <div className="page flex items-center py-16 lg:min-h-[520px]">
        <div className="flex w-full flex-col items-start gap-10">
          <div data-reveal className="flex w-full max-w-[829px] flex-col gap-3">
            <p className="typo-eyebrow text-or-700">Processus de fabrication</p>
            <div className="flex flex-col items-end gap-6">
              <h2 className="w-full typo-h2 text-vert-500">De la fibre brute au panier fini : l&apos;art du geste</h2>
              <p className="w-full typo-body text-marron-700">
                Chaque modèle qui quitte notre atelier passe par quatre étapes clés, entièrement maîtrisées à la main.
              </p>
            </div>
          </div>
          <ol data-reveal-group className="grid w-full grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
            {etapes.map((etape) => (
              <li key={etape.number} className="flex flex-col gap-6">
                <p className="typo-h2 text-vert-300">{etape.number}</p>
                <div className="flex flex-col gap-4">
                  <h3 className="typo-h4 text-terracota-500">{etape.title}</h3>
                  <p className="typo-small text-marron-700">{etape.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

export default function APropos() {
  return (
    <>
      <PageHero image={heroAPropos} crop={{ left: 0, top: -82.96, width: 100, height: 246.18 }}>
        <p className="w-full typo-eyebrow">L&apos;atelier Sobiky</p>
        <div className="flex w-full flex-col gap-5">
          <h1 className="typo-h1">
            L&apos;histoire d&apos;un atelier de vannerie malgache, entre héritage et exigence
          </h1>
          <p className="typo-lead">
            Ancré à Madagascar, Sobiky façonne à la main des paniers en fibres naturelles pour les marques, boutiques et
            professionnels en quête d&apos;authenticité.
          </p>
        </div>
      </PageHero>
      <Historique />
      <Valeurs />
      <Processus />
      <ContactCta image={contactCtaAPropos} crop={{ left: 0, top: -0.07, width: 100, height: 126.68 }}>
        <div className="flex flex-col items-start gap-10">
          <h2 className="w-full typo-h2 text-ivoire-50">Découvrez le fruit de notre savoir-faire</h2>
          <div className="flex flex-wrap items-start gap-3">
            <Button to="/catalogue" variant="ivoire">
              Explorer le catalogue
            </Button>
            <Button to="/contact" variant="outline-ivoire">
              Demander un devis
            </Button>
          </div>
        </div>
      </ContactCta>
    </>
  )
}
