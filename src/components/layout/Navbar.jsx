import { useEffect, useState } from 'react'
import { AnimatePresence, stagger } from 'motion/react'
import * as m from 'motion/react-m'
import { Link, NavLink, useLocation } from 'react-router'
import Button from '../ui/Button'
import { ressort, ressortVif, sortie } from '../../mouvement'
import logoIvoire from '../../assets/icons/logo-horizontal-ivoire.svg'
import logoVert from '../../assets/icons/logo-horizontal-vert.svg'
import navbarBg from '../../assets/images/navbar-bg.png'

const links = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/a-propos', label: 'À propos' },
  { to: '/catalogue', label: 'Catalogue' },
  { to: '/blog', label: 'Blog' },
]

// Pages qui s'ouvrent sur une photo : le menu y est clair (surface « Dark » dans Figma).
const pagesAvecPhoto = ['/', '/a-propos', '/catalogue', '/blog', '/contact']

const tones = {
  dark: {
    active: 'text-or-500',
    trait: 'bg-or-500',
    idle: 'text-ivoire-200 hover:text-ivoire-50',
    burger: 'bg-ivoire-200',
    panel: 'bg-marron-600',
    panelLink: 'text-ivoire-200',
    panelActive: 'text-or-500',
  },
  // Sur fond ivoire (surface « Light » : fiche produit, article, pages de texte).
  light: {
    active: 'text-vert-800',
    trait: 'bg-terracota-500',
    idle: 'text-marron-600 hover:text-vert-600',
    burger: 'bg-marron-600',
    panel: 'bg-ivoire-50 border-y border-ivoire-300',
    panelLink: 'text-marron-600',
    panelActive: 'text-terracota-500',
  },
}

const menu = {
  ferme: { opacity: 0, y: -8, transition: sortie },
  ouvert: { opacity: 1, y: 0, transition: { ...ressortVif, delayChildren: stagger(0.03) } },
}
const ligne = { ferme: { opacity: 0, y: -6 }, ouvert: { opacity: 1, y: 0 } }

/**
 * Barre de navigation (120 px de haut sur grand écran), commune à toutes les pages et posée par-dessus leur contenu.
 * Sous 1024 px, les liens passent dans un menu déroulant.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const tone = pagesAvecPhoto.includes(pathname.replace(/(.)\/$/, '$1')) ? 'dark' : 'light'
  const t = tones[tone]
  const close = () => setOpen(false)

  useEffect(() => {
    if (!open) return
    const echap = (event) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', echap)
    return () => document.removeEventListener('keydown', echap)
  }, [open])

  return (
    <header data-fond-fonce={tone === 'dark' || undefined} className="absolute inset-x-0 top-0 z-30 h-20 lg:h-[120px]">
      <img
        src={navbarBg}
        alt=""
        className={`pointer-events-none absolute inset-0 size-full object-cover transition-opacity duration-300 ${tone === 'dark' ? 'opacity-100' : 'opacity-0'}`}
      />
      <div className="page relative flex h-full items-center justify-between lg:pb-3">
        <div className="flex items-center gap-6 xl:gap-[33px]">
          <Link
            to="/"
            onClick={close}
            className="flex h-16 w-[150px] shrink-0 items-center justify-center overflow-clip px-4 py-3 lg:w-[181px]"
            aria-label="Sobiky, accueil"
          >
            <span className="relative block aspect-[177/50] w-full">
              {[
                [logoIvoire, 'dark'],
                [logoVert, 'light'],
              ].map(([logo, pour]) => (
                <img
                  key={pour}
                  src={logo}
                  alt=""
                  className={`absolute inset-0 block size-full transition-opacity duration-300 ${tone === pour ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
            </span>
          </Link>
          <nav className="hidden items-center gap-6 lg:flex xl:gap-10">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `relative flex h-10 items-center justify-center px-2 py-1 typo-lead whitespace-nowrap transition-colors duration-300 ease-out ${isActive ? t.active : t.idle}`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="text-trim">{link.label}</span>
                    {isActive && (
                      <m.span
                        layoutId="menu-actif"
                        transition={ressort}
                        className={`absolute inset-x-0 bottom-0 h-0.5 transition-colors duration-300 ${t.trait}`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden lg:block">
          <Button to="/contact" variant="terracota" icon>
            Contactez-nous
          </Button>
        </div>

        <button
          type="button"
          className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <m.span
            initial={false}
            animate={open ? { y: 8, rotate: 45 } : { y: 0, rotate: 0 }}
            transition={ressortVif}
            className={`block h-0.5 w-6 rounded ${t.burger}`}
          />
          <m.span
            initial={false}
            animate={{ opacity: open ? 0 : 1 }}
            transition={sortie}
            className={`block h-0.5 w-6 rounded ${t.burger}`}
          />
          <m.span
            initial={false}
            animate={open ? { y: -8, rotate: -45 } : { y: 0, rotate: 0 }}
            transition={ressortVif}
            className={`block h-0.5 w-6 rounded ${t.burger}`}
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            key="menu"
            id="menu-mobile"
            variants={menu}
            initial="ferme"
            animate="ouvert"
            exit="ferme"
            className={`absolute inset-x-0 top-full lg:hidden ${t.panel}`}
          >
            <nav className="page flex flex-col gap-1 py-4">
              {links.map((link) => (
                <m.div key={link.to} variants={ligne} className="flex flex-col">
                  <NavLink
                    to={link.to}
                    end={link.end}
                    onClick={close}
                    className={({ isActive }) => `py-3 typo-lead ${isActive ? t.panelActive : t.panelLink}`}
                  >
                    {link.label}
                  </NavLink>
                </m.div>
              ))}
              <m.div variants={ligne} className="pt-3">
                <Button to="/contact" variant="terracota" icon onClick={close}>
                  Contactez-nous
                </Button>
              </m.div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
