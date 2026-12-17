import EspaceNavbar from '../components/layout/EspaceNavbar'
import Button from '../components/ui/Button'
import { contact } from '../data/site'

/** Page de texte sans photo : mentions légales, confidentialité, page introuvable. */
export default function PageSimple({ titre, children, action }) {
  return (
    <>
      <EspaceNavbar />
      <section className="bg-ivoire-50">
        <div data-reveal-group className="page flex min-h-[520px] flex-col items-start gap-10 pt-[72px] pb-24">
          <h1 className="typo-h1 text-vert-500">{titre}</h1>
          <div className="flex max-w-[758px] flex-col gap-8 typo-lead text-marron-600">{children}</div>
          {action}
        </div>
      </section>
    </>
  )
}

/** Textes juridiques à fournir par Sobiky : remplacer le paragraphe ci-dessous. */
function TexteAVenir() {
  return (
    <p>
      Cette page est en cours de rédaction. Pour toute question, écrivez-nous à{' '}
      <a
        href={`mailto:${contact.email}`}
        className="text-terracota-500 underline underline-offset-4 transition-colors duration-300 hover:text-terracota-600"
      >
        {contact.email}
      </a>
      .
    </p>
  )
}

export const MentionsLegales = () => (
  <PageSimple titre="Mentions légales">
    <TexteAVenir />
  </PageSimple>
)

export const Confidentialite = () => (
  <PageSimple titre="Politique de confidentialité">
    <TexteAVenir />
  </PageSimple>
)

export const PageIntrouvable = () => (
  <PageSimple
    titre="Cette page n'existe pas"
    action={
      <div className="flex flex-wrap gap-4">
        <Button to="/catalogue" variant="vert">
          Découvrir le catalogue
        </Button>
        <Button to="/" variant="outline-vert">
          Retour à l&apos;accueil
        </Button>
      </div>
    }
  >
    <p>Le lien est peut-être ancien ou mal recopié.</p>
  </PageSimple>
)
