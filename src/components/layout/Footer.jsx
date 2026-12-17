import { Link } from 'react-router'
import LigneIcone from '../ui/LigneIcone'
import { contact, reseaux } from '../../data/site'
import logoFooter from '../../assets/icons/logo-horizontal-footer.svg'
import mapPin from '../../assets/icons/map-pin.svg'
import mail from '../../assets/icons/mail.svg'
import phone from '../../assets/icons/phone.svg'
import clock from '../../assets/icons/clock.svg'
import linkedin from '../../assets/icons/linkedin.svg'
import facebook from '../../assets/icons/facebook.svg'
import instagram from '../../assets/icons/instagram.svg'
import lineFooter from '../../assets/icons/line-footer.svg'

const navigation = [
  { to: '/', label: 'Accueil' },
  { to: '/a-propos', label: "L'Atelier" },
  { to: '/catalogue', label: 'Catalogue' },
  { to: '/blog', label: 'Le Journal' },
  { to: '/contact', label: 'Contact & Devis' },
]

const atelier = [
  { icon: mapPin, label: contact.ville },
  { icon: mail, label: contact.email, href: `mailto:${contact.email}` },
  { icon: phone, label: contact.telephone },
  { icon: clock, label: contact.horaires },
]

const socials = [
  { icon: linkedin, label: reseaux.linkedin.label, href: reseaux.linkedin.url },
  { icon: facebook, label: reseaux.facebook.label, href: reseaux.facebook.url },
  { icon: instagram, label: reseaux.instagram.label, href: reseaux.instagram.url, inset: true },
]

const lien = 'transition-colors duration-300 ease-out hover:text-or-500'

function FooterTitle({ children }) {
  return <p className="typo-eyebrow text-or-500">{children}</p>
}

export default function Footer() {
  return (
    <footer data-fond-fonce className="bg-marron-600">
      <div className="page">
        {/* À 1920 px : bloc logo 405 px, 162 px d'écart, colonnes réparties (≈ 242 px entre elles). */}
        <div className="flex flex-col gap-12 py-16 xl:h-[394px] xl:flex-row xl:items-center xl:gap-[clamp(40px,8.4375vw,162px)] xl:py-0 xl:pt-[15px]">
          <div className="flex w-full max-w-[405px] shrink-0 flex-col items-center gap-6 self-center xl:self-auto">
            <Link to="/" className="flex w-full justify-center px-[31px]" aria-label="Sobiky, accueil">
              <span className="relative block aspect-[343/96.889] w-full max-w-[342.99px]">
                <img src={logoFooter} alt="Sobiky" className="absolute inset-0 block size-full" />
              </span>
            </Link>
            <p className="typo-small text-center text-white">
              Atelier de fabrication artisanale de paniers en fibres naturelles à Madagascar. Vannerie sur-mesure en
              aravola, raphia, penjy, rabane et sisal pour marques et professionnels.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 xl:flex xl:min-w-0 xl:flex-1 xl:items-start xl:justify-between">
            <div className="flex flex-col gap-5 xl:w-[161px]">
              <FooterTitle>Navigation</FooterTitle>
              <ul className="flex flex-col gap-6">
                {navigation.map((item) => (
                  <li key={item.to} className="flex">
                    <Link to={item.to} className={`typo-small whitespace-nowrap text-ivoire-200 ${lien}`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex min-w-0 flex-col gap-5 xl:w-[262px]">
              <FooterTitle>L&apos;Atelier</FooterTitle>
              <div className="flex max-w-[253px] flex-col gap-6">
                {atelier.map((item) => (
                  <LigneIcone key={item.label} {...item} className="text-ivoire-200" hover="hover:text-or-500" />
                ))}
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-5 xl:w-[207px]">
              <FooterTitle>Suivez-nous</FooterTitle>
              <div className="flex flex-col gap-6">
                {socials.map((item) => (
                  <LigneIcone
                    key={item.label + item.icon}
                    {...item}
                    className="text-ivoire-200"
                    hover="hover:text-or-500"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div>
          <img src={lineFooter} alt="" className="block h-px w-full" />
          <div className="flex flex-col items-center justify-between gap-3 py-5 text-center typo-caption text-or-500 *:text-trim sm:flex-row sm:text-left xl:px-[clamp(0px,5.2vw,100px)]">
            <p>© 2026 Sobiky. Tous droits réservés.</p>
            <p>
              <Link to="/mentions-legales" className="transition-colors duration-300 hover:text-ivoire-200">
                Mentions légales
              </Link>
              {' • '}
              <Link to="/confidentialite" className="transition-colors duration-300 hover:text-ivoire-200">
                Politique de confidentialité
              </Link>
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
