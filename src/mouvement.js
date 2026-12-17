// Réglages d'animation communs (Motion). Un site d'artisanat : des ressorts souples, sans rebond marqué.

/** Déplacements et tailles : cartes qui se réorganisent, blocs qui glissent. */
export const ressort = { type: 'spring', visualDuration: 0.4, bounce: 0.1 }

/** Petits éléments : pastille de filtre, soulignement, points du carrousel. */
export const ressortVif = { type: 'spring', visualDuration: 0.25, bounce: 0.15 }

/** Grandes surfaces : cadrage de la galerie, défilement d'un carrousel. Aucun dépassement. */
export const ressortAmple = { type: 'spring', visualDuration: 0.5, bounce: 0 }

/** Disparitions : toujours plus courtes que les apparitions. */
export const sortie = { duration: 0.15, ease: 'easeOut' }
