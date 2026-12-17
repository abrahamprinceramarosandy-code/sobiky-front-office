import { Link } from 'react-router'
import MaskIcon from './MaskIcon'
import sendIcon from '../../assets/icons/send-ivoire-50.svg'
import arrowRight from '../../assets/icons/arrow-right-vert.svg'

// États Default / Hover / Clicked du composant Figma « Button ».
const variants = {
  vert: 'bg-vert-500 text-ivoire-50 hover:bg-vert-600 active:bg-vert-800 active:text-ivoire-200',
  terracota: 'bg-terracota-500 text-ivoire-50 hover:bg-terracota-600 active:bg-terracota-800 active:text-ivoire-200',
  ivoire: 'bg-ivoire-200 text-marron-700 hover:bg-ivoire-50 active:bg-ivoire-300 active:text-marron-800',
  'outline-ivoire':
    'border-2 border-ivoire-200 text-ivoire-200 hover:border-ivoire-50 hover:bg-ivoire-200/15 hover:text-ivoire-50 active:bg-ivoire-200/25',
  'outline-vert':
    'border-2 border-vert-500 text-vert-600 hover:border-vert-600 hover:bg-vert-100 hover:text-vert-800 active:border-vert-500 active:bg-vert-500 active:text-ivoire-50',
}

function Action({ to, href, className, children, ...props }) {
  if (to) {
    return (
      <Link to={to} className={className} {...props}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={className} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={className} {...props}>
      {children}
    </button>
  )
}

/** Bouton pilule de la maquette. `icon` : true pour l'avion en papier, ou le chemin d'une autre icône. */
export default function Button({ variant = 'vert', icon = false, className = '', children, ...props }) {
  return (
    <Action
      className={`inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-[10px] rounded-full px-6 py-3 typo-button whitespace-nowrap transition-[background-color,border-color,color,scale] duration-300 ease-out active:scale-[0.98] active:duration-75 disabled:pointer-events-none disabled:bg-gris-200 disabled:text-gris-500 ${variants[variant]} ${className}`}
      {...props}
    >
      {icon && <MaskIcon src={icon === true ? sendIcon : icon} />}
      <span className="text-trim">{children}</span>
    </Action>
  )
}

const arrowTones = {
  vert: 'text-vert-600 hover:text-vert-800 active:bg-vert-100 group-hover/carte:text-vert-800',
  ivoire: 'text-ivoire-200 hover:text-ivoire-50 active:bg-ivoire-200/15 active:text-ivoire-300',
}

/**
 * Lien texte suivi d'une flèche (bouton « Tertiary » de la maquette) : souligné au survol.
 * Dans une carte (`group/carte`), il réagit au survol de toute la carte.
 */
export function ArrowLink({ tone = 'vert', className = '', children, ...props }) {
  return (
    <Action
      className={`group/lien relative inline-flex h-12 cursor-pointer items-center typo-button whitespace-nowrap transition-colors duration-300 ease-out after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 after:ease-out group-hover/carte:after:scale-x-100 hover:after:scale-x-100 ${arrowTones[tone]} ${className}`}
      {...props}
    >
      <span className="text-trim">{children}</span>
      <MaskIcon
        src={arrowRight}
        className="size-6 transition-transform duration-300 ease-out group-hover/carte:translate-x-1 group-hover/lien:translate-x-1"
      />
    </Action>
  )
}
