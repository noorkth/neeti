'use client'

import { useForm } from 'react-hook-form'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import {
  Send,
  CheckCircle,
  AlertCircle,
  User,
  Mail,
  Phone,
  Calendar,
  Clock,
  MessageSquare,
  MessageCircle,
  RotateCcw,
} from 'lucide-react'
import { sendConsultationEmail, RateLimitError } from '@/lib/emailService'
import {
  BOOKING_CONCERNS,
  CONSULTATION_MODES,
  PREFERRED_TIME_SLOTS,
  validateOptionalEmail,
  validatePhone,
} from '@/lib/validation'
import { buildBookingWhatsAppUrl } from '@/lib/whatsapp'
import { siteConfig } from '@/data/siteConfig'

// ── Client-side rate limit constants (mirrors server 3/hr) ───────────────────
const CL_MAX_ATTEMPTS = 3
const CL_WINDOW_MS = 60 * 60 * 1000
const LS_KEY_COUNT = 'neeti_rl_count'
const LS_KEY_START = 'neeti_rl_start'
const LS_KEY_BLOCKED = 'neeti_rl_blocked_until'

function getLocalRLState() {
  const blockedUntil = Number(localStorage.getItem(LS_KEY_BLOCKED) || 0)
  const count = Number(localStorage.getItem(LS_KEY_COUNT) || 0)
  const windowStart = Number(localStorage.getItem(LS_KEY_START) || 0)
  const now = Date.now()

  if (blockedUntil && now < blockedUntil) return { blocked: true, blockedUntil }

  if (now - windowStart >= CL_WINDOW_MS) {
    localStorage.removeItem(LS_KEY_COUNT)
    localStorage.removeItem(LS_KEY_START)
    localStorage.removeItem(LS_KEY_BLOCKED)
    return { blocked: false, blockedUntil: 0, count: 0 }
  }

  if (count >= CL_MAX_ATTEMPTS) {
    const until = windowStart + CL_WINDOW_MS
    localStorage.setItem(LS_KEY_BLOCKED, String(until))
    return { blocked: true, blockedUntil: until }
  }

  return { blocked: false, blockedUntil: 0, count, windowStart }
}

function recordSuccessfulAttempt() {
  const now = Date.now()
  const windowStart = Number(localStorage.getItem(LS_KEY_START) || 0)
  let count = Number(localStorage.getItem(LS_KEY_COUNT) || 0)

  if (!windowStart || now - windowStart >= CL_WINDOW_MS) {
    count = 0
    localStorage.setItem(LS_KEY_START, String(now))
  }

  count += 1
  localStorage.setItem(LS_KEY_COUNT, String(count))

  if (count >= CL_MAX_ATTEMPTS) {
    const blockedUntil = Number(localStorage.getItem(LS_KEY_START)) + CL_WINDOW_MS
    localStorage.setItem(LS_KEY_BLOCKED, String(blockedUntil))
  }
}

