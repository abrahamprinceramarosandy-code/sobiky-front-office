import { Link } from 'react-router'
import Badge from './Badge'
import { ArrowLink } from './Button'

/** Carte article du blog (composant Figma « Cards » version article, états Default et Hover). */
export default function BlogCard({ article, className = '' }) {
  const to = `/blog/${article.slug}`
  return (
    <article
      className={`group/carte carte-survol relative flex min-w-0 flex-1 flex-col justify-start gap-4 overflow-clip rounded-2xl border border-ivoire-300 bg-ivoire-50 ${className}`}
    >
      <div className="relative h-60 w-full shrink-0 overflow-hidden rounded-t-xl">
        <img
          src={article.image}
          alt=""
          className="absolute inset-0 size-full max-w-none object-cover transition-transform duration-500 ease-out group-hover/carte:scale-105"
        />
      </div>
      <div className="flex w-full flex-1 flex-col gap-4 p-4">
        <div className="flex w-full items-center justify-between">
          <Badge>{article.category}</Badge>
          <p className="typo-caption whitespace-nowrap text-marron-500">{article.date}</p>
        </div>
        <h3 className="typo-h2 text-marron-700 transition-colors duration-300 ease-out group-hover/carte:text-vert-600">
          <Link to={to} className="after:absolute after:inset-0">
            {article.title}
          </Link>
        </h3>
        <p className="w-full typo-small text-marron-500">{article.excerpt}</p>
        <div className="mt-auto flex h-12 w-full items-center justify-end">
          <ArrowLink to={to} aria-label={`Lire l'article : ${article.title}`} className="gap-2 py-3 pl-2 2xl:px-6">
            Lire l&apos;article
          </ArrowLink>
        </div>
      </div>
    </article>
  )
}
