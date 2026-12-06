import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X, Zap } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#home')
  const [open, setOpen] = useState(false)

  /* Scroll state + scroll-spy for the active nav link */
  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 12)

      const probe = window.scrollY + Math.min(180, window.innerHeight * 0.35)
      let current = '#home'

      for (const link of NAV_LINKS) {
        const section = document.getElementById(link.href.slice(1))
        if (!section) continue
        const top = section.getBoundingClientRect().top + window.scrollY
        if (top <= probe) current = link.href
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80
      if (nearBottom) current = '#contact'

      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  /* Close the mobile menu when switching to desktop */
  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const handleChange = (event) => {
      if (event.matches) setOpen(false)
    }
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  /* Escape closes the menu, and the page does not scroll behind it */
  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = originalOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-stitch/70 bg-white/90 shadow-soft backdrop-blur-xl'
          : 'bg-white/65 backdrop-blur-sm'
      }`}
    >
      {/*
        The backdrop is portalled to <body> so its fixed positioning is
        measured against the viewport. The header's backdrop-filter would
        otherwise become the containing block for fixed descendants.
      */}
      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.button
              type="button"
              tabIndex={-1}
              aria-label="Close navigation menu"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[45] bg-navy/45 backdrop-blur-[3px] lg:hidden"
            />
          )}
        </AnimatePresence>,
        document.body,
      )}
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-2.5"
          aria-label="Shahidar — go to home"
        >
          <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-denim text-white shadow-soft transition-transform duration-300 group-hover:-rotate-3">
            <span
              className="absolute inset-1 rounded-lg border border-dashed border-white/40"
              aria-hidden="true"
            />
            <Zap className="relative h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
          </span>
          <span className="font-heading text-lg font-extrabold tracking-[0.2em] text-navy">
            SHAHIDAR
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex items-center rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-denim'
                      : 'text-navy/65 hover:bg-mist hover:text-navy'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-denim transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                    aria-hidden="true"
                  />
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="group hidden items-center gap-2 rounded-full bg-denim px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-denim-dark hover:shadow-lift lg:inline-flex"
        >
          <span className="rivet-dot" aria-hidden="true" />
          Hire Me
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          className="grid h-11 w-11 place-items-center rounded-xl border border-stitch/80 bg-white text-navy shadow-soft transition hover:border-denim/40 hover:text-denim lg:hidden"
        >
          {open ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-50 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-dashed border-stitch bg-white/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-1 px-4 py-4">
              {NAV_LINKS.map((link) => {
                const isActive = active === link.href
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-mist text-denim'
                          : 'text-navy/75 hover:bg-mist hover:text-navy'
                      }`}
                    >
                      {link.label}
                      <span
                        className={`rivet-dot transition-opacity ${
                          isActive ? 'opacity-100' : 'opacity-30'
                        }`}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )
              })}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl bg-denim px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:bg-denim-dark"
                >
                  Hire Me
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
