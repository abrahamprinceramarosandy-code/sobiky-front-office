import { useRef } from 'react'
import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'

/**
 * Photo d'en-tête qui défile un peu moins vite que la page. En haut de page, elle est à sa place exacte dans la maquette.
 * Le parent doit être `relative overflow-hidden`.
 */
export default function FondParallaxe({ children }) {
  const cadre = useRef(null)
  const reduit = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: cadre, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduit ? '0%' : '18%'])
  return (
    <div ref={cadre} className="absolute inset-0">
      <m.div style={{ y }} className="absolute inset-0">
        {children}
      </m.div>
    </div>
  )
}
