import PageHero from '../components/sections/PageHero'
import FormulaireDevis from '../components/sections/FormulaireDevis'
import LigneIcone from '../components/ui/LigneIcone'
import { contact, reseaux } from '../data/site'
import heroContact from '../assets/images/hero-contact.webp'
import mapPin from '../assets/icons/marron/map-pin.svg'
import mail from '../assets/icons/marron/mail.svg'
import phone from '../assets/icons/marron/phone.svg'
import clock from '../assets/icons/marron/clock.svg'
import linkedin from '../assets/icons/marron/linkedin.svg'
import facebook from '../assets/icons/marron/facebook.svg'
import instagram from '../assets/icons/marron/instagram.svg'

const coordonnees = [
  [
    { icon: mapPin, label: contact.ville },
    { icon: mail, label: contact.email, href: `mailto:${contact.email}` },
    { icon: phone, label: contact.telephone },
    { icon: clock, label: contact.horaires },
  ],
  [
    { icon: linkedin, label: reseaux.linkedin.label, href: reseaux.linkedin.url },
    { icon: facebook, label: reseaux.facebook.label, href: reseaux.facebook.url },
    { icon: instagram, label: reseaux.instagram.label, href: reseaux.instagram.url, inset: true },
  ],
]

const etapes = [
  { number: '01', title: 'Étude de votre besoin', text: 'Analyse de vos modèles, formats, finitions et quantités.' },
  {
    number: '02',
    title: 'Devis & échantillonnage (si besoin)',
    text: 'Proposition tarifaire détaillée, réalisation et validation des prototypes si nécessaire avant lancement de la série.',
  },
  {
    number: '03',
    title: 'Production & suivi',
    text: 'Fabrication à la main dans notre atelier avec contrôle qualité à chaque étape.',
  },
]

function Informations() {
  return (
    <div data-reveal-group className="flex w-full min-w-0 flex-col items-start gap-14 xl:flex-[0_1_688px] xl:gap-20">
      <div className="flex w-full max-w-[546px] flex-col gap-3">
        <p className="typo-eyebrow text-terracota-500">L&apos;atelier Sobiky</p>
        <div className="flex flex-col gap-6">
          <h2 className="typo-h3 text-vert-500">Un échange direct avec nos équipes</h2>
          <div className="grid grid-cols-1 gap-x-5 gap-y-4 sm:grid-cols-[repeat(2,minmax(0,263px))]">
            {coordonnees.map((colonne, index) => (
              <div key={index} className="flex min-w-0 flex-col gap-4">
                {colonne.map((item) => (
                  <LigneIcone key={item.label + item.icon} {...item} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="flex w-full flex-col gap-6">
        <h2 className="typo-h3 text-vert-500">Comment se déroule une commande ?</h2>
        <ol className="flex flex-col gap-8">
          {etapes.map((etape) => (
            <li key={etape.number} className="flex flex-col gap-4">
              <p className="typo-h2 text-vert-300">{etape.number}</p>
              <div className="flex flex-col gap-3">
                <h3 className="typo-h4 text-terracota-500">{etape.title}</h3>
                <p className="typo-body text-marron-600">{etape.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export default function Contact() {
  return (
    <>
      <PageHero
        image={heroContact}
        crop={{ left: 0, top: -151.09, width: 100, height: 377.63 }}
        overlay="bg-[#332315b3]"
        height="lg:h-[339px]"
        frameHeight={339}
        contentClassName="max-w-[1103px] lg:translate-y-[19.5px]"
      >
        <p className="w-full typo-eyebrow">Contact &amp; devis</p>
        <div className="flex w-full flex-col items-start gap-5">
          <h1 className="w-full typo-h1">Parlons de votre projet de vannerie sur-mesure</h1>
          <p className="w-full max-w-[972px] typo-lead">
            Une demande de devis sur un modèle du catalogue, une création exclusive ou un partenariat B2B ?
          </p>
        </div>
      </PageHero>

      {/* Dans Figma, cette section recouvre les 72 premiers px du footer (d'où le -mb et le z-10). */}
      <section className="relative z-10 -mb-[72px] bg-ivoire-100">
        <div className="page flex flex-col gap-16 py-[72px] xl:min-h-[964px] xl:flex-row xl:items-center xl:justify-between">
          <Informations />
          <FormulaireDevis />
        </div>
      </section>
    </>
  )
}
