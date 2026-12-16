import { useState } from 'react'
import { Send, Mail, MapPin, Phone } from 'lucide-react'
import Section from './Section.jsx'
import { profile } from '../data/content.js'
import { GithubIcon, LinkedinIcon } from './Icons.jsx'

// Set VITE_FORMSPREE_ID (e.g. "xabcdefg") in Vercel env vars to send via Formspree.
// Without it, the form falls back to opening the visitor's email client.
const FORM_ID = import.meta.env.VITE_FORMSPREE_ID
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClass =
  'w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none'

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '', website: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }))

  const validate = () => {
    const next = {}
    if (values.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!EMAIL_RE.test(values.email.trim())) next.email = 'Please enter a valid email.'
    if (values.message.trim().length < 10) next.message = 'Message must be at least 10 characters.'
    return next
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return

    // Honeypot: real users never fill this hidden field, so silently drop bots.
    if (values.website) {
      setStatus('sent')
      return
    }

    const found = validate()
    setErrors(found)
    if (Object.keys(found).length) return

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      message: values.message.trim(),
    }

    if (!FORM_ID) {
      const subject = encodeURIComponent(`Portfolio contact from ${payload.name}`)
      const body = encodeURIComponent(`${payload.message}\n\nFrom: ${payload.name} <${payload.email}>`)
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORM_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Request failed')
      setStatus('sent')
      setValues({ name: '', email: '', message: '', website: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section
      id="contact"
      alt
      eyebrow="Contact"
      title="Let's work together"
      subtitle="Have a project, role or idea in mind? Send me a message and I'll get back to you."
    >
      <div className="grid gap-10 rounded-3xl border border-white/10 bg-[#0f1630] p-6 sm:p-10 lg:grid-cols-5">
        <div className="space-y-5 text-slate-300 lg:col-span-2">
          <p className="flex items-center gap-3">
            <Mail size={18} className="text-cyan-400" />
            <a href={`mailto:${profile.email}`} className="hover:text-cyan-400">
              {profile.email}
            </a>
          </p>
          <p className="flex items-center gap-3">
            <Phone size={18} className="text-cyan-400" />
            <a href={`tel:${profile.phone.replace(/-/g, '')}`} className="hover:text-cyan-400">
              {profile.phone}
            </a>
          </p>
          <p className="flex items-center gap-3">
            <MapPin size={18} className="text-cyan-400" /> {profile.location}
          </p>
          <div className="flex gap-4 pt-2">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hover:text-cyan-400"
            >
              <GithubIcon size={26} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="hover:text-cyan-400"
            >
              <LinkedinIcon size={26} />
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} noValidate className="space-y-4 lg:col-span-3">
          <div>
            <label htmlFor="name" className="mb-1 block text-sm text-slate-300">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              maxLength={100}
              value={values.name}
              onChange={onChange}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={inputClass}
            />
            {errors.name && (
              <p id="name-error" className="mt-1 text-sm text-rose-400">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block text-sm text-slate-300">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              maxLength={150}
              value={values.email}
              onChange={onChange}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={inputClass}
            />
            {errors.email && (
              <p id="email-error" className="mt-1 text-sm text-rose-400">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="message" className="mb-1 block text-sm text-slate-300">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              maxLength={2000}
              value={values.message}
              onChange={onChange}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
              className={inputClass}
            />
            {errors.message && (
              <p id="message-error" className="mt-1 text-sm text-rose-400">
                {errors.message}
              </p>
            )}
          </div>

          <div className="hidden" aria-hidden="true">
            <label htmlFor="website">Leave this field empty</label>
            <input
              id="website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={values.website}
              onChange={onChange}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-400 px-6 py-3 font-semibold text-slate-900 transition hover:bg-cyan-300 disabled:opacity-60"
          >
            <Send size={18} /> {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          <p role="status" aria-live="polite" className="text-sm">
            {status === 'sent' && <span className="text-emerald-400">Thanks! Your message was sent.</span>}
            {status === 'error' && (
              <span className="text-rose-400">
                Something went wrong. Please try again or email me directly.
              </span>
            )}
          </p>
        </form>
      </div>
    </Section>
  )
}
