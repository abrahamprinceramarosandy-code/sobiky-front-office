// Contenu statique, à remplacer par les données du Back-Office. Les modèles, formats et finitions viennent de la
// « Liste produit » de Sobiky ; les 8 premiers modèles gardent l'ordre et les photos de la maquette Figma.
// Les tarifs atelier de cette liste restent internes : ne pas les écrire ici, ce fichier est public.

const photos = import.meta.glob('../assets/images/produit-*.webp', { eager: true, import: 'default' })
// Versions pleine résolution, chargées uniquement par la galerie de la fiche produit.
const photosHd = import.meta.glob('../assets/images/hd/produit-*.webp', { eager: true, import: 'default' })
const photo = (nom) => ({
  image: photos[`../assets/images/produit-${nom}.webp`],
  imageHd: photosHd[`../assets/images/hd/produit-${nom}.webp`],
})

/** Filtres du catalogue : la valeur est celle utilisée dans l'URL (?matiere=…). */
export const matieres = [
  { value: '', label: 'Tous' },
  { value: 'aravola', label: 'Aravola' },
  { value: 'penjy-rabane', label: 'Penjy & Rabane' },
  { value: 'sisal', label: 'Sisal' },
  { value: 'rariboka', label: 'Rariboka' },
]

const SIX_COLORIS = 'Bleu, rouge, fuchsia, jaune, vert ou noir'

/**
 * Les 23 modèles du catalogue (tarif sur devis).
 * Seule la fiche « Aravola rayé avec poche » est rédigée dans la maquette. Les autres descriptions reprennent
 * les informations de la liste : à relire par Sobiky.
 * `cadrages` : points visés [x, y] par les vues de détail de la galerie (anses, tressage, finitions), en % de la
 * photo. Sans cette valeur, la galerie utilise les cadrages réglés sur les photos de la maquette.
 */
