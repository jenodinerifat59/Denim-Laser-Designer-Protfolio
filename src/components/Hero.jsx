import { ArrowRight, Mail, Zap } from 'lucide-react'
import Reveal from './Reveal'
import AssetImage from './AssetImage'
import { profile, stats } from '../data/siteData'

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative overflow-hidden border-b border-dashed border-stitch/70 pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Soft denim-wash background glow */}
      <div
        className="hero-glow pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-32 top-10 -z-10 h-[30rem] w-[30rem] rounded-full bg-sky/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 pb-28 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
          {/* Copy */}
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-stitch/90 bg-white/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-denim shadow-soft backdrop-blur">
              <span className="rivet-dot" aria-hidden="true" />
              {profile.greeting}
            </p>

            <h1
              id="hero-title"
              className="mt-5 font-heading text-[2.45rem] font-extrabold leading-[1.06] tracking-tight text-navy sm:text-5xl lg:text-[3.4rem] xl:text-[3.9rem]"
            >
              {profile.titleParts.lead}{' '}
              <span className="relative inline-block text-denim">
                {profile.titleParts.accent}
                <span
                  className="absolute -bottom-1.5 left-0 w-full border-t-2 border-dashed border-sky/70"
                  aria-hidden="true"
                />
              </span>{' '}
              {profile.titleParts.tail}
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-navy/70 sm:text-lg">
              {profile.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#portfolio"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-denim px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-denim-dark hover:shadow-lift"
              >
                <span className="rivet-dot" aria-hidden="true" />
                View My Portfolio
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-stitch bg-white/90 px-6 py-3.5 text-sm font-semibold text-navy shadow-soft backdrop-blur transition hover:-translate-y-0.5 hover:border-denim/40 hover:bg-white hover:text-denim hover:shadow-lift"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </a>
            </div>
          </Reveal>

          {/* Portrait + machine */}
          <Reveal delay={0.15} className="relative">
            <div className="relative mx-auto w-full max-w-[26rem] pb-8 sm:max-w-[28rem] lg:max-w-[30rem]">
              <div
                className="absolute -inset-5 rounded-[3rem] bg-sky/10 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative rounded-[2rem] border border-white bg-white p-3 shadow-lift">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.55rem] bg-mist">
                  <AssetImage
                    src={profile.portrait}
                    alt={profile.portraitAlt}
                    label="Shahidar — portrait"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />

                  {/* Laser beam accent */}
                  <div className="laser-beam" aria-hidden="true" />

                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy/35 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Frame rivets */}
                <span className="rivet-dot absolute left-1.5 top-1.5" aria-hidden="true" />
                <span className="rivet-dot absolute right-1.5 top-1.5" aria-hidden="true" />
                <span className="rivet-dot absolute bottom-1.5 left-1.5" aria-hidden="true" />
                <span className="rivet-dot absolute bottom-1.5 right-1.5" aria-hidden="true" />
              </div>

              {/* Overlapping Jenologia machine card */}
              <div className="absolute -bottom-2 -left-3 w-40 animate-float-soft sm:-left-8 sm:w-48">
                <div className="overflow-hidden rounded-2xl border-4 border-white bg-white shadow-lift">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-mist">
                    <AssetImage
                      src={profile.machineImage}
                      alt={profile.machineAlt}
                      label="Machine photo"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2.5">
                    <span className="rivet-dot" aria-hidden="true" />
                    <p className="text-[9px] font-semibold uppercase leading-tight tracking-[0.14em] text-denim">
                      Jenologia laser machine
                    </p>
                  </div>
                </div>
              </div>

              {/* Small floating accent badge */}
              <div className="absolute -right-2 top-6 hidden items-center gap-2 rounded-full border border-stitch/80 bg-white/90 px-3.5 py-2 shadow-soft backdrop-blur sm:flex">
                <Zap className="h-3.5 w-3.5 text-sky" aria-hidden="true" />
                <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-navy/65">
                  Laser precision
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Stats strip */}
        <Reveal delay={0.25} className="mt-14 lg:mt-16">
          <dl className="relative grid grid-cols-1 overflow-hidden rounded-2xl border border-stitch/80 bg-white/85 shadow-soft backdrop-blur sm:grid-cols-3">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`relative px-6 py-6 text-center sm:px-8 ${
                  index > 0
                    ? 'border-t border-dashed border-stitch sm:border-l sm:border-t-0'
                    : ''
                }`}
              >
                <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-navy/50">
                  {stat.label}
                </dt>
                <dd className="mt-1.5 font-heading text-3xl font-extrabold tracking-tight text-denim">
                  {stat.value}
                </dd>
                <span
                  className="rivet-dot absolute left-3 top-3 opacity-60"
                  aria-hidden="true"
                />
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      {/* Vertical side label on wide screens */}
      <span
        className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 text-[9px] font-semibold uppercase tracking-[0.5em] text-denim/30 [writing-mode:vertical-rl] xl:block"
        aria-hidden="true"
      >
        Denim · Laser · Wash
      </span>
    </section>
  )
}
