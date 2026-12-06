import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'
import { sections, skills } from '../data/siteData'

function SkillBar({ name, percent, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduceMotion = useReducedMotion()

  return (
    <div ref={ref}>
      <div className="mb-2 flex items-end justify-between gap-3">
        <span className="flex items-center gap-2 text-sm font-medium text-navy/85">
          <span className="rivet-dot" aria-hidden="true" />
          {name}
        </span>
        <span className="font-heading text-xs font-bold tabular-nums text-denim">
          {percent}%
        </span>
      </div>

      <div
        className="h-2.5 overflow-hidden rounded-full bg-white ring-1 ring-inset ring-stitch/70"
        role="progressbar"
        aria-label={name}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-denim via-denim to-sky"
          initial={{ width: 0 }}
          animate={inView ? { width: `${percent}%` } : undefined}
          transition={{
            duration: reduceMotion ? 0 : 1.1,
            delay: reduceMotion ? 0 : index * 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      <div
        className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-sky/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-8">
        <Reveal>
          <SectionHeading
            id="skills-title"
            eyebrow={sections.skills.eyebrow}
            title={sections.skills.title}
            description={sections.skills.description}
            align="left"
          />

          <div className="relative mt-8 rounded-2xl border border-dashed border-stitch bg-mist/70 p-5">
            <div className="flex items-center gap-2.5">
              <span className="rivet-dot" aria-hidden="true" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-denim">
                Production standard
              </p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-navy/60">
              {sections.skills.note}
            </p>
            <span
              className="rivet-dot absolute bottom-2 right-2 opacity-60"
              aria-hidden="true"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative space-y-6 rounded-3xl border border-stitch/80 bg-white p-6 shadow-soft sm:p-8">
            <span
              className="pointer-events-none absolute inset-2 rounded-[1.15rem] border border-dashed border-denim/10"
              aria-hidden="true"
            />
            {skills.map((skill, index) => (
              <SkillBar
                key={skill.name}
                name={skill.name}
                percent={skill.percent}
                index={index}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
