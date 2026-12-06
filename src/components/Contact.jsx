import { useState } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import emailjs from '@emailjs/browser'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import { FacebookIcon, LinkedinIcon, WhatsAppIcon } from './BrandIcons'
import { contact, sections } from '../data/siteData'

/* ------------------------------------------------------------------
   EmailJS configuration (create a .env file — see .env.example)
   ------------------------------------------------------------------ */
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const EMAILJS_READY = Boolean(
  EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY,
)

const INITIAL_VALUES = { name: '', email: '', subject: '', message: '' }

const whatsappHref = `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
  contact.whatsappMessage,
)}`

const prettyUrl = (url) =>
  url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

const CONTACT_ITEMS = [
  {
    label: 'Email',
    value: contact.email,
    href: `mailto:${contact.email}`,
    Icon: Mail,
  },
  {
    label: 'Phone',
    value: contact.phone,
    href: `tel:${contact.phone.replace(/[^+\d]/g, '')}`,
    Icon: Phone,
  },
  {
    label: 'WhatsApp',
    value: 'Chat on WhatsApp',
    href: whatsappHref,
    Icon: WhatsAppIcon,
    external: true,
  },
  {
    label: 'Facebook',
    value: prettyUrl(contact.facebook),
    href: contact.facebook,
    Icon: FacebookIcon,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: prettyUrl(contact.linkedin),
    href: contact.linkedin,
    Icon: LinkedinIcon,
    external: true,
  },
  {
    label: 'Location',
    value: contact.location,
    href: contact.mapUrl,
    Icon: MapPin,
    external: true,
  },
]

function validate(values) {
  const errors = {}

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name.'
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject.'
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please add a few details (at least 10 characters).'
  }

  return errors
}

