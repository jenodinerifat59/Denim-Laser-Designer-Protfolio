import { useCallback, useEffect, useState } from 'react'
import { ExternalLink, Film, Layers } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import Modal from './Modal'
import AssetImage from './AssetImage'
import DesignCard from './DesignCard'
import VideoCard from './VideoCard'
import VideoModal from './VideoModal'
import { designs, sections, videos } from '../data/siteData'

/**
 * DesignLightbox — keeps the last design rendered while the modal exits.
 */
function DesignLightbox({ design, onClose }) {
  const [lastDesign, setLastDesign] = useState(null)

  useEffect(() => {
    if (design) setLastDesign(design)
  }, [design])

  const current = design ?? lastDesign

  return (
    <Modal
      open={Boolean(design)}
      onClose={onClose}
      labelledBy="design-lightbox-title"
      className="max-w-5xl"
    >
      {current && (
        <div>
          <div className="bg-navy">
            <AssetImage
              src={current.image}
              alt={current.alt || current.title}
              label={current.title}
              className="h-[45vh] min-h-[15rem] w-full bg-navy object-contain sm:h-[55vh]"
            />
          </div>

          <div className="p-6 pr-16 sm:p-8 sm:pr-20">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-denim">
              Photoshop design
            </p>
            <h3
              id="design-lightbox-title"
              className="mt-1.5 font-heading text-2xl font-extrabold tracking-tight text-navy"
            >
              {current.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/60">
              {current.description}
            </p>

            {current.link && (
              <a
                href={current.link}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-denim transition hover:text-denim-dark"
              >
                Open full project
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      )}
    </Modal>
  )
}

export default function Portfolio() {
  const [selectedDesign, setSelectedDesign] = useState(null)
  const [selectedVideo, setSelectedVideo] = useState(null)

  const closeDesign = useCallback(() => setSelectedDesign(null), [])
  const closeVideo = useCallback(() => setSelectedVideo(null), [])

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-title"
      className="relative overflow-hidden bg-white py-20 sm:py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-sky/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="portfolio-title"
            eyebrow={sections.portfolio.eyebrow}
            title={sections.portfolio.title}
            description={sections.portfolio.description}
          />
        </Reveal>

        {/* A. Photoshop samples */}
        <div className="mt-14">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-denim">
                <span className="rivet-dot" aria-hidden="true" />
                A · Photoshop
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                {sections.portfolio.designsTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-navy/60">
                {sections.portfolio.designsDescription}
              </p>
            </div>

            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-stitch/80 bg-mist px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-denim">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              {designs.length} projects
            </span>
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {designs.map((design, index) => (
              <Reveal key={design.id} delay={index * 0.07} className="h-full">
                <DesignCard
                  design={design}
                  onView={() => setSelectedDesign(design)}
                />
              </Reveal>
            ))}
          </div>
        </div>

        {/* B. Direct laser print videos */}
        <Reveal className="mt-20">
          <div className="denim-texture relative overflow-hidden rounded-[2rem] border border-stitch/80 p-5 shadow-soft sm:p-8 lg:p-10">
            <span
              className="pointer-events-none absolute inset-2.5 rounded-[1.5rem] border border-dashed border-denim/15"
              aria-hidden="true"
            />

            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-xl">
                <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-denim">
                  <span className="rivet-dot" aria-hidden="true" />
                  B · Direct laser printing
                </p>
                <h3 className="mt-2 font-heading text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                  {sections.portfolio.videosTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/60">
                  {sections.portfolio.videosDescription}
                </p>
              </div>

              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-stitch/80 bg-white/80 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-denim backdrop-blur">
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                {videos.length} videos
              </span>
            </div>

            <div className="relative mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video, index) => (
                <Reveal key={video.id} delay={index * 0.07} className="h-full">
                  <VideoCard video={video} onPlay={() => setSelectedVideo(video)} />
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <DesignLightbox design={selectedDesign} onClose={closeDesign} />
      <VideoModal video={selectedVideo} onClose={closeVideo} />
    </section>
  )
}
