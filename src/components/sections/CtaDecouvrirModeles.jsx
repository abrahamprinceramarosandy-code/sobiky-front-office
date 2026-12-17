import Button from '../ui/Button'
import ContactCta from './ContactCta'
import contactCtaCatalogue from '../../assets/images/contact-cta-catalogue.webp'

/** Bandeau vert des pages Blog et Article (identique sur les deux maquettes). */
export default function CtaDecouvrirModeles() {
  return (
    <ContactCta
      image={contactCtaCatalogue}
      crop={{ left: 0, top: -26.6, width: 100, height: 126.68 }}
      contentLeft="lg:left-[clamp(20px,6.25vw,120px)]"
    >
      <div className="flex flex-col items-start gap-3">
        <p className="w-full typo-eyebrow text-or-500">Fabrication sur-mesure</p>
        <div className="flex w-full flex-col items-start gap-10">
          <div className="flex w-full max-w-[688px] flex-col justify-center gap-4 text-ivoire-50">
            <h2 className="typo-h2">Envie de découvrir nos modèles en fibres naturelles ?</h2>
            <p className="typo-body">
              Notre catalogue présente nos bases les plus demandées, mais notre atelier développe également des modèles
              exclusifs à partir de vos croquis, dimensions et nuanciers.
            </p>
          </div>
          <Button to="/catalogue" variant="ivoire">
            Explorer le catalogue
          </Button>
        </div>
      </div>
    </ContactCta>
  )
}
