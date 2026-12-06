import { Download, Droplets, FileCheck2, Wind, Zap } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import AssetImage from './AssetImage'
import { profile, sections, services } from '../data/siteData'

const SERVICE_ICONS = {
  Zap,
  Wind,
  Droplets,
  FileCheck2,
}

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="denim-texture relative border-b border-dashed border-stitch/80 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-4 sm:px-6 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16 lg:px-8">
        {/* Portrait */}
        <Reveal>
          <div className="relative mx-auto max-w-sm lg:sticky lg:top-28 lg:max-w-none">
            <div
              className="absolute -inset-3 rounded-[2.2rem] border border-dashed border-denim/25"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[1.8rem] border-4 border-white bg-white shadow-lift">
              <div className="aspect-[4/5] overflow-hidden rounded-[1.45rem] bg-mist">
                <AssetImage
                  src={profile.portrait}
                  alt={profile.portraitAlt}
                  label="Shahidar — portrait"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="absolute -bottom-6 right-3 rounded-2xl border border-stitch/80 bg-white px-5 py-4 shadow-lift sm:right-5">
              <p className="font-heading text-3xl font-extrabold tracking-tight text-denim">
                {profile.yearsLabel}
              </p>
              <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-navy/55">
                Years in denim
              </p>
            </div>

            <span className="rivet-dot absolute -left-1.5 top-8" aria-hidden="true" />
            <span className="rivet-dot absolute -right-1.5 top-8" aria-hidden="true" />
          </div>
        </Reveal>

        {/* Intro + services */}
        <div>
          <Reveal>
            <SectionHeading
              id="about-title"
              eyebrow={sections.about.eyebrow}
              title={sections.about.title}
              description={sections.about.description}
              align="left"
            />

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-navy/65 sm:text-base">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {profile.specialization.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-stitch/90 bg-white/80 px-3 py-1.5 text-[11px] font-medium text-navy/70 shadow-soft backdrop-blur"
                >
                  <span className="rivet-dot" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={profile.cvUrl}
              download
              className="group mt-7 inline-flex items-center gap-2 rounded-full border border-denim/25 bg-white px-5 py-3 text-sm font-semibold text-denim shadow-soft transition hover:-translate-y-0.5 hover:border-denim hover:bg-denim hover:text-white hover:shadow-lift"
            >
              <Download
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              Download CV
            </a>
          </Reveal>

          {/* Services */}
          <div className="mt-12">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="rivet-dot" aria-hidden="true" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-denim">
                  {sections.about.servicesEyebrow}
                </p>
              </div>
              <h3 className="mt-2 font-heading text-xl font-bold tracking-tight text-navy sm:text-2xl">
                {sections.about.servicesTitle}
              </h3>
            </Reveal>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {services.map((service, index) => {
                const Icon = SERVICE_ICONS[service.icon] ?? Zap
                return (
                  <Reveal key={service.title} delay={index * 0.05}>
                    <div className="group relative flex h-full gap-3.5 rounded-2xl border border-white/90 bg-white/80 p-4 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-soft text-denim transition-colors duration-300 group-hover:bg-denim group-hover:text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h4 className="font-heading text-sm font-bold text-navy">
                          {service.title}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-navy/60">
                          {service.description}
                        </p>
                      </div>
                      <span
                        className="rivet-dot absolute right-2.5 top-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </div>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
