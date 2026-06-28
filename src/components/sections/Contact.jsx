import { useState } from 'react'
import SectionWrapper from '../layout/SectionWrapper'
import Input from '../ui/Input'
import Button from '../ui/Button'
import { validateContactForm } from '../../utils/validators'
 
const subjects = [
  { value: '', label: 'Select a subject…' },
  { value: 'sales', label: 'Sales inquiry' },
  { value: 'support', label: 'Technical support' },
  { value: 'billing', label: 'Billing question' },
  { value: 'partnership', label: 'Partnership opportunity' },
  { value: 'other', label: 'Something else' },
]
 
const contactCards = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
    label: 'Email us',
    value: 'hello@flowsync.app',
    href: 'mailto:hello@flowsync.app',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.5h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.09a16 16 0 0 0 6 6l.86-.87a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.5 16.5l.42.42z" />
      </svg>
    ),
    label: 'Call us',
    value: '+92 348-3456765',
    href: 'tel:+18009876543',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    label: 'Visit us',
    value: 'Rawalpindi,Islamabad',
    href: 'https://maps.google.com',
  },
]
 
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
 
  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }
 
  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validateContactForm(form)
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      return
    }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setSuccess(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }
 
  return (
    <SectionWrapper id="contact" background="default">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider mb-3">
          Contact
        </p>
        <h2
          className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white"
          style={{ fontFamily: 'Plus Jakarta Sans' }}
        >
          Get in touch
        </h2>
        <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          Whether you have a question, a feature request, or you just want to say hi — we read every message and reply within 24 hours.
        </p>
      </div>
 
      <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
        {/* Left: contact info */}
        <div className="flex flex-col gap-6">
          <h3
            className="text-xl font-bold text-slate-900 dark:text-white"
            style={{ fontFamily: 'Plus Jakarta Sans' }}
          >
            We'd love to hear from you
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
            Our team is spread across time zones so there's almost always someone available. Expect a thoughtful reply, not a canned response.
          </p>
 
          <div className="space-y-4 mt-2">
            {contactCards.map((card) => (
              <a
                key={card.label}
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 hover:border-violet-300 dark:hover:border-violet-600 hover:shadow-md transition-all duration-200 group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              >
                <div className="w-10 h-10 rounded-lg bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center text-violet-600 dark:text-violet-400 shrink-0 group-hover:scale-110 transition-transform duration-200">
                  {card.icon}
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">
                    {card.label}
                  </p>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200 group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    {card.value}
                  </p>
                </div>
              </a>
            ))}
          </div>
 
          {/* Support hours */}
          <div className="mt-2 p-4 bg-violet-50 dark:bg-violet-900/20 rounded-xl border border-violet-100 dark:border-violet-800">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" aria-hidden="true" />
              <span className="text-xs font-semibold text-violet-700 dark:text-violet-300">Support is online</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Mon–Fri, 9am–6pm PST. Average response time: <strong className="text-slate-700 dark:text-slate-300">under 2 hours</strong>.
            </p>
          </div>
        </div>
 
        {/* Right: form */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-md p-7">
          {success ? (
            <div className="flex flex-col items-center justify-center h-full py-10 gap-4 text-center animate-scale-in">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.5" aria-hidden="true">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                Message sent!
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xs">
                We'll reply within 24 hours. In the meantime, feel free to explore the docs or check our FAQ.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="mt-2 text-sm text-violet-600 dark:text-violet-400 font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <Input
                label="Full name"
                id="contact-name"
                name="contact-name"
                type="text"
                placeholder="Saqlain Ali"
                value={form.name}
                onChange={handleChange('name')}
                error={errors.name}
                required
              />
              <Input
                label="Work email"
                id="contact-email"
                name="contact-email"
                type="email"
                placeholder="Saqlain@company.com"
                value={form.email}
                onChange={handleChange('email')}
                error={errors.email}
                required
              />
 
              {/* Subject select */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Subject <span className="text-red-500" aria-label="required">*</span>
                </label>
                <select
                  id="contact-subject"
                  name="contact-subject"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full rounded-lg border px-4 py-2.5 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200 ${
                    errors.subject
                      ? 'border-red-400 dark:border-red-500'
                      : 'border-slate-200 dark:border-slate-600 hover:border-violet-300 dark:hover:border-violet-600'
                  }`}
                >
                  {subjects.map((s) => (
                    <option key={s.value} value={s.value} disabled={!s.value}>
                      {s.label}
                    </option>
                  ))}
                </select>
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-red-500 flex items-center gap-1" role="alert">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                    </svg>
                    {errors.subject}
                  </p>
                )}
              </div>
 
              {/* Message textarea */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Message <span className="text-red-500" aria-label="required">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Tell us what's on your mind…"
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full rounded-lg border px-4 py-2.5 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all duration-200 ${
                    errors.message
                      ? 'border-red-400 dark:border-red-500'
                      : 'border-slate-200 dark:border-slate-600 hover:border-violet-300 dark:hover:border-violet-600'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-red-500 flex items-center gap-1" role="alert">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                    </svg>
                    {errors.message}
                  </p>
                )}
              </div>
 
              <Button
                type="submit"
                variant="primary"
                size="lg"
                loading={loading}
                className="w-full"
              >
                {loading ? 'Sending…' : 'Send message'}
              </Button>
 
              <p className="text-xs text-center text-slate-400 dark:text-slate-500">
                By submitting you agree to our{' '}
                <a href="#" className="text-violet-600 dark:text-violet-400 hover:underline">
                  Privacy Policy
                </a>
                .
              </p>
            </form>
          )}
        </div>
      </div>
    </SectionWrapper>
  )
}
 
