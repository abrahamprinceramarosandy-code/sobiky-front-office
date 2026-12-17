import CroppedImage from '../ui/CroppedImage'
import logoMark from '../../assets/icons/logo-mark-cta.svg'

/**
 * Bandeau vert « Contact » présent en bas de chaque page.
 * La structure est commune ; le texte (children) et la photo varient selon la page.
 * - crop : recadrage Figma de la photo dans son cadre de 950 × 500 px.
 * - contentLeft : marge gauche du texte (112 px ou 120 px selon les pages de la maquette).
 * Sous 1024 px, le texte passe au-dessus et la photo en dessous.
 */
export default function ContactCta({ image, crop, contentLeft = 'lg:left-[clamp(20px,5.833vw,112px)]', children }) {
  return (
    <section data-fond-fonce className="bg-vert-500">
      <div
        data-decor-clip
        className="relative mx-auto flex max-w-[1920px] flex-col overflow-hidden lg:block lg:h-[500px]"
      >
        <div className="absolute top-[79px] left-[calc(25%+86px)] flex size-[627px] items-center justify-center overflow-clip p-5 opacity-20">
          <span className="relative block aspect-square w-full">
            <img src={logoMark} alt="" className="absolute inset-0 block size-full" />
          </span>
        </div>

        <div
          data-reveal-group
          className={`relative w-full max-w-[696px] px-[clamp(20px,6.25vw,120px)] py-16 lg:absolute lg:top-1/2 lg:right-[calc(50%+24px)] lg:w-auto lg:-translate-y-1/2 lg:p-0 ${contentLeft}`}
        >
          {children}
        </div>

        <div className="relative h-[320px] w-full overflow-hidden sm:h-[420px] lg:absolute lg:inset-y-0 lg:right-0 lg:left-[calc(50%+10px)] lg:h-auto lg:w-auto">
          <CroppedImage src={image} frame={[950, 500]} crop={crop} />
        </div>
      </div>
    </section>
  )
}
