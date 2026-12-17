import { Link } from 'react-router'
import Badge from './Badge'
import { ArrowLink } from './Button'
import cardDivider from '../../assets/icons/card-divider.svg'

/**
 * Carte modèle du catalogue (composant Figma « Cards », états Default et Hover).
 * Toute la carte est cliquable grâce au lien étiré du titre.
 * Sans `price`, la carte affiche « Tarif sur devis » comme dans la page Catalogue.
 * `photo` : hauteur maximale de la photo (celle de la maquette à 1920 px). Sur une carte étroite, les
 * proportions 1 / 1,15 prennent le relais pour que le panier reste entier.
 */
export default function ProductCard({ product, divider = cardDivider, photo = 'max-h-[368.5px]' }) {
  const to = `/catalogue/${product.slug}`
  return (
    <article className="group/carte carte-survol relative flex min-w-0 flex-1 flex-col gap-4 overflow-clip rounded-2xl border border-ivoire-300 bg-ivoire-50 p-4">
      <div className={`relative aspect-[1/1.15] w-full shrink-0 overflow-hidden rounded-xl ${photo}`}>
        <img
          src={product.image}
          alt={product.name}
          className="absolute inset-0 size-full max-w-none object-cover transition-transform duration-500 ease-out group-hover/carte:scale-105"
        />
      </div>
      <div className="flex w-full items-center justify-between">
        <Badge>{product.category}</Badge>
        <p className="typo-caption whitespace-nowrap text-marron-500">{product.reference}</p>
      </div>
      <h3 className="min-h-16 w-full typo-h2 text-marron-700 transition-colors duration-300 ease-out group-hover/carte:text-vert-600">
        <Link to={to} className="after:absolute after:inset-0">
          {product.name}
        </Link>
      </h3>
      <p className="min-h-8 w-full typo-small whitespace-pre-line text-marron-500">{product.sizes}</p>
      <img src={divider} alt="" className="mt-auto block h-auto w-full" />
      <div className="flex h-12 w-full items-center justify-between">
        {product.price ? (
          <div className="flex shrink-0 flex-col items-start gap-2 whitespace-pre">
            <p className="typo-caption text-marron-600">A partir de</p>
            <p className="typo-h3 text-vert-600">{product.price}</p>
          </div>
        ) : (
          <div className="flex shrink-0 flex-col items-start">
            <p className="typo-h4 whitespace-nowrap text-vert-600">Tarif sur devis</p>
          </div>
        )}
        <ArrowLink to={to} aria-label={`Détails : ${product.name}`} className="gap-2 py-3 pl-2 2xl:px-6">
          Détails
        </ArrowLink>
      </div>
    </article>
  )
}
