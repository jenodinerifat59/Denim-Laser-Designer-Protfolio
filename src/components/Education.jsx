import { GraduationCap } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { education, sections } from '../data/siteData'

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="denim-texture relative border-y border-dashed border-stitch/80 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="education-title"
            eyebrow={sections.education.eyebrow}
            title={sections.education.title}
            description={sections.education.description}
          />
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-4xl">
          {/* Timeline rails */}
          <span
            className="absolute bottom-2 left-[7px] top-2 w-0 border-l-2 border-dashed border-denim/25 md:hidden"
            aria-hidden="true"
          />
          <span
            className="absolute bottom-2 left-1/2 top-2 hidden w-0 -translate-x-1/2 border-l-2 border-dashed border-denim/25 md:block"
            aria-hidden="true"
          />

          <ol className="space-y-8 md:space-y-12">
            {education.map((item, index) => {
              const isRight = index % 2 === 1

              return (
                <li
                  key={`${item.degree}-${item.year}`}
                  className="relative pl-8 md:grid md:grid-cols-2 md:gap-14 md:pl-0"
                >
                  {/* Rivet node */}
                  <span
                    className="rivet-dot absolute left-[7px] top-7 z-10 h-2.5 w-2.5 -translate-x-1/2 md:left-1/2 md:top-8"
                    aria-hidden="true"
                  />

                  <div
                    className={
                      isRight
                        ? 'md:col-start-2 md:pl-2'
                        : 'md:col-start-1 md:row-start-1 md:pr-2'
                    }
                  >
                    <Reveal delay={index * 0.08}>
                      <article className="relative overflow-hidden rounded-2xl border border-white bg-white/90 p-6 shadow-soft backdrop-blur sm:p-7">
                        <span
                          className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-denim/10"
                          aria-hidden="true"
                        />

                        <div className="relative flex items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full bg-sky-soft px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-denim">
                            <span className="rivet-dot" aria-hidden="true" />
                            {item.year}
                          </span>
                          <GraduationCap
                            className="h-5 w-5 text-denim/30"
                            aria-hidden="true"
                          />
                        </div>

                        <h3 className="relative mt-4 font-heading text-lg font-bold leading-snug tracking-tight text-navy">
                          {item.degree}
                        </h3>
                        <p className="relative mt-1 text-sm font-medium text-navy/55">
                          {item.institution}
                        </p>

                        {item.training?.length > 0 && (
                          <div className="relative mt-4 border-t border-dashed border-stitch pt-4">
                            <p className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-navy/45">
                              <span className="rivet-dot" aria-hidden="true" />
                              Professional Training
                            </p>
                            <ul className="mt-3 space-y-2">
                              {item.training.map((training) => (
                                <li
                                  key={training}
                                  className="flex gap-2 text-xs leading-relaxed text-navy/65"
                                >
                                  <span
                                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky"
                                    aria-hidden="true"
                                  />
                                  {training}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </article>
                    </Reveal>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
