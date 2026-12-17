import { LazyMotion, MotionConfig, domLayout } from 'motion/react'
import * as m from 'motion/react-m'
import { Route, Routes, useLocation, useNavigationType } from 'react-router'
import Layout from './components/layout/Layout'
import PositionDefilement from './components/layout/PositionDefilement'
import { ressort } from './mouvement'
import Accueil from './pages/Accueil'
import APropos from './pages/APropos'
import Catalogue from './pages/Catalogue'
import FicheProduit from './pages/FicheProduit'
import Blog from './pages/Blog'
import Article from './pages/Article'
import Contact from './pages/Contact'
import { Confidentialite, MentionsLegales, PageIntrouvable } from './pages/PageSimple'

export default function App() {
  const location = useLocation()
  const navigation = useNavigationType()

  return (
    <LazyMotion features={domLayout} strict>
      <MotionConfig reducedMotion="user" transition={ressort}>
        <Layout>
          {/* La nouvelle page remplace l'ancienne aussitôt et apparaît en fondu. Pas d'animation de sortie
              (AnimatePresence mode="wait") : des clics rapides dans le menu pouvaient laisser une page blanche. */}
          <m.main
            key={location.pathname}
            initial={location.key === 'default' ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <Routes>
              <Route index element={<Accueil />} />
              <Route path="a-propos" element={<APropos />} />
              <Route path="catalogue" element={<Catalogue />} />
              <Route path="catalogue/:slug" element={<FicheProduit />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:slug" element={<Article />} />
              <Route path="contact" element={<Contact />} />
              <Route path="mentions-legales" element={<MentionsLegales />} />
              <Route path="confidentialite" element={<Confidentialite />} />
              <Route path="*" element={<PageIntrouvable />} />
            </Routes>
            <PositionDefilement cle={location.key} retour={navigation === 'POP'} />
          </m.main>
        </Layout>
      </MotionConfig>
    </LazyMotion>
  )
}
