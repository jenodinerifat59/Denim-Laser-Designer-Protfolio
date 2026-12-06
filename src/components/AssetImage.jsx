import { useState } from 'react'
import { ImageOff } from 'lucide-react'

/**
 * AssetImage
 * Renders an image and gracefully falls back to a denim-textured
 * placeholder when the file is missing or fails to load.
 */
export default function AssetImage({
  src,
  alt = '',
  label = 'Image',
  className = '',
  loading = 'lazy',
  ...rest
}) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt || label}
        className={`denim-texture relative flex select-none flex-col items-center justify-center gap-2 overflow-hidden p-4 text-center ${className}`}
      >
        <span
          className="pointer-events-none absolute inset-2 rounded-[inherit] border border-dashed border-denim/25"
          aria-hidden="true"
        />
        <ImageOff className="relative h-5 w-5 text-denim/50" aria-hidden="true" />
        <span className="relative max-w-[90%] text-[10px] font-semibold uppercase leading-relaxed tracking-[0.16em] text-denim/70">
          {label}
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  )
}