export const catalogueProducts = [
  {
    slug: 'aravola-rond-double-anse',
    name: 'Aravola rond double anse',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'aravola',
    sizes: 'GM · Double anses plate avec double rivet\n· Bordure simple / zigzag',
    formats: ['GM'],
    ...photo('aravola-rond-double-anse'),
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier rond en aravola se porte grâce à ses doubles anses plates, fixées par un double rivet.',
    caracteristiques: [
      { label: 'Matière :', value: 'Aravola' },
      { label: 'Coloris :', value: 'Uni, naturel ou à motif' },
      { label: 'Intérieur & fermeture :', value: 'Poche et double bouton' },
      { label: 'Anses & renforts :', value: 'Double anse plate avec double rivet, coins carrés' },
      { label: 'Bordure supérieure :', value: 'Finition simple ou zigzag (au choix)' },
    ],
  },
  {
    slug: 'aravola-deux-tons-brode-fleur',
    name: 'Aravola deux tons brodé fleur',
    nomCourt: 'Aravola deux tons brodés',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'aravola',
    sizes: 'MM · GM · Anse cuir · Avec poche et pochon · Bordure simple',
    formats: ['MM', 'GM'],
    ...photo('aravola-deux-tons-brode-fleur'),
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier en aravola et rabane associe deux tons et une broderie de fleurs.',
    caracteristiques: [
      { label: 'Matières :', value: 'Aravola et rabane' },
      { label: 'Coloris :', value: SIX_COLORIS },
      { label: 'Motif :', value: 'Deux tons, broderie de fleurs' },
      { label: 'Intérieur & fermeture :', value: 'Poche et pochon' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Bordure supérieure :', value: 'En raphia, finition simple' },
    ],
  },
  {
    slug: 'aravola-raye-avec-poche',
    name: 'Aravola rayé avec poche',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'aravola',
    sizes: 'PM · MM · GM · Poche extérieure : rabane, bordure en cuir\n· Anse cuir riveté',
    formats: ['PM', 'MM', 'GM'],
    ...photo('aravola-raye-avec-poche'),
    description:
      "Confectionné à la main dans notre atelier à Madagascar, ce panier associe la souplesse de l'aravola à la finesse de la rabane rayée. Sa poche extérieure bordée de cuir et ses anses rivetées en font une pièce aussi pratique que soignée, idéale pour vos collections estivales ou citadines.",
    caracteristiques: [
      { label: 'Matières :', value: 'Aravola et rabane naturelle' },
      { label: 'Motif :', value: 'Rayures' },
      { label: 'Poche extérieure :', value: 'En rabane avec bordure en cuir' },
      { label: 'Intérieur & fermeture :', value: 'Pochon de protection et poche intérieure' },
      { label: 'Anses & renforts :', value: 'Anses en cuir riveté (et coins renforcés en cuir)' },
      { label: 'Bordure supérieure :', value: 'Finition simple ou zigzag (au choix)' },
    ],
  },
  {
    slug: 'panier-rabane-brode',
    name: 'Panier Rabane brodé',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'penjy-rabane',
    sizes: 'MM · GM · Anse cuir riveté · Avec poche et pochon · Matière : Penjy et rabane brodée',
    formats: ['MM', 'GM'],
    ...photo('panier-rabane-brode'),
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier marie le penjy et la rabane brodée. Ses anses en cuir sont rivetées et son motif varie d’une pièce à l’autre.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et rabane brodée' },
      { label: 'Motif :', value: 'Variable' },
      { label: 'Intérieur & fermeture :', value: 'Poche et pochon' },
      { label: 'Anses & renforts :', value: 'Anses en cuir riveté' },
    ],
  },
  {
    slug: 'sac-de-plage-zebre',
    name: 'Sac de plage zèbre',
    category: 'Sac',
    reference: 'Product ID',
    matiere: 'penjy-rabane',
    sizes: 'MM · GM · Matière : Penjy et rabane brodée · Motif : zèbre · Anse cuir · Avec poche et pochon',
    formats: ['MM', 'GM'],
    ...photo('sac-de-plage-zebre'),
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce sac de plage en penjy et rabane brodée se distingue par son motif zèbre et ses anses en cuir.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et rabane brodée' },
      { label: 'Motif :', value: 'Zèbre' },
      { label: 'Intérieur & fermeture :', value: 'Poche et pochon' },
      { label: 'Anses & renforts :', value: 'Anses et coins en cuir' },
      { label: 'Bordure supérieure :', value: 'En cuir' },
    ],
  },
  {
    slug: 'aravola-rectangle',
    name: 'Aravola rectangle',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'aravola',
    sizes: 'PM · MM · GM · Série de 3 · Anse cuir · Pochon ou bouton, avec poche · Bordure simple / zigzag / rond',
    formats: ['PM', 'MM', 'GM', 'Série de 3'],
    ...photo('aravola'),
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier rectangulaire en aravola se décline en trois tailles, à l’unité ou en série, avec la bordure de votre choix.',
    caracteristiques: [
      { label: 'Matière :', value: 'Aravola' },
      { label: 'Coloris :', value: 'Uni, naturel ou à motif' },
      { label: 'Intérieur & fermeture :', value: 'Pochon et poche, ou bouton et poche' },
      { label: 'Anses & renforts :', value: 'Anses en cuir, coins ronds ou carrés' },
      { label: 'Bordure supérieure :', value: 'En raphia, finition simple, zigzag ou ronde (au choix)' },
    ],
  },
  {
    slug: 'panier-dame-pirogue',
    name: 'Panier dame pirogue',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'penjy-rabane',
    sizes: 'MM · GM · Matière : Penjy et rabane brodée · Motif : variable · Anse cuir · Avec fermeture et fermoir',
    formats: ['MM', 'GM'],
    ...photo('dame-pirogue'),
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier en penjy et rabane brodée se ferme par un fermoir. Son motif varie d’une pièce à l’autre.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et rabane brodée' },
      { label: 'Motif :', value: 'Variable' },
      { label: 'Intérieur & fermeture :', value: 'Fermeture avec fermoir' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Bordure :', value: 'En cuir' },
    ],
  },
  {
    slug: 'sac-de-plage-bouton',
    name: 'Sac de plage bouton',
    category: 'Sac',
    reference: 'Product ID',
    matiere: 'penjy-rabane',
    sizes: 'MM · GM · Matière : Penjy et rabane brodée · Avec poche et pochon · Motif : rond',
    formats: ['MM', 'GM'],
    ...photo('sac-de-plage-bouton'),
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce sac de plage en penjy et rabane brodée est orné d’un motif rond.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et rabane brodée' },
      { label: 'Motif :', value: 'Rond' },
      { label: 'Intérieur & fermeture :', value: 'Poche et pochon' },
      { label: 'Anses & renforts :', value: 'Anses et coins en cuir' },
      { label: 'Bordure supérieure :', value: 'En cuir' },
    ],
  },
  {
    slug: 'aravola-naturel-double-feston',
    name: 'Aravola naturel double feston',
    nomCourt: 'Aravola double feston',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'aravola',
    sizes: 'PM · MM · GM · Série de 3 · Anse cuir · Pochon ou bouton, avec poche · Bordure double feston',
    formats: ['PM', 'MM', 'GM', 'Série de 3'],
    ...photo('aravola-naturel-double-feston'),
    cadrages: [[50, 22], [92, 100], [12, 90]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier en aravola se reconnaît à sa bordure en raphia à double feston. Il se décline en trois tailles, à l’unité ou en série.',
    caracteristiques: [
      { label: 'Matière :', value: 'Aravola' },
      { label: 'Coloris :', value: 'Uni, naturel ou à motif' },
      { label: 'Intérieur & fermeture :', value: 'Pochon et poche, ou bouton et poche' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Bordure supérieure :', value: 'En raphia, double feston' },
    ],
  },
  {
    slug: 'aravola-rond',
    name: 'Aravola rond',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'aravola',
    sizes: 'PM · MM · GM · Série de 3 · Anse cuir · Avec poche et double bouton · Bordure simple / zigzag',
    formats: ['PM', 'MM', 'GM', 'Série de 3'],
    ...photo('aravola-rond'),
    cadrages: [[50, 15], [50, 85], [42, 100]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier rond en aravola se ferme par un double bouton. Il se décline en trois tailles, à l’unité ou en série.',
    caracteristiques: [
      { label: 'Matière :', value: 'Aravola' },
      { label: 'Coloris :', value: 'Uni, naturel ou à motif' },
      { label: 'Intérieur & fermeture :', value: 'Poche et double bouton' },
      { label: 'Anses & renforts :', value: 'Anses en cuir, coins carrés' },
      { label: 'Bordure supérieure :', value: 'Finition simple ou zigzag (au choix)' },
    ],
  },
  {
    slug: 'aravola-vichy-carreaux',
    name: 'Aravola Vichy carreaux',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'aravola',
    sizes: 'GM · Anse cuir · Avec poche · Bordure rabane et raphia',
    formats: ['GM'],
    ...photo('aravola-vichy-carreaux'),
    cadrages: [[54, 17], [52, 92], [8, 40]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce grand panier en aravola est rehaussé d’une bordure à carreaux vichy en rabane et raphia, dans le coloris de votre choix.',
    caracteristiques: [
      { label: 'Matière :', value: 'Aravola' },
      { label: 'Coloris :', value: SIX_COLORIS },
      { label: 'Motif :', value: 'Carreaux vichy' },
      { label: 'Intérieur & fermeture :', value: 'Poche' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Bordure supérieure :', value: 'En rabane et raphia' },
    ],
  },
  {
    slug: 'aravola-uni-colore',
    name: 'Aravola Uni coloré',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'aravola',
    sizes: 'GM · Anse cuir · Avec poche · Bordure raphia simple',
    formats: ['GM'],
    ...photo('aravola-uni-colore'),
    cadrages: [[52, 0], [65, 75], [77, 32]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce grand panier en aravola se décline en coloris unis, avec une bordure simple en raphia.',
    caracteristiques: [
      { label: 'Matière :', value: 'Aravola' },
      { label: 'Coloris :', value: SIX_COLORIS },
      { label: 'Intérieur & fermeture :', value: 'Poche' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Bordure supérieure :', value: 'En raphia, finition simple' },
    ],
  },
  {
    // La liste ne précise pas la matière : le modèle y est rangé parmi les aravola, d'où ce filtre. À confirmer.
    slug: 'voatokana',
    name: 'Voatokana',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'aravola',
    sizes: 'GM · Anse cuir · Avec poche · Bordure raphia simple',
    formats: ['GM'],
    ...photo('voatokana'),
    cadrages: [[69, 0], [56, 85], [100, 30]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce grand panier bicolore est souligné d’une bordure simple en raphia, dans le coloris de votre choix.',
    caracteristiques: [
      { label: 'Coloris :', value: SIX_COLORIS },
      { label: 'Intérieur & fermeture :', value: 'Poche' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Bordure supérieure :', value: 'En raphia, finition simple' },
    ],
  },
  {
    slug: 'aravola-tsipika-avec-poche',
    name: 'Aravola tsipika avec poche',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'aravola',
    sizes: 'PM · MM · GM · Poche extérieure : rabane, bordure en cuir\n· Anse cuir · Avec pochon et poche',
    formats: ['PM', 'MM', 'GM'],
    ...photo('aravola-tsipika-avec-poche'),
    cadrages: [[54, 0], [50, 37], [56, 100]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier associe l’aravola et la rabane tsipika. Sa poche extérieure en rabane est bordée de cuir.',
    caracteristiques: [
      { label: 'Matières :', value: 'Aravola et rabane' },
      { label: 'Coloris :', value: SIX_COLORIS },
      { label: 'Poche extérieure :', value: 'En rabane avec bordure en cuir' },
      { label: 'Intérieur & fermeture :', value: 'Pochon et poche' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Bordure supérieure :', value: 'Finition simple' },
    ],
  },
  {
    slug: 'rariboka',
    name: 'Rariboka',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'rariboka',
    sizes: 'Taille unique · Anse cuir · Avec poche et pochon · Bordure tissu et raphia · Coin cuir rond',
    formats: ['Taille unique'],
    ...photo('rariboka'),
    cadrages: [[42, 17], [48, 100], [75, 100]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier en rariboka est fini par une bordure en tissu et raphia et des coins ronds en cuir.',
    caracteristiques: [
      { label: 'Matière :', value: 'Rariboka' },
      { label: 'Coloris :', value: 'Beige, noir, vert, rouge ou bleu' },
      { label: 'Intérieur & fermeture :', value: 'Poche et pochon' },
      { label: 'Anses & renforts :', value: 'Anses en cuir, coins ronds en cuir' },
      { label: 'Bordure supérieure :', value: 'En tissu et raphia' },
    ],
  },
  {
    slug: 'sac-de-plage-a-rayures',
    name: 'Sac de plage à rayures',
    category: 'Sac',
    reference: 'Product ID',
    matiere: 'penjy-rabane',
    sizes: 'MM · GM · Matière : Penjy et rabane · Motif : rayures · Anse cuir · Avec poche et pochon',
    formats: ['MM', 'GM'],
    ...photo('sac-de-plage-a-rayures'),
    cadrages: [[48, 25], [50, 90], [1, 62]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce sac de plage en penjy et rabane se distingue par ses rayures, sa bordure et ses coins en cuir.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et rabane' },
      { label: 'Motif :', value: 'Rayures' },
      { label: 'Intérieur & fermeture :', value: 'Poche et pochon' },
      { label: 'Anses & renforts :', value: 'Anses et coins en cuir' },
      { label: 'Bordure supérieure :', value: 'En cuir' },
    ],
  },
  {
    slug: 'big-penjy',
    name: 'Big penjy',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'penjy-rabane',
    sizes: 'GM · Matière : Penjy et rabane · Anse cuir · Avec poche · Bordure raphia et rabane',
    formats: ['GM'],
    ...photo('big-penjy'),
    cadrages: [[42, 8], [33, 92], [82, 25]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce grand panier en penjy et rabane est souligné d’une bordure en raphia et rabane.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et rabane' },
      { label: 'Intérieur & fermeture :', value: 'Poche' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Bordure supérieure :', value: 'En raphia et rabane' },
    ],
  },
  {
    slug: 'panier-rabane-uni',
    name: 'Panier rabane Uni',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'penjy-rabane',
    sizes: 'MM · GM · Super GM · Matière : Penjy et rabane unie · Anse cuir · Avec poche et pochon',
    formats: ['MM', 'GM', 'Super GM'],
    ...photo('panier-rabane-uni'),
    cadrages: [[56, 0], [69, 80], [65, 100]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier en penjy et rabane unie est renforcé par des coins ronds en cuir.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et rabane unie' },
      { label: 'Intérieur & fermeture :', value: 'Poche et pochon' },
      { label: 'Anses & renforts :', value: 'Anses en cuir, coins ronds en cuir' },
    ],
  },
  {
    slug: 'panier-rabane-tsipika',
    name: 'Panier rabane tsipika',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'penjy-rabane',
    sizes: 'PM · MM · GM · Super GM · Matière : Penjy et rabane tsipika · Anse cuir · Avec poche et pochon',
    formats: ['PM', 'MM', 'GM', 'Super GM'],
    ...photo('panier-rabane-tsipika'),
    cadrages: [[52, 35], [10, 90], [58, 100]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier en penjy et rabane tsipika est renforcé par des coins ronds en cuir.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et rabane tsipika' },
      { label: 'Intérieur & fermeture :', value: 'Poche et pochon' },
      { label: 'Anses & renforts :', value: 'Anses en cuir, coins ronds en cuir' },
    ],
  },
  {
    slug: 'sac-de-plage-brode-fleur',
    name: 'Sac de plage brodé fleur',
    category: 'Sac',
    reference: 'Product ID',
    matiere: 'penjy-rabane',
    sizes: 'MM · GM · Matière : Penjy et rabane brodée · Anse cuir · Avec poche et pochon',
    formats: ['MM', 'GM'],
    ...photo('sac-de-plage-brode-fleur'),
    cadrages: [[65, 15], [73, 100], [4, 62]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce sac de plage en penjy et rabane est orné de fleurs brodées.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et rabane brodée' },
      { label: 'Motif :', value: 'Broderie de fleurs' },
      { label: 'Intérieur & fermeture :', value: 'Poche et pochon' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
    ],
  },
  {
    slug: 'sac-de-plage-sisal',
    name: 'Sac de plage sisal',
    category: 'Sac',
    reference: 'Product ID',
    matiere: 'sisal',
    sizes: 'MM · GM · Matière : Penjy et sisal · Anse cuir · Avec poche et pochon · Avec pompon',
    formats: ['MM', 'GM'],
    ...photo('sac-de-plage-sisal'),
    cadrages: [[65, 15], [75, 100], [27, 90]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce sac de plage en penjy et sisal est décoré d’un pompon.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et sisal' },
      { label: 'Intérieur & fermeture :', value: 'Poche et pochon' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Décoration :', value: 'Pompon' },
    ],
  },
  {
    slug: 'panier-sisal-uni',
    name: 'Panier sisal Uni',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'sisal',
    sizes: 'Taille unique · Matière : Penjy et sisal · Anse cuir · Avec poche · Avec pompon',
    formats: ['Taille unique'],
    ...photo('panier-sisal-uni'),
    cadrages: [[37, 0], [31, 97], [18, 42]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier uni en penjy et sisal est décoré d’un pompon.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et sisal' },
      { label: 'Intérieur & fermeture :', value: 'Poche' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Décoration :', value: 'Pompon' },
    ],
  },
  {
    // Matières telles qu'écrites dans la liste (« Penjy et rabane brodé »), alors que le modèle est un sisal. À confirmer.
    slug: 'panier-sisal-deux-tons',
    name: 'Panier sisal deux tons',
    category: 'Panier',
    reference: 'Product ID',
    matiere: 'sisal',
    sizes: 'Taille unique · Anse cuir · Avec poche · Avec pompon',
    formats: ['Taille unique'],
    ...photo('panier-sisal-deux-tons'),
    cadrages: [[54, 0], [52, 57], [75, 75]],
    description:
      'Confectionné à la main dans notre atelier à Madagascar, ce panier deux tons est décoré d’un pompon.',
    caracteristiques: [
      { label: 'Matières :', value: 'Penjy et rabane brodée' },
      { label: 'Motif :', value: 'Deux tons' },
      { label: 'Intérieur & fermeture :', value: 'Poche' },
      { label: 'Anses & renforts :', value: 'Anses en cuir' },
      { label: 'Décoration :', value: 'Pompon' },
    ],
  },
]

export const trouverProduit = (slug) => catalogueProducts.find((product) => product.slug === slug)

/** Modèles phares de l'accueil. Les prix des trois premiers sont ceux de la maquette. */
export const featuredProducts = [
  { ...trouverProduit('aravola-rectangle'), price: '38 000 Ar' },
  { ...trouverProduit('panier-dame-pirogue'), price: '26 000 Ar' },
  { ...trouverProduit('sac-de-plage-zebre'), price: '32 000 Ar' },
  ...['aravola-raye-avec-poche', 'panier-rabane-brode', 'aravola-deux-tons-brode-fleur'].map(trouverProduit),
]

export const MODELES_PAR_PAGE = 8
