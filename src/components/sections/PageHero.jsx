import CroppedImage from '../ui/CroppedImage'
import FondParallaxe from '../ui/FondParallaxe'

/**
 * En-tête des pages intérieures : photo assombrie, navigation et titre centré.
 * - crop : recadrage Figma de la photo (voir CroppedImage). Sans crop, la photo couvre le cadre.
 * - height : hauteur sur grand écran (520 px dans la maquette, 339 px pour Contact).
 */
export default function PageHero({
  image,
  crop,
  overlay = 'bg-[#33231599]',
  height = 'lg:h-[520px]',
  frameHeight = 520,
  contentClassName = 'max-w-[972px]',
  children,
}) {
  return (
    <section data-fond-fonce className={`relative overflow-hidden ${height}`}>
      <FondParallaxe>
        {crop ? (
          <CroppedImage src={image} frame={[1920, frameHeight]} crop={crop} />
        ) : (
          <img src={image} alt="" className="absolute inset-0 size-full max-w-none object-cover" />
        )}
      </FondParallaxe>
      <div className={`absolute inset-0 ${overlay}`} />
      <div className="page relative flex h-full items-center justify-center pt-[136px] pb-20 lg:py-0">
        <div
          data-reveal-group
          className={`flex w-full flex-col items-center gap-3 text-center text-ivoire-50 ${contentClassName}`}
        >
          {children}
        </div>
      </div>
    </section>
  )
}
