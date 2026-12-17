/** Icône SVG de la maquette affichée dans la couleur du texte, pour suivre les états survol / clic. */
export default function MaskIcon({ src, className = 'size-6' }) {
  return (
    <span
      aria-hidden="true"
      className={`block shrink-0 bg-current ${className}`}
      style={{ mask: `url("${src}") center / contain no-repeat` }}
    />
  )
}
