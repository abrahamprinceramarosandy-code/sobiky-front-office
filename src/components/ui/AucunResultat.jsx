import Button from './Button'

/** Message affiché quand un filtre ou une recherche ne donne rien. */
export default function AucunResultat({ titre, texte, action, onEffacer, children }) {
  return (
    <div
      role="status"
      className="flex flex-col items-center gap-8 rounded-2xl border border-ivoire-300 px-6 py-20 text-center"
    >
      <div className="flex max-w-[560px] flex-col gap-5">
        <p className="typo-h3 text-vert-500">{titre}</p>
        <p className="typo-body text-marron-600">{texte}</p>
      </div>
      <div className="flex flex-wrap justify-center gap-4">
        <Button variant="outline-vert" onClick={onEffacer}>
          {action}
        </Button>
        {children}
      </div>
    </div>
  )
}
