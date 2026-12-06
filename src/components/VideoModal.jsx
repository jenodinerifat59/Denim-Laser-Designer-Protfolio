import { useEffect, useRef, useState } from 'react'
import { Film, Play } from 'lucide-react'
import Modal from './Modal'

/**
 * VideoModal
 * Native MP4 player in an accessible modal. The video keeps the last
 * selected clip during the exit animation and is paused before closing.
 */
export default function VideoModal({ video, onClose }) {
  const [lastVideo, setLastVideo] = useState(null)
  const videoRef = useRef(null)

  useEffect(() => {
    if (video) setLastVideo(video)
  }, [video])

  // Fall back to the last clip so the exiting modal never goes blank.
  const current = video ?? lastVideo

  const handleClose = () => {
    videoRef.current?.pause()
    onClose()
  }

  return (
    <Modal
      open={Boolean(video)}
      onClose={handleClose}
      labelledBy="video-modal-title"
      className="max-w-4xl"
    >
      {current && (
        <div>
          <div className="bg-navy">
            {current.src ? (
              <video
                ref={videoRef}
                src={current.src}
                poster={current.thumbnail || undefined}
                controls
                playsInline
                preload="metadata"
                className="h-[min(50vh,30rem)] w-full bg-black object-contain"
                aria-label={current.title}
              >
                Your browser does not support embedded videos.
              </video>
            ) : (
              <div className="denim-texture relative flex h-[min(50vh,30rem)] w-full flex-col items-center justify-center gap-3 p-6 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-white text-denim shadow-soft">
                  <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                </span>
                <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-denim/80">
                  <Film className="h-4 w-4" aria-hidden="true" />
                  Video coming soon
                </p>
                <p className="max-w-sm text-xs leading-relaxed text-navy/55">
                  This direct laser print clip will be available here soon.
                </p>
              </div>
            )}
          </div>

          <div className="p-6 pr-16 sm:p-7 sm:pr-20">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-denim">
              Direct laser print
            </p>
            <h3
              id="video-modal-title"
              className="mt-1.5 font-heading text-xl font-extrabold tracking-tight text-navy sm:text-2xl"
            >
              {current.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy/60">
              {current.description}
            </p>
          </div>
        </div>
      )}
    </Modal>
  )
}
