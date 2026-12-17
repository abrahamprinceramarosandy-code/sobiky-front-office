import { useReveal } from '../../hooks/useReveal'
import Footer from './Footer'
import Navbar from './Navbar'

/** Menu et footer restent en place d'une page à l'autre ; seul le contenu (children) change. */
export default function Layout({ children }) {
  useReveal()
  return (
    <div className="relative">
      <Navbar />
      {children}
      <Footer />
    </div>
  )
}
