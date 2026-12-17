/** Étiquette de catégorie (composant Figma « Badge/Tag »). */
export default function Badge({ children, className = '' }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center rounded-[4px] bg-vert-100 px-3 py-1 typo-caption whitespace-nowrap text-marron-700 ${className}`}
    >
      <span className="text-trim">{children}</span>
    </span>
  )
}