function FormField({
  id,
  label,
  name,
  value,
  onChange,
  error,
  type = 'text',
  placeholder,
  autoComplete,
  textarea = false,
  rows = 5,
}) {
  const fieldClasses = `w-full rounded-xl border bg-mist/50 px-4 py-3 text-sm text-navy placeholder:text-navy/35 transition-colors focus:border-denim focus:bg-white ${
    error ? 'border-red-400' : 'border-stitch/80'
  }`

  return (
    <div className={textarea ? 'sm:col-span-2' : ''}>
      <label
        htmlFor={id}
        className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-navy/60"
      >
        {label}
      </label>

      {textarea ? (
        <textarea
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          rows={rows}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${fieldClasses} resize-y`}
        />
      ) : (
        <input
          id={id}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={fieldClasses}
        />
      )}

      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
        >
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [feedback, setFeedback] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: undefined }))
    if (status !== 'sending') {
      setStatus('idle')
      setFeedback('')
    }
  }

  /**
   * handleSubmit
   * -------------------------------------------------------------
   * 1. Validate the fields in the browser.
   * 2. If the EmailJS environment variables are present, send the
   *    message through EmailJS.
   * 3. If they are not configured yet, fall back to opening the
   *    visitor's email client with the message pre-filled — so the
   *    form still works out of the box.
   *
   * EMAILJS SETUP
   *   Create a free account at https://www.emailjs.com, then add an
   *   email service + template. In the template use:
   *     {{from_name}} {{reply_to}} {{subject}} {{message}}
   *   Copy your IDs into a `.env` file in the project root:
   *     VITE_EMAILJS_SERVICE_ID=...
   *     VITE_EMAILJS_TEMPLATE_ID=...
   *     VITE_EMAILJS_PUBLIC_KEY=...
   *   Restart the dev server after changing .env.
   *
   * FORMSPREE ALTERNATIVE
   *   Replace the EmailJS block below with:
   *     const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
   *       method: 'POST',
   *       headers: {
   *         'Content-Type': 'application/json',
   *         Accept: 'application/json',
   *       },
   *       body: JSON.stringify(values),
   *     })
   *     if (!response.ok) throw new Error('Formspree request failed')
   * -------------------------------------------------------------
   */
  const handleSubmit = async (event) => {
    event.preventDefault()

    const nextErrors = validate(values)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setFeedback('Please fix the highlighted fields and try again.')

      // Move focus to the first invalid field so keyboard and screen-reader
      // users land on the problem instead of staying on the submit button.
      const firstInvalid = ['name', 'email', 'subject', 'message'].find(
        (field) => nextErrors[field],
      )
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    setStatus('sending')
    setFeedback('')

    try {
      if (EMAILJS_READY) {
        // ---- EmailJS path -------------------------------------
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          {
            from_name: values.name.trim(),
            reply_to: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          },
          { publicKey: EMAILJS_PUBLIC_KEY },
        )

        setStatus('success')
        setFeedback(
          "Thanks for reaching out. Your message has been sent — I'll reply within one business day.",
        )
        setValues(INITIAL_VALUES)
      } else {
        // ---- No EmailJS keys yet: mailto fallback -------------
        // Small delay so the loading state is visible before the
        // browser hands over to the visitor's email client.
        await new Promise((resolve) => setTimeout(resolve, 500))

        const body = [
          `Name: ${values.name.trim()}`,
          `Email: ${values.email.trim()}`,
          '',
          values.message.trim(),
        ].join('\n')

        window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
          values.subject.trim(),
        )}&body=${encodeURIComponent(body)}`

        setStatus('success')
        setFeedback(
          `Your email app should open with the message ready to send. If it doesn't, email ${contact.email} directly.`,
        )
      }
    } catch (error) {
      console.error('Contact form error:', error)
      setStatus('error')
      setFeedback(
        `Sorry, the message could not be sent. Please try again or email ${contact.email} directly.`,
      )
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden bg-gradient-to-b from-white via-mist to-mist py-20 sm:py-24"
    >
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-sky/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            id="contact-title"
            eyebrow={sections.contact.eyebrow}
            title={sections.contact.title}
            description={sections.contact.description}
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10">
          {/* Contact cards */}
          <Reveal>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {CONTACT_ITEMS.map((item) => {
                const { Icon } = item
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(item.external
                      ? { target: '_blank', rel: 'noreferrer noopener' }
                      : {})}
                    className="group relative flex items-start gap-3 rounded-2xl border border-stitch/70 bg-white/90 p-4 shadow-soft backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-denim/30 hover:shadow-lift"
                  >
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-mist text-denim transition-colors duration-300 group-hover:bg-denim group-hover:text-white">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>

                    <span className="min-w-0">
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.18em] text-navy/45">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block break-words text-[13px] font-medium leading-snug text-navy [overflow-wrap:anywhere]">
                        {item.value}
                      </span>
                    </span>

                    <ArrowUpRight
                      className="ml-auto h-4 w-4 shrink-0 text-navy/25 transition-colors group-hover:text-denim"
                      aria-hidden="true"
                    />
                  </a>
                )
              })}
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-dashed border-stitch bg-white/60 p-4 text-xs leading-relaxed text-navy/55">
              <span className="rivet-dot mt-1" aria-hidden="true" />
              <p>
                Prefer email? Write directly to{' '}
                <a
                  href={`mailto:${contact.email}`}
                  className="font-semibold text-denim underline decoration-dashed underline-offset-4 hover:text-denim-dark"
                >
                  {contact.email}
                </a>
                . Factory and brand enquiries are welcome.
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <div className="relative rounded-3xl border border-stitch/80 bg-white p-6 shadow-lift sm:p-8">
              <span
                className="pointer-events-none absolute inset-2 rounded-[1.15rem] border border-dashed border-denim/10"
                aria-hidden="true"
              />

              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    id="contact-name"
                    name="name"
                    label="Name"
                    value={values.name}
                    onChange={handleChange}
                    error={errors.name}
                    placeholder="Your full name"
                    autoComplete="name"
                  />
                  <FormField
                    id="contact-email"
                    name="email"
                    label="Email"
                    type="email"
                    value={values.email}
                    onChange={handleChange}
                    error={errors.email}
                    placeholder="you@company.com"
                    autoComplete="email"
                  />
                </div>

                <FormField
                  id="contact-subject"
                  name="subject"
                  label="Subject"
                  value={values.subject}
                  onChange={handleChange}
                  error={errors.subject}
                  placeholder="Wash development / sample request"
                  autoComplete="off"
                />

                <FormField
                  id="contact-message"
                  name="message"
                  label="Message"
                  value={values.message}
                  onChange={handleChange}
                  error={errors.message}
                  placeholder="Tell me about the wash, quantity and timeline…"
                  textarea
                  rows={5}
                />

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-denim px-6 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-denim-dark hover:shadow-lift disabled:cursor-not-allowed disabled:translate-y-0 disabled:opacity-70"
                >
                  {status === 'sending' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-4 w-4" aria-hidden="true" />
                  )}
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>

                {feedback && (
                  <p
                    role={status === 'error' ? 'alert' : 'status'}
                    aria-live="polite"
                    className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                      status === 'error'
                        ? 'border-red-200 bg-red-50 text-red-700'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {status === 'error' ? (
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span>{feedback}</span>
                  </p>
                )}

                <p className="text-center text-[10px] leading-relaxed text-navy/35">
                  Your details are only used to reply to this enquiry.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
