import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import AssetImage from './AssetImage'

/**
 * DesignCard — one Photoshop sample.
 * The image and the "View Project" button both open the lightbox.
 */
export default function DesignCard({ design, onView }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-stitch/80 bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
    >
      <button
        type="button"
        onClick={onView}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-mist text-left"
        aria-label={`View project: ${design.title}`}
      >
        <AssetImage
          src={design.image}
          alt={design.alt || design.title}
          label={design.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-denim shadow-soft backdrop-blur">
          <span className="rivet-dot" aria-hidden="true" />
          Photoshop
        </span>

        <span
          className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-white/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-lg font-bold tracking-tight text-navy">
          {design.title}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-navy/60">
          {design.description}
        </p>

        <button
          type="button"
          onClick={onView}
          className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-denim transition-colors hover:text-denim-dark"
        >
          View Project
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>

      <span
        className="rivet-dot absolute right-3 top-3 opacity-80"
        aria-hidden="true"
      />
    </motion.article>
  )
}
