import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { Link } from 'react-router'
import Badge from '../components/ui/Badge'
import { ArrowLink } from '../components/ui/Button'
import AucunResultat from '../components/ui/AucunResultat'
import BlogCard from '../components/ui/BlogCard'
import Breadcrumb from '../components/ui/Breadcrumb'
import GrilleAnimee from '../components/ui/GrilleAnimee'
import { Pagination, Pastilles, SearchField } from '../components/ui/Filters'
import PageHero from '../components/sections/PageHero'
import CtaDecouvrirModeles from '../components/sections/CtaDecouvrirModeles'
import { ARTICLES_PAR_PAGE, articlesDemo, categories, featuredArticle, otherArticles } from '../data/articles'
import { useFiltres } from '../hooks/useFiltres'
import { ressort, ressortAmple, sortie } from '../mouvement'
import { correspond } from '../utils/texte'
import heroBlog from '../assets/images/hero-blog.webp'

/** Article mis en avant. Comme pour les cartes, le lien étiré du titre rend toute la zone cliquable. */
function ArticleALaUne({ ref, article }) {
  const to = `/blog/${article.slug}`
  return (
    <m.article
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      exit={{ opacity: 0, transition: sortie }}
      transition={ressortAmple}
      className="group/carte relative mt-[43px] flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between"
    >
      <div className="relative aspect-[830/481] w-full min-w-0 overflow-hidden rounded-2xl transition-shadow duration-300 ease-out group-hover/carte:shadow-carte lg:flex-[0_1_830px]">
        <img
          src={article.image}
          alt=""
          className="absolute inset-0 size-full max-w-none object-cover transition-transform duration-500 ease-out group-hover/carte:scale-[1.03]"
        />
      </div>
      <div className="flex w-full min-w-0 flex-col items-start gap-10 lg:flex-[0_1_688px]">
        <div className="flex w-full flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge className="min-w-[85px] justify-center">{article.date}</Badge>
            <Badge className="min-w-[85px] justify-center">{article.category}</Badge>
            <Badge className="justify-center">{article.readingTime}</Badge>
          </div>
          <div className="flex w-full flex-col items-end gap-6">
            <h2 className="w-full typo-h2 text-terracota-500 transition-colors duration-300 group-hover/carte:text-terracota-600">
              <Link to={to} className="after:absolute after:inset-0">
                {article.title}
              </Link>
            </h2>
            <p className="w-full typo-body text-marron-600">{article.excerpt}</p>
          </div>
        </div>
        <ArrowLink to={to} aria-label={`Lire l'article : ${article.title}`} className="gap-[10px] py-3 pr-6">
          Lire l&apos;article
        </ArrowLink>
      </div>
    </m.article>
  )
}

export default function Blog() {
  const { hautDeListe, filtre, recherche, page, sens, filtrer, rechercher, allerPage, effacer } =
    useFiltres('categorie')

  const filtrage = Boolean(filtre || recherche.trim())
  const categorie = categories.find(({ value }) => value === filtre)?.label
  const retenu = (article) =>
    (!filtre || article.category === categorie) &&
    correspond(recherche.trim(), article.title, article.category, article.excerpt)

  const uneVisible = !filtrage || retenu(featuredArticle)
  const autres = filtrage ? otherArticles.filter(retenu) : articlesDemo
  const pages = Math.max(1, Math.ceil(autres.length / ARTICLES_PAR_PAGE))
  const pageActuelle = Math.min(page, pages)
  const visibles = autres.slice((pageActuelle - 1) * ARTICLES_PAR_PAGE, pageActuelle * ARTICLES_PAR_PAGE)

  return (
    <>
      <PageHero image={heroBlog} overlay="bg-[#332315b3]">
        <p className="w-full typo-eyebrow">Le journal de l&apos;atelier</p>
        <div className="flex w-full flex-col gap-5">
          <h1 className="typo-h1">Coulisses, matières et savoir-faire de la vannerie malgache</h1>
          <p className="typo-lead">
            Découvrez la vie de notre atelier à Madagascar : secrets des fibres naturelles, étapes de fabrication
            artisanale, conseils d&apos;entretien et actualités de nos artisans vanniers.
          </p>
        </div>
      </PageHero>

      <section className="bg-ivoire-50">
        {/* À 1920 px : fil d'Ariane à 69 px, filtres à 101 px, article à la une à 184 px, autres articles à 770 px. */}
        <div className="page relative pt-[69px] pb-[69px]">
          <Breadcrumb items={[{ label: 'Accueil', to: '/' }, { label: 'Blog' }]} />

          <div className="mt-[22px] flex w-full flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <Pastilles label="Filtrer par catégorie" options={categories} value={filtre} onChange={filtrer} />
            <SearchField value={recherche} onChange={rechercher} placeholder="Rechercher un article" />
          </div>

          <AnimatePresence mode="popLayout">
            {uneVisible && <ArticleALaUne key="une" article={featuredArticle} />}
          </AnimatePresence>

          {/* Quand l'article à la une disparaît, la liste remonte à sa place. */}
          <m.div layout="position" transition={ressort}>
            {visibles.length > 0 && (
              <h2
                ref={hautDeListe}
                className={`scroll-mt-10 typo-h4 text-terracota-500 ${uneVisible ? 'mt-[105px]' : 'mt-[43px]'}`}
              >
                {uneVisible ? 'Autres articles' : `${visibles.length} article${visibles.length > 1 ? 's' : ''}`}
              </h2>
            )}
            <div data-reveal className={visibles.length > 0 ? 'mt-7' : 'mt-[43px]'}>
              <GrilleAnimee
                items={visibles}
                getKey={({ slug }) => slug}
                vue={`page-${pageActuelle}`}
                sens={sens}
                className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4"
                renderItem={(article) => <BlogCard article={article} />}
                vide={
                  !uneVisible && (
                    <AucunResultat
                      titre="Aucun article ne correspond"
                      texte="Essayez une autre catégorie ou un autre mot."
                      action="Voir tous les articles"
                      onEffacer={effacer}
                    />
                  )
                }
              />
            </div>
          </m.div>

          {pages > 1 && (
            <div className="mt-7 flex justify-center">
              <Pagination pages={pages} current={pageActuelle} onChange={allerPage} />
            </div>
          )}
        </div>
      </section>

      <CtaDecouvrirModeles />
    </>
  )
}
