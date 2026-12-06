import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'

/**
 * Accessible modal shell.
 * - Escape, backdrop click and the X button close it.
 * - Focus is moved inside on open, trapped on Tab and restored on close.
 * - Background scrolling is locked while open.
 * - Children stay rendered during the exit animation.
 */
export default function Modal({
  open,
  onClose,
  labelledBy,
  className = '',
  children,
}) {
  const panelRef = useRef(null)
  const closeRef = useRef(onClose)
  const reduceMotion = useReducedMotion()

  // Keep the latest close handler without restarting the open/close effect.
  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return undefined

    const previouslyFocused = document.activeElement
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const getFocusable = () =>
      Array.from(
        panelRef.current?.querySelectorAll(
          'a[href], button:not([disabled]), video[controls], input, textarea, select, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.offsetParent !== null)

    const focusFrame = window.requestAnimationFrame(() => {
      const autofocus = panelRef.current?.querySelector('[data-autofocus]')
      const first = autofocus ?? getFocusable()[0]
      first?.focus?.()
    })

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeRef.current?.()
        return
      }

      if (event.key !== 'Tab') return

      const focusable = getFocusable()
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.cancelAnimationFrame(focusFrame)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = originalOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [open])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
        >
          <div
            className="absolute inset-0 bg-navy/75 backdrop-blur-sm"
            onClick={() => closeRef.current?.()}
            aria-hidden="true"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={`relative z-10 max-h-[90dvh] w-full overflow-y-auto rounded-3xl bg-white shadow-2xl ${className}`}
            initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.975 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 14, scale: 0.985 }
            }
            transition={{ duration: reduceMotion ? 0 : 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={() => closeRef.current?.()}
              className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/60 bg-white/90 text-navy shadow-soft backdrop-blur transition hover:bg-white hover:text-denim"
              aria-label="Close dialog"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
