import { motion, useReducedMotion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const fadeIn = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function RevealSection({ as = 'section', children, ...props }) {
  const reducedMotion = useReducedMotion()
  const { ref, inView } = useInView({ triggerOnce: true, fallbackInView: true })
  const Element = as === 'header' ? motion.header : motion.section

  return (
    <Element {...props} ref={ref} variants={fadeIn}
      initial={reducedMotion ? false : 'hidden'}
      animate={reducedMotion || inView ? 'visible' : 'hidden'}>
      {children}
    </Element>
  )
}
