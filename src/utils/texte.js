const simplifier = (texte) =>
  texte
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()

/** Vrai si tous les mots recherchés se trouvent dans les textes, sans tenir compte des accents ni de la casse. */
export function correspond(recherche, ...textes) {
  const contenu = simplifier(textes.join(' '))
  return simplifier(recherche)
    .split(/\s+/)
    .every((mot) => contenu.includes(mot))
}
