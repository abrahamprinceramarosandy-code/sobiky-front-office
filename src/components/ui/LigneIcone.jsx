/** Icône + texte (coordonnées, réseaux sociaux). Sans `href`, la ligne n'est pas cliquable. */
export default function LigneIcone({
  icon,
  label,
  href,
  inset = false,
  className = 'text-marron-600',
  hover = 'hover:text-vert-600',
}) {
  const contenu = (
    <>
      <span className="relative size-5 shrink-0">
        <span className={`absolute ${inset ? 'inset-[8.33%]' : 'inset-0'}`}>
          <img src={icon} alt="" className="block size-full" />
        </span>
      </span>
      <span className="typo-small whitespace-nowrap">{label}</span>
    </>
  )
  const base = `flex items-center gap-3 ${className}`
  if (!href) return <div className={base}>{contenu}</div>
  const externe = href.startsWith('http')
  return (
    <a
      href={href}
      {...(externe && { target: '_blank', rel: 'noreferrer' })}
      className={`${base} transition-colors duration-300 ease-out ${hover}`}
    >
      {contenu}
    </a>
  )
}
