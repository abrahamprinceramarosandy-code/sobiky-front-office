import { Navigate, useParams } from 'react-router'
import EspaceNavbar from '../components/layout/EspaceNavbar'
import Badge from '../components/ui/Badge'
import BlogCard from '../components/ui/BlogCard'
import Breadcrumb from '../components/ui/Breadcrumb'
import Button from '../components/ui/Button'
import Carousel from '../components/ui/Carousel'
import CtaDecouvrirModeles from '../components/sections/CtaDecouvrirModeles'
import { articles, categories, featuredArticle, trouverArticle } from '../data/articles'
import chevronLeftVert from '../assets/icons/chevron-left-vert.svg'

// Seul l'article « Collecte des bases de paniers » est rédigé dans la maquette. Les autres affichent leur
// introduction en attendant leur texte complet, qui viendra du Back-Office.
const pointsDeControle = [
  [
    { label: 'Régularité du tressage :', text: 'tension homogène des fibres et propreté des motifs.' },
    { label: 'Respect des dimensions :', text: 'contrôle du gabarit pour assurer la cohérence des séries.' },
  ],
  [
    {
      label: 'Séchage et souplesse :',
      text: "vérification de l'absence d'humidité pour garantir la durabilité du panier.",
    },
    { label: 'Tenue du fond :', text: 'stabilité de la base pour un maintien optimal une fois le panier terminé.' },
  ],
]

export default function Article() {
  const article = trouverArticle(useParams().slug)
  if (!article) return <Navigate to="/blog" replace />

  const redige = article === featuredArticle
  const categorie = categories.find(({ label }) => label === article.category)
  const autres = [...articles.slice(1), articles[0]].filter(({ slug }) => slug !== article.slug)

  return (
    <>
      <EspaceNavbar />
      <article className="bg-ivoire-50">
        {/* À 1920 px : fil d'Ariane à 72 px, texte à 154 px, photo à 147 px, points de contrôle à 719 px. */}
        <div className="page pt-[72px] pb-[72px]">
          <Breadcrumb
            items={[
              { label: 'Accueil', to: '/' },
              { label: 'Blog', to: '/blog' },
              { label: article.category, to: `/blog?categorie=${categorie.value}` },
            ]}
          />

          <div
            key={article.slug}
            data-reveal-group
            className="mt-[65px] flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between"
          >
            <div className="flex w-full min-w-0 flex-col items-start gap-10 lg:flex-[0_1_720px] lg:pt-[7px]">
              <div className="flex flex-wrap items-center gap-3">
                <Badge className="min-w-[85px] justify-center">{article.date}</Badge>
                <Badge className="min-w-[85px] justify-center">{article.category}</Badge>
                {article.readingTime && <Badge className="justify-center">{article.readingTime}</Badge>}
              </div>
              <div className="flex w-full flex-col items-start gap-12 lg:gap-[72px]">
                <div className="flex w-full flex-col gap-8">
                  <h1 className="typo-h1 text-vert-500">{article.title}</h1>
                  <p className="typo-lead text-marron-600">
                    {redige
                      ? "Chez Sobiky, la qualité d'un panier ne commence pas lors de la pose des anses en cuir. Elle se vérifie directement sur le terrain, au moment de la collecte des bases brutes auprès de nos artisans partenaires à Madagascar."
                      : article.excerpt}
                  </p>
                </div>
                {redige ? (
                  <section className="flex w-full max-w-[688px] flex-col gap-8">
                    <h2 className="typo-h3 text-terracota-500">Un lien direct avec nos artisans vanniers</h2>
                    <p className="typo-body text-marron-600">
                      Chaque semaine, notre équipe se rend directement à la rencontre des tresses et des communautés
                      partenaires. Cette proximité garantit des échanges justes, une meilleure coordination sur les
                      formats (PM, MM, GM) et un suivi fidèle des motifs demandés par nos clients.
                    </p>
                  </section>
                ) : (
                  <p className="typo-body text-marron-500 italic">L&apos;article complet sera bientôt en ligne.</p>
                )}
              </div>
            </div>

            <figure className="w-full min-w-0 lg:flex-[0_1_830px]">
              <div className="relative aspect-[830/481] w-full overflow-hidden rounded-2xl">
                <img
                  src={article.image}
                  alt={redige ? 'Bases de paniers tressées empilées lors de la collecte' : ''}
                  className="absolute inset-0 size-full max-w-none object-cover"
                />
              </div>
              {redige && (
                <figcaption className="mx-auto mt-[25px] max-w-[689px] text-center font-sans text-xs leading-4 text-trim text-marron-600 italic">
                  Collecte et vérification des bases de paniers tressées à la main auprès de nos artisans vanniers.
                </figcaption>
              )}
            </figure>
          </div>

          {redige && (
            <>
              <section data-reveal className="mt-[57px] flex w-full flex-col items-start gap-10 lg:gap-16">
                <div className="flex w-full max-w-[758px] flex-col gap-8">
                  <h2 className="typo-h3 text-terracota-500">Quatre points de contrôle dès la collecte</h2>
                  <p className="typo-body text-marron-600">
                    Avant d&apos;être acheminée vers notre atelier pour les finitions, chaque base empilée est vérifiée
                    à la main :
                  </p>
                </div>
                <div className="flex w-full flex-col gap-8 lg:flex-row lg:items-center lg:gap-5">
                  {pointsDeControle.map((colonne, index) => (
                    <ul key={index} className="flex w-full min-w-0 flex-col gap-8 lg:flex-[0_1_830px]">
                      {colonne.map((point) => (
                        <li key={point.label} className="typo-body text-marron-600">
                          <strong className="font-bold text-vert-500">{point.label}</strong> {point.text}
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              </section>

              <blockquote
                data-reveal
                className="mx-auto mt-[78px] max-w-[830px] text-center typo-lead text-terracota-500 italic"
              >
                “Sélectionner et contrôler chaque base dès la collecte, c&apos;est respecter le travail de nos artisans
                tout en garantissant à nos partenaires professionnels des séries irréprochables.”
              </blockquote>
            </>
          )}

          <section className="mt-20 flex w-full flex-col items-start gap-7">
            <h2 className="w-full typo-h4 text-terracota-500">Autres articles</h2>
            <Carousel
              key={article.slug}
              label="Autres articles"
              items={autres}
              getKey={({ slug }) => slug}
              colonnes="[--colonnes:1.1] md:[--colonnes:2] xl:[--colonnes:4]"
              espace={24}
              renderItem={(autre) => <BlogCard article={autre} />}
            />
          </section>

          <div className="mt-12 flex justify-center">
            <Button to="/blog" variant="outline-vert" icon={chevronLeftVert}>
              Retour au blog
            </Button>
          </div>
        </div>
      </article>
      <CtaDecouvrirModeles />
    </>
  )
}
