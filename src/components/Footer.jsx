import { ArrowUp, ArrowUpRight, Mail, MapPin, Zap } from 'lucide-react'
import { SocialIcon } from './BrandIcons'
import { contact, sections, social } from '../data/siteData'

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="denim-texture-dark relative overflow-hidden text-white">
      <div
        className="absolute inset-x-0 top-0 border-t-2 border-dashed border-sky/30"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 pb-28 pt-14 sm:px-6 sm:pb-32 sm:pt-16 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3 lg:grid-cols-[1.5fr_0.8fr_1fr] lg:gap-14">
          {/* Brand */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5"
              aria-label="Shahidar — back to home"
            >
              <span className="relative grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-white/10 text-white ring-1 ring-white/15">
                <span
                  className="absolute inset-1 rounded-lg border border-dashed border-white/30"
                  aria-hidden="true"
                />
                <Zap className="relative h-4 w-4" strokeWidth={2.4} aria-hidden="true" />
              </span>
              <span className="font-heading text-lg font-extrabold tracking-[0.2em] text-white">
                SHAHIDAR
              </span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              {sections.footer.description}
            </p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              {social.map((item) => {
                const external = item.href.startsWith('http')
                return (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      {...(external
                        ? { target: '_blank', rel: 'noreferrer noopener' }
                        : {})}
                      aria-label={item.label}
                      title={item.label}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-white/70 transition hover:-translate-y-0.5 hover:border-sky/40 hover:bg-sky hover:text-navy"
                    >
                      <SocialIcon name={item.icon} className="h-4 w-4" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation">
            <h2 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-sky">
              <span className="rivet-dot" aria-hidden="true" />
              Quick Links
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 md:grid-cols-1 lg:grid-cols-2">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
                  >
                    <span
                      className="h-1 w-1 rounded-full bg-sky/40 transition-colors group-hover:bg-sky"
                      aria-hidden="true"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h2 className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-sky">
              <span className="rivet-dot" aria-hidden="true" />
              Get in Touch
            </h2>

            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-start gap-2.5 text-sm text-white/55 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  <span className="break-all">{contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-start gap-2.5 text-sm text-white/55 transition-colors hover:text-white"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky" aria-hidden="true" />
                  {contact.location}
                </a>
              </li>
            </ul>

            <a
              href="#contact"
              className="group mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-sky/40 hover:bg-white/10"
            >
              Start a project
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-dashed border-white/15 pt-6 sm:flex-row">
          <p className="text-center text-xs text-white/40 sm:text-left">
            © {year} Shahidar. All Rights Reserved.
          </p>

          <a
            href="#home"
            className="inline-flex items-center gap-2 text-xs font-medium text-white/45 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
