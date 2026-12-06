import { motion, useReducedMotion } from 'framer-motion'
import { Play } from 'lucide-react'
import AssetImage from './AssetImage'

/**
 * VideoCard — one direct laser print video.
 * Clicking the thumbnail or the "Watch Video" button opens the modal.
 */
export default function VideoCard({ video, onPlay }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      whileHover={reduceMotion ? undefined : { y: -6 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stitch/80 bg-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
    >
      <button
        type="button"
        onClick={onPlay}
        className="relative block aspect-video w-full overflow-hidden bg-navy text-left"
        aria-label={`Play video: ${video.title}`}
      >
        {video.thumbnail ? (
          <AssetImage
            src={video.thumbnail}
            alt={`${video.title} video thumbnail`}
            label="Laser print preview"
            className="h-full w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
        ) : (
          <span
            role="img"
            aria-label={`${video.title} — video placeholder`}
            className="denim-texture absolute inset-0 block"
          >
            <span className="absolute bottom-3 left-3 right-20 text-left text-[9px] font-semibold uppercase tracking-[0.14em] text-white/85">
              Laser print preview
            </span>
          </span>
        )}

        <span
          className="absolute inset-0 bg-gradient-to-t from-navy/70 via-navy/10 to-navy/25 transition-opacity duration-300 group-hover:opacity-80"
          aria-hidden="true"
        />

        <span className="absolute inset-0 grid place-items-center">
          <span className="relative grid h-16 w-16 place-items-center rounded-full border border-white/70 bg-white/95 text-denim shadow-lift transition-transform duration-300 group-hover:scale-110">
            <span
              className="absolute inset-0 rounded-full border border-dashed border-white/70"
              aria-hidden="true"
            />
            <Play className="ml-1 h-6 w-6 fill-current" aria-hidden="true" />
          </span>
        </span>

        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-denim shadow-soft backdrop-blur">
          <span className="rivet-dot" aria-hidden="true" />
          Laser print
        </span>

        <span className="absolute bottom-3 right-3 rounded-full bg-navy/70 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur">
          MP4
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-base font-bold tracking-tight text-navy sm:text-lg">
          {video.title}
        </h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-navy/60">
          {video.description}
        </p>

        <button
          type="button"
          onClick={onPlay}
          className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-semibold text-denim transition-colors hover:text-denim-dark"
        >
          Watch Video
          <Play
            className="h-3.5 w-3.5 fill-current transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </motion.article>
  )
}