export default function ConsultationForm({ defaultConcern = '' }) {
  const [status, setStatus] = useState('idle') // 'idle'|'sending'|'success'|'error'|'blocked'
  const [errorMessage, setErrorMessage] = useState('')
  const [submittedSummary, setSubmittedSummary] = useState(null)
  const [blockedUntil, setBlockedUntil] = useState(0)
  const [countdown, setCountdown] = useState('')
  const [todayIso, setTodayIso] = useState('')
  const timerRef = useRef(null)
  const cardRef = useRef(null)

  useEffect(() => {
    setTodayIso(new Date().toISOString().split('T')[0])
    const { blocked, blockedUntil: until } = getLocalRLState()
    if (blocked) {
      setStatus('blocked')
      setBlockedUntil(until)
    }
  }, [])

  useEffect(() => {
    if (status !== 'blocked' || !blockedUntil) return

    function tick() {
      const remaining = blockedUntil - Date.now()
      if (remaining <= 0) {
        localStorage.removeItem(LS_KEY_BLOCKED)
        localStorage.removeItem(LS_KEY_COUNT)
        localStorage.removeItem(LS_KEY_START)
        setStatus('idle')
        setBlockedUntil(0)
        setCountdown('')
        clearInterval(timerRef.current)
        return
      }
      const h = Math.floor(remaining / 3_600_000)
      const m = Math.floor((remaining % 3_600_000) / 60_000)
      const s = Math.floor((remaining % 60_000) / 1_000)
      setCountdown(
        `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
      )
    }

    tick()
    timerRef.current = setInterval(tick, 1000)
    return () => clearInterval(timerRef.current)
  }, [status, blockedUntil])

  const {
    register,
    handleSubmit,
    getValues,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      concern: defaultConcern,
      consultationMode: 'Online (Video Call)',
      preferredDate: '',
      preferredTime: '',
      notes: '',
      privacyConsent: false,
      website: '',
    },
  })

  const scrollCardIntoView = () => {
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }

  const onSubmit = async (data) => {
    setErrorMessage('')

    if (data.website) {
      setSubmittedSummary(data)
      setStatus('success')
      scrollCardIntoView()
      return
    }

    const { blocked, blockedUntil: until } = getLocalRLState()
    if (blocked) {
      setBlockedUntil(until)
      setStatus('blocked')
      scrollCardIntoView()
      return
    }

    setStatus('sending')
    try {
      await sendConsultationEmail(data)
      recordSuccessfulAttempt()
      setSubmittedSummary(data)
      setStatus('success')
      reset({
        name: '',
        phone: '',
        email: '',
        concern: defaultConcern,
        consultationMode: 'Online (Video Call)',
        preferredDate: '',
        preferredTime: '',
        notes: '',
        privacyConsent: false,
        website: '',
      })
      scrollCardIntoView()
    } catch (err) {
      if (err instanceof RateLimitError) {
        localStorage.setItem(LS_KEY_BLOCKED, String(err.retryAfter))
        setBlockedUntil(err.retryAfter)
        setStatus('blocked')
      } else {
        setErrorMessage(
          err?.message ||
            `Could not send your email request right now. Please try “Send via WhatsApp instead” or email ${siteConfig.contact.email}.`
        )
        setStatus('error')
      }
    }
  }

  const handleBookAnother = () => {
    setSubmittedSummary(null)
    setErrorMessage('')
    const { blocked, blockedUntil: until } = getLocalRLState()
    if (blocked) {
      setBlockedUntil(until)
      setStatus('blocked')
    } else {
      setStatus('idle')
    }
  }

  const handleWhatsAppSend = (sourceData) => {
    const data = sourceData || getValues()
    const url = buildBookingWhatsAppUrl(data)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const inputClass = (hasError) =>
    `w-full px-4 py-3 rounded-xl border text-slate-800 text-sm placeholder:text-slate-400 bg-white transition-all duration-200 outline-none focus:ring-2 focus:ring-sage-400/40 ${
      hasError
        ? 'border-red-300 focus:border-red-400'
        : 'border-slate-200 focus:border-sage-400'
    }`

  const labelClass = 'block text-xs font-semibold text-slate-600 mb-1.5 uppercase tracking-wider'
  const errorClass = 'mt-1 text-xs text-red-500 flex items-center gap-1'

  return (
    <section id="contact" className="section-pad bg-cream-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold tracking-widest uppercase mb-4">
            Book a Consultation
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Start Your <span className="gradient-text">Nutrition Journey</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            Submit the form below or message directly on WhatsApp. Neeti typically responds within 24 hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left sidebar */}
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-3xl bg-gradient-to-br from-sage-700 to-slate-900 p-7 text-white shadow-2xl shadow-sage-900/20">
              <h3 className="font-serif font-semibold text-lg mb-5">Get in Touch</h3>

              <div className="space-y-4">
                <a href={siteConfig.contact.phoneHref} className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                    <Phone className="w-4 h-4 text-sage-300" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-[10px] uppercase tracking-wider">Phone / WhatsApp</p>
                    <p className="text-white text-sm font-medium">{siteConfig.contact.phoneDisplay}</p>
                  </div>
                </a>

                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 group">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                    <Mail className="w-4 h-4 text-sage-300" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-[10px] uppercase tracking-wider">Email</p>
                    <p className="text-white text-sm font-medium">{siteConfig.contact.email}</p>
                  </div>
                </a>

                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-sage-300" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-[10px] uppercase tracking-wider">Response Time</p>
                    <p className="text-white text-sm font-medium">{siteConfig.contact.responseTime}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="text-slate-300 text-xs leading-relaxed">
                  Consultations are available in-person (Kathmandu) and online via video call. All sessions are strictly confidential.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h4 className="text-slate-800 font-semibold text-sm mb-4">What to Expect</h4>
              <ul className="space-y-3">
                {[
                  'Initial 45-minute deep-dive clinical assessment',
                  'Personalised Nepal-friendly meal plan around your labs & routine',
                  'Follow-up support & sustainable plan adjustments',
                  'Evidence-based, medication-aware guidance',
                ].map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-slate-600 text-xs leading-relaxed">
                    <CheckCircle className="w-3.5 h-3.5 text-sage-500 mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Streamlined Booking Form or Confirmation Card */}
          <div className="lg:col-span-3" ref={cardRef}>
            <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-6 sm:p-8">
              {status === 'success' ? (
                <div role="status" aria-live="polite" className="py-6 text-center space-y-6">
                  <div className="w-16 h-16 rounded-full bg-sage-100 border border-sage-200 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-9 h-9 text-sage-600" aria-hidden="true" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                      Consultation Request Received!
                    </h3>
                    <p className="text-slate-600 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                      Thank you{submittedSummary?.name ? `, ${submittedSummary.name}` : ''}. Neeti Kayastha will reach out within{' '}
                      <strong>24 hours</strong> to confirm your appointment.
                    </p>
                  </div>

                  {submittedSummary && (
                    <dl className="text-left rounded-2xl bg-sage-50 border border-sage-200 p-5 space-y-2 text-xs sm:text-sm max-w-md mx-auto">
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Concern</dt>
                        <dd className="font-semibold text-slate-800 text-right">{submittedSummary.concern}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-slate-500">Mode</dt>
                        <dd className="font-semibold text-slate-800 text-right">{submittedSummary.consultationMode}</dd>
                      </div>
                      {submittedSummary.preferredDate && (
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-500">Preferred Date</dt>
                          <dd className="font-semibold text-slate-800 text-right">{submittedSummary.preferredDate}</dd>
                        </div>
                      )}
                      {submittedSummary.preferredTime && (
                        <div className="flex justify-between gap-4">
                          <dt className="text-slate-500">Preferred Time</dt>
                          <dd className="font-semibold text-slate-800 text-right">{submittedSummary.preferredTime}</dd>
                        </div>
                      )}
                    </dl>
                  )}

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => handleWhatsAppSend(submittedSummary)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      Also message on WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={handleBookAnother}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" aria-hidden="true" />
                      Submit another request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  {/* Honeypot anti-bot field */}
                  <div
                    aria-hidden="true"
                    style={{
                      position: 'absolute',
                      left: '-9999px',
                      width: '1px',
                      height: '1px',
                      overflow: 'hidden',
                    }}
                  >
                    <label htmlFor="website">Leave this blank</label>
                    <input id="website" type="text" autoComplete="off" tabIndex={-1} {...register('website')} />
                  </div>

                  {/* Full Name + Phone */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className={labelClass}>
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" aria-hidden="true" /> Full Name *
                        </span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        placeholder="Your full name"
                        className={inputClass(errors.name)}
                        {...register('name', { required: 'Full name is required' })}
                      />
                      {errors.name && (
                        <p className={errorClass}>
                          <AlertCircle className="w-3 h-3" aria-hidden="true" />
                          {errors.name.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className={labelClass}>
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" aria-hidden="true" /> Phone Number *
                        </span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="+977 9808531814"
                        className={inputClass(errors.phone)}
                        {...register('phone', {
                          required: 'Phone number is required',
                          validate: validatePhone,
                        })}
                      />
                      {errors.phone && (
                        <p className={errorClass}>
                          <AlertCircle className="w-3 h-3" aria-hidden="true" />
                          {errors.phone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Optional Email */}
                  <div>
                    <label htmlFor="email" className={labelClass}>
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3" aria-hidden="true" /> Email Address{' '}
                        <span className="text-slate-400 font-normal normal-case">(optional)</span>
                      </span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="your@email.com"
                      className={inputClass(errors.email)}
                      {...register('email', { validate: validateOptionalEmail })}
                    />
                    {errors.email && (
                      <p className={errorClass}>
                        <AlertCircle className="w-3 h-3" aria-hidden="true" />
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  {/* Concern */}
                  <div>
                    <label htmlFor="concern" className={labelClass}>
                      Primary Concern *
                    </label>
                    <select
                      id="concern"
                      className={inputClass(errors.concern)}
                      {...register('concern', { required: 'Please select your primary concern' })}
                    >
                      <option value="">Select a nutrition service or concern</option>
                      {BOOKING_CONCERNS.map(item => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                    {errors.concern && (
                      <p className={errorClass}>
                        <AlertCircle className="w-3 h-3" aria-hidden="true" />
                        {errors.concern.message}
                      </p>
                    )}
                  </div>

                  {/* Consultation Mode */}
                  <div>
                    <span className={labelClass}>Consultation Mode *</span>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {CONSULTATION_MODES.map(mode => (
                        <label
                          key={mode}
                          className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/60 hover:border-sage-300 cursor-pointer text-sm text-slate-800"
                        >
                          <input
                            type="radio"
                            value={mode}
                            className="accent-sage-600 w-4 h-4"
                            {...register('consultationMode', {
                              required: 'Please select a consultation mode',
                            })}
                          />
                          <span>{mode}</span>
                        </label>
                      ))}
                    </div>
                    {errors.consultationMode && (
                      <p className={errorClass}>
                        <AlertCircle className="w-3 h-3" aria-hidden="true" />
                        {errors.consultationMode.message}
                      </p>
                    )}
                  </div>

                  {/* Preferred Date + Time */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="preferredDate" className={labelClass}>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" aria-hidden="true" /> Preferred Date
                        </span>
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        min={todayIso || undefined}
                        className={inputClass(errors.preferredDate)}
                        {...register('preferredDate')}
                      />
                    </div>

                    <div>
                      <label htmlFor="preferredTime" className={labelClass}>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" aria-hidden="true" /> Preferred Time
                        </span>
                      </label>
                      <select
                        id="preferredTime"
                        className={inputClass(errors.preferredTime)}
                        {...register('preferredTime')}
                      >
                        <option value="">Select preferred time slot</option>
                        {PREFERRED_TIME_SLOTS.map(slot => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Additional Notes */}
                  <div>
                    <label htmlFor="notes" className={labelClass}>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3 h-3" aria-hidden="true" /> Additional Notes{' '}
                        <span className="text-slate-400 font-normal normal-case">(optional)</span>
                      </span>
                    </label>
                    <textarea
                      id="notes"
                      rows={3}
                      maxLength={2000}
                      placeholder="Briefly share your goals or questions (detailed medical reports can be shared during your consultation)..."
                      className={`resize-none ${inputClass(errors.notes)}`}
                      {...register('notes')}
                    />
                  </div>

                  {/* Privacy Consent */}
                  <div>
                    <label className="flex items-start gap-2.5 text-xs text-slate-600 leading-relaxed cursor-pointer">
                      <input
                        id="privacyConsent"
                        type="checkbox"
                        className="mt-0.5 accent-sage-600 w-4 h-4 shrink-0"
                        {...register('privacyConsent', {
                          required: 'Please confirm privacy consent to submit your inquiry',
                        })}
                      />
                      <span>
                        I consent to sharing these details so Neeti Kayastha can respond to my consultation request. Read our{' '}
                        <Link href="/privacy" className="text-sage-700 font-semibold underline underline-offset-2">
                          Privacy Note
                        </Link>
                        . *
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p className={errorClass}>
                        <AlertCircle className="w-3 h-3" aria-hidden="true" />
                        {errors.privacyConsent.message}
                      </p>
                    )}
                  </div>

                  {/* Visible inline Error / Blocked feedback right next to the Submit button */}
                  {status === 'error' && (
                    <div role="alert" className="flex items-start gap-3 p-4 rounded-2xl bg-red-50 border border-red-200">
                      <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-red-800 font-semibold text-sm">Could not send via email</p>
                        <p className="text-red-700 text-xs mt-0.5 leading-relaxed">
                          {errorMessage}
                        </p>
                      </div>
                    </div>
                  )}

                  {status === 'blocked' && (
                    <div role="alert" className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-300">
                      <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" aria-hidden="true" />
                      <div>
                        <p className="text-amber-900 font-semibold text-sm">Too Many Requests</p>
                        <p className="text-amber-700 text-xs mt-0.5">
                          You have reached the maximum of {CL_MAX_ATTEMPTS} email requests per hour. Please try again in{' '}
                          <span className="font-mono font-bold text-amber-900">{countdown || '—'}</span> or click WhatsApp below.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Dual Action Buttons (spaced safely above mobile floating WhatsApp) */}
                  <div className="space-y-3 pt-1 pb-2">
                    <button
                      id="submit-consultation-btn"
                      type="submit"
                      disabled={status === 'sending' || status === 'blocked'}
                      className="w-full flex items-center justify-center gap-2 px-7 py-4 bg-sage-600 hover:bg-sage-700 disabled:bg-slate-300 text-white font-semibold rounded-2xl shadow-lg shadow-sage-600/25 hover:shadow-sage-600/40 transition-all duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:translate-y-0"
                    >
                      {status === 'sending' ? (
                        <>
                          <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                          Sending…
                        </>
                      ) : status === 'blocked' ? (
                        <>
                          <AlertCircle className="w-4 h-4" aria-hidden="true" />
                          Blocked — try again in {countdown}
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" aria-hidden="true" />
                          Submit Consultation Request
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleWhatsAppSend()}
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 font-semibold text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                      Send via WhatsApp instead
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
