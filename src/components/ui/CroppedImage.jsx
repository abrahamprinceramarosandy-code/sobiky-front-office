/**
 * Photo recadrée exactement comme dans Figma, puis adaptée à toutes les tailles d'écran.
 *
 * - frame : [largeur, hauteur] du cadre dans la maquette (ex. [1920, 800]).
 * - crop : position et taille de la photo dans ce cadre, en %, telles que Figma les donne
 *   (ex. { left: 0.01, top: -22.05, width: 122.28, height: 135.27 }).
 *
 * Aux proportions de la maquette, le rendu est identique à Figma. Si le cadre change de
 * proportions (écran plus étroit), la zone recadrée couvre le cadre comme un object-cover.
 * Le parent doit être positionné (relative) et avoir une taille.
 */
export default function CroppedImage({ src, alt = '', frame, crop, className = '' }) {
  const ratio = frame[0] / frame[1]
  return (
    <div className={`absolute inset-0 overflow-hidden [container-type:size] ${className}`}>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{
          width: `max(100cqw, calc(100cqh * ${ratio}))`,
          height: `max(100cqh, calc(100cqw / ${ratio}))`,
        }}
      >
        <img
          src={src}
          alt={alt}
          className="absolute max-w-none"
          style={{ left: `${crop.left}%`, top: `${crop.top}%`, width: `${crop.width}%`, height: `${crop.height}%` }}
        />
      </div>
    </div>
  )
}
