import Button, { ArrowLink } from '../components/ui/Button'
import Carousel from '../components/ui/Carousel'
import CroppedImage from '../components/ui/CroppedImage'
import FondParallaxe from '../components/ui/FondParallaxe'
import ProductCard from '../components/ui/ProductCard'
import BlogCard from '../components/ui/BlogCard'
import ContactCta from '../components/sections/ContactCta'
import { featuredProducts } from '../data/products'
import { latestArticles } from '../data/articles'
import heroAccueil from '../assets/images/hero-accueil.webp'
import atelierArtisane from '../assets/images/atelier-artisane.webp'
import contactCta from '../assets/images/contact-cta.webp'
import lineResume from '../assets/icons/line-resume.svg'

const engagements = [
  {
    number: '01',
    title: 'Fibres 100 % naturelles',
    text: 'Une sélection rigoureuse de matières brutes locales, tressées à la main pour offrir authenticité, souplesse et durabilité.',
  },
  {
    number: '02',
    title: 'Production modulable & sur-mesure',
    text: 'Des commandes adaptées à vos volumes, déclinées en tailles (PM, MM, GM) avec personnalisation des teintes, anses en cuir et finitions.',
  },
  {
    number: '03',
    title: 'Ancrage local & impact social',
    text: "Une fabrication 100 % réalisée à Madagascar, soutenant l'emploi local et la transmission du savoir-faire des artisans vanniers.",
  },
]

