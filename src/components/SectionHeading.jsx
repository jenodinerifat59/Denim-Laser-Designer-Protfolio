/**
 * SectionHeading
 * Eyebrow + heading + contrast-stitch divider + optional description.
 * Pass an `id` so the section can use aria-labelledby.
 */
export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className = '',
}) {
  const centered = align === 'center'

  return (
    <div
      className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.24em] ${
            centered ? 'justify-center' : ''
          } ${light ? 'text-sky' : 'text-denim'}`}
        >
          <span className="rivet-dot" aria-hidden="true" />
          {eyebrow}
        </p>
      )}

      <h2
        id={id}
        className={`mt-3 font-heading text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>

      <div
        className={`stitch-divider mt-5 ${centered ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />

      {description && (
        <p
          className={`mt-5 text-sm leading-relaxed sm:text-base ${
            light ? 'text-white/70' : 'text-navy/65'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
