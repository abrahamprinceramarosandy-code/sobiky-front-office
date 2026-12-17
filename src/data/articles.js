// Contenu statique repris de la maquette Figma. Il sera remplacé par les données du Back-Office.
import fibreBrute from '../assets/images/blog-fibre-brute.webp'
import artDuDetail from '../assets/images/blog-art-du-detail.webp'
import finitions from '../assets/images/blog-finitions.webp'
import teinture from '../assets/images/blog-teinture-fibres.webp'
import collecteBases from '../assets/images/blog-collecte-bases.webp'

/** Article mis en avant en tête de la page Blog (et détaillé dans la page Article). */
export const featuredArticle = {
  slug: 'collecte-des-bases-de-paniers',
  title: 'Collecte des bases de paniers : le contrôle qualité dès le terrain',
  category: 'Savoir-faire',
  date: '08 Déc. 2026',
  readingTime: '3 min de lecture',
  excerpt:
    "Au plus près de nos artisans vanniers, chaque base tressée est inspectée dès la collecte. Régularité de la maille, tenue et dimensions : découvrez notre exigence qualité avant même l'arrivée en atelier.",
  image: collecteBases,
}

const teintureArticle = {
  slug: 'la-teinture-sur-fibres',
  title: 'La teinture sur fibres',
  category: 'Matières premières',
  date: '02 Déc. 2026',
  excerpt:
    'Bleu profond, vert végétal ou nuances naturelles : découvrez comment nos fibres sont teintes à la main pour des couleurs durables...',
  image: teinture,
}

export const latestArticles = [
  {
    slug: 'preparer-la-fibre-brute',
    title: 'Préparer la fibre brute',
    category: 'Matières premières',
    date: '24 Nov. 2026',
    excerpt:
      'Avant le moindre tressage, nos fibres naturelles sont triées, séchées au soleil et assouplies à la main pour garantir leur souplesse...',
    image: fibreBrute,
  },
  {
    slug: 'l-art-du-detail',
    title: "L'art du détail",
    category: 'Savoir-faire',
    date: '12 Nov. 2026',
    excerpt:
      'Chaque renfort en cuir est cousu à la main avec précision. Un geste minutieux qui assure la solidité et la tenue de nos paniers...',
    image: artDuDetail,
  },
  {
    slug: 'finitions-sur-mesure',
    title: 'Finitions sur-mesure',
    category: 'Finitions',
    date: '28 Oct. 2026',
    excerpt:
      "De la coupe à l'assemblage en atelier, nos doublures et pochons intérieurs protègent vos essentiels tout en sublimant chaque pièce...",
    image: finitions,
  },
]

/** « Autres articles » des pages Blog et Article. */
export const otherArticles = [teintureArticle, ...latestArticles]

/** Tous les articles, du plus récent au plus ancien. */
export const articles = [featuredArticle, ...otherArticles]

export const trouverArticle = (slug) => articles.find((article) => article.slug === slug)

/** Filtres du blog : la valeur est celle utilisée dans l'URL (?categorie=…). */
export const categories = [
  { value: '', label: 'Tous' },
  { value: 'matieres-premieres', label: 'Matières premières' },
  { value: 'savoir-faire', label: 'Savoir-faire' },
  { value: 'finitions', label: 'Finitions' },
  { value: 'vie-de-l-atelier', label: "Vie de l'atelier" },
]

// La maquette montre 3 pages d'articles mais n'en fournit que 4 à lister. Les pages 2 et 3 les
// réaffichent dans un autre ordre, à supprimer dès que le Back-Office fournit les vrais articles.
export const ARTICLES_PAR_PAGE = 4
const decaler = (liste, n) => [...liste.slice(n), ...liste.slice(0, n)]
export const articlesDemo = [...otherArticles, ...decaler(otherArticles, 2), ...decaler(otherArticles, 3)]