function Hero() {
  return (
    <section data-fond-fonce className="relative overflow-hidden lg:h-[clamp(600px,41.667vw,800px)]">
      <FondParallaxe>
        <CroppedImage
          src={heroAccueil}
          frame={[1920, 800]}
          crop={{ left: 0.01, top: -22.05, width: 122.28, height: 135.27 }}
        />
      </FondParallaxe>
      <div className="absolute inset-0 bg-linear-to-l from-[#8f776100] to-[#332315bf] to-[80.288%]" />
      <div className="page relative flex h-full items-center pt-[136px] pb-20 lg:py-0">
        <div data-reveal-group className="flex w-full max-w-[916px] flex-col items-start gap-10">
          <div className="flex w-full flex-col items-end gap-6 text-ivoire-50">
            <h1 className="w-full typo-display">
              Votre atelier partenaire pour la fabrication de paniers en fibres naturelles
            </h1>
            <p className="w-full typo-intro">
              De la récolte du raphia au tressage sur-mesure, Sobiky conçoit et fabrique des paniers artisanaux
              malgaches en aravola, penjy, rabane et sisal pensés pour les marques, boutiques et professionnels.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button to="/catalogue" variant="vert">
              Découvrir le catalogue
            </Button>
            <Button to="/contact" variant="outline-ivoire">
              Demander un devis
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ResumeAtelier() {
  return (
    <section className="bg-ivoire-200">
      <div className="page flex flex-col items-center justify-between gap-12 py-[clamp(56px,5vw,96px)] lg:flex-row">
        <div data-reveal-group className="flex w-full min-w-0 flex-col items-start gap-14 lg:flex-[0_1_689px]">
          <div className="flex w-full flex-col items-start gap-10">
            <div className="flex w-full flex-col gap-3">
              <p className="typo-eyebrow text-terracota-500">L&apos;atelier Sobiky</p>
              <div className="flex w-full flex-col gap-5">
                <h2 className="typo-h1 text-vert-500">
                  Un savoir-faire artisanal malgache au service de vos collections
                </h2>
                <p className="typo-lead text-marron-700">
                  Ancré à Madagascar, Sobiky est un atelier de fabrication spécialisé dans la vannerie et la confection
                  de paniers en fibres végétales. Né d&apos;un héritage familial et d&apos;un attachement profond à
                  l&apos;Art Malagasy, notre atelier perpétue des techniques de tressage traditionnelles tout en
                  répondant aux standards de finition actuels.
                </p>
              </div>
            </div>
            <img src={lineResume} alt="" className="block h-px w-full max-w-[543px]" />
            <ul data-reveal-group className="flex w-full max-w-[608px] flex-col gap-8">
              {engagements.map((item) => (
                <li key={item.number} className="flex items-start gap-5">
                  <p className="typo-h2 whitespace-nowrap text-vert-300">{item.number}</p>
                  <div className="flex min-w-0 flex-1 flex-col gap-3">
                    <h3 className="typo-h4 text-terracota-500">{item.title}</h3>
                    <p className="typo-small text-marron-700">{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <ArrowLink to="/a-propos" className="gap-[10px] py-3 pr-6">
            Découvrir notre histoire
          </ArrowLink>
        </div>
        <div
          data-reveal
          className="relative aspect-[830/760] w-full overflow-hidden rounded-[20px] lg:flex-[0_1_830px]"
        >
          <CroppedImage
            src={atelierArtisane}
            alt="Artisane de l'atelier Sobiky en train de tresser"
            frame={[830, 760]}
            crop={{ left: -12.33, top: -0.06, width: 135.16, height: 100 }}
          />
        </div>
      </div>
    </section>
  )
}

function Realisations() {
  return (
    <section className="bg-ivoire-50">
      {/* pb : dans Figma la section Blog recouvre les 64 derniers px (120 − 64 = 56). */}
      <div className="page flex flex-col gap-12 pt-[clamp(64px,6.25vw,120px)] pb-14">
        <div data-reveal-group className="flex flex-col items-center gap-3 text-center">
          <p className="w-full typo-eyebrow text-terracota-500">Nos réalisations</p>
          <div className="flex w-full flex-col items-center gap-5">
            <h2 className="w-full typo-h1 text-vert-500">Un aperçu de notre savoir-faire en vannerie</h2>
            <p className="w-full max-w-[1112px] typo-lead text-marron-700">
              Découvrez une sélection de nos modèles phares façonnés à la main. Chaque panier est entièrement
              personnalisable tailles, teintes, anses en cuir et finitions pour s&apos;adapter à l&apos;univers de votre
              marque.
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center gap-8">
          <Carousel
            label="Nos modèles phares"
            items={featuredProducts}
            getKey={({ slug }) => slug}
            colonnes="[--colonnes:1.15] md:[--colonnes:2] lg:[--colonnes:3]"
            espace={32}
            renderItem={(product) => <ProductCard product={product} />}
          />
          <Button to="/catalogue" variant="outline-vert">
            Voir tout le catalogue
          </Button>
        </div>
      </div>
    </section>
  )
}

function BlogApercu() {
  return (
    <section className="bg-ivoire-200">
      <div className="page flex flex-col items-start justify-between gap-12 py-[clamp(56px,5vw,96px)] 2xl:flex-row 2xl:items-center">
        <div data-reveal-group className="flex w-full flex-col items-start gap-10 2xl:w-[405px] 2xl:shrink-0">
          <div className="flex w-full flex-col gap-3">
            <p className="typo-eyebrow text-terracota-500">Le journal de l&apos;atelier</p>
            <div className="flex w-full flex-col gap-5">
              <h2 className="typo-h1 tracking-[-0.48px] text-vert-500">Dans les coulisses de la vannerie malgache</h2>
              <p className="max-w-[640px] typo-lead text-marron-700 2xl:max-w-[394px]">
                Plongez au cœur de notre atelier à Madagascar : découverte des fibres naturelles, étapes de tressage,
                conseils d&apos;entretien et actualités de nos artisans.
              </p>
            </div>
          </div>
          <Button to="/blog" variant="outline-vert">
            Voir tous les articles
          </Button>
        </div>
        <div className="w-full min-w-0 2xl:flex-[0_1_1255px] 2xl:px-4">
          <Carousel
            label="Derniers articles"
            items={latestArticles}
            getKey={({ slug }) => slug}
            colonnes="[--colonnes:1.1] md:[--colonnes:2] lg:[--colonnes:3]"
            espace={24}
            renderItem={(article) => <BlogCard article={article} />}
          />
        </div>
      </div>
    </section>
  )
}

export default function Accueil() {
  return (
    <>
      <Hero />
      <ResumeAtelier />
      <Realisations />
      <BlogApercu />
      <ContactCta image={contactCta} crop={{ left: -13.01, top: -39.69, width: 126.02, height: 163 }}>
        <div className="flex flex-col items-start gap-10">
          <div className="flex w-full flex-col gap-3">
            <p className="typo-eyebrow text-or-500">Parlons de votre projet</p>
            <div className="flex w-full flex-col items-end gap-5 text-ivoire-50">
              <h2 className="w-full typo-h1">Un projet de collection ou une commande sur-mesure ?</h2>
              <p className="w-full max-w-[687px] typo-lead">
                Que vous soyez une boutique, une marque ou un décorateur, notre atelier à Madagascar vous accompagne
                dans la fabrication de vos paniers en fibres naturelles. Partagez-nous vos besoins (modèles, quantités,
                finitions) pour recevoir un devis personnalisé.
              </p>
            </div>
          </div>
          <Button to="/contact" variant="ivoire">
            Demander un devis
          </Button>
        </div>
      </ContactCta>
    </>
  )
}
