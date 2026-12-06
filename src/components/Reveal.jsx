import { motion, useReducedMotion } from 'framer-motion'

/**
 * Reveal
 * Reusable fade-up scroll reveal.
 * Motion is disabled automatically for visitors who prefer reduced motion.
 */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  amount = 0.2,
  once = true,
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
