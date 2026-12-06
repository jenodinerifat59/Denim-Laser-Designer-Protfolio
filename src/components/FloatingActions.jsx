import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { WhatsAppIcon } from './BrandIcons'
import { contact } from '../data/siteData'

const whatsappHref = `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`

/**
 * Floating WhatsApp + back-to-top actions.
 */
export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 480
      // The footer has its own back-to-top link, so hide the floating
      // one near the bottom to keep the footer clear.
      setShowTop(window.scrollY > 480 && !nearBottom)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.8, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 8 }}
            transition={{ duration: 0.2 }}
            className="grid h-11 w-11 place-items-center rounded-full border border-stitch bg-white text-denim shadow-lift transition-colors hover:bg-denim hover:text-white"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer noopener"
        aria-label="Chat with Shahidar on WhatsApp"
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition hover:-translate-y-1 hover:brightness-105"
      >
        <span
          className="absolute inset-0 rounded-full bg-[#25D366]/40 animate-pulse-ring"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </div>
  )
}
