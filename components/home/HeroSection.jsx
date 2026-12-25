import Link from 'next/link'
import Image from 'next/image'
import { ArrowDown, Star, Award, Users, Clock, MessageCircle, Phone, Activity } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'
import { heroAffiliations } from '@/data/credentials'
import { buildWhatsAppUrl } from '@/lib/whatsapp'

const stats = [
  { icon: Clock, value: '8+', label: 'Years Experience' },
  { icon: Users, value: '3000+', label: 'Clients Counselled' },
  { icon: Award, value: 'PhD', label: 'Scholar' },
  { icon: Star, value: '100%', label: 'Personalised Care' },
]

/**
 * Full-viewport hero section with dark botanical gradient,
 * high-conversion CTA hierarchy (Book, Free Screening, WhatsApp, Call),
 * stats, and profile card.
 */
export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden hero-bg"
    >
      {/* Decorative orbs */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="float-anim absolute top-1/4 right-1/4 w-72 h-72 rounded-full bg-sage-500/10 blur-3xl" />
        <div className="float-anim-slow absolute bottom-1/3 left-1/6 w-96 h-96 rounded-full bg-sage-400/8 blur-3xl" />
        <div className="float-anim absolute top-1/2 right-1/8 w-48 h-48 rounded-full bg-gold-400/8 blur-2xl" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle, #a3c0a3 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-28 pb-20 grid lg:grid-cols-2 gap-14 items-center">
        {/* Left: copy */}
        <div className="space-y-7">
          <div className="animate-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full border border-sage-400/30 bg-sage-400/10 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-sage-400 animate-pulse" />
            <span className="text-sage-300 text-xs font-semibold tracking-widest uppercase">
              Clinical Dietician &amp; Registered Nurse • Kathmandu, Nepal
            </span>
          </div>

          <div className="animate-fade-up delay-100 space-y-3">
            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.08]">
              Neeti
              <br />
              <span className="gradient-text">Kayastha</span>
            </h1>
            <p className="text-slate-200 text-lg lg:text-xl font-light leading-relaxed max-w-xl">
              Transforming lives through{' '}
              <strong className="text-white font-semibold">evidence-based clinical nutrition</strong>{' '}
              and compassionate care — practical Nepal-friendly diet plans for PMOS/PCOS, fertility, pregnancy, weight, and chronic health.
            </p>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="animate-fade-up delay-200 space-y-3">
            <div className="flex flex-wrap gap-3.5">
              <Link
                id="hero-book-cta"
                href="#contact"
                className="group px-7 py-3.5 bg-sage-500 hover:bg-sage-600 text-white font-semibold rounded-2xl shadow-xl shadow-sage-700/40 hover:shadow-sage-600/60 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
              >
                Book a Consultation
                <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
              </Link>
              <Link
                id="hero-screening-cta"
                href="/assessment"
                className="px-6 py-3.5 border border-sage-300/40 hover:border-sage-200 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-2xl backdrop-blur-sm transition-all duration-300 flex items-center gap-2"
              >
                <Activity className="w-4 h-4 text-sage-300" aria-hidden="true" />
                Free Screening
              </Link>
            </div>

            {/* Direct Action Links: WhatsApp + Call */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1 text-sm">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-emerald-300 hover:text-emerald-200 font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                WhatsApp Consultation
              </a>
              <span className="text-white/25 hidden sm:inline">|</span>
              <a
                href={siteConfig.contact.phoneHref}
                className="inline-flex items-center gap-2 text-slate-200 hover:text-white font-medium transition-colors"
              >
                <Phone className="w-4 h-4 text-sage-300" aria-hidden="true" />
                Call Directly: {siteConfig.contact.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Stats row */}
          <div className="animate-fade-up delay-300 grid grid-cols-2 sm:grid-cols-4 gap-3.5 pt-2">
            {stats.map(({ icon: Icon, value, label }) => (
              <div
                key={label}
                className="glass-card rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-300"
                style={{
                  background: 'rgba(255,255,255,0.06)',
                  border: '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <Icon className="w-5 h-5 text-sage-400 mx-auto mb-2" aria-hidden="true" />
                <p className="text-2xl font-bold text-white font-serif">{value}</p>
                <p className="text-xs text-slate-300 mt-0.5 leading-tight">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: visual card */}
        <div className="animate-fade-up delay-400 hidden lg:flex justify-center">
          <div className="relative w-[400px]">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-sage-500/30 to-transparent blur-2xl" />

            <div
              className="relative rounded-3xl overflow-hidden shadow-2xl"
              style={{
                background:
                  'linear-gradient(145deg, rgba(78,126,78,0.25) 0%, rgba(15,23,42,0.6) 100%)',
                border: '1px solid rgba(163,192,163,0.3)',
              }}
            >
              <div className="p-8 text-center">
                <div className="w-28 h-28 mx-auto rounded-full overflow-hidden ring-4 ring-sage-400/40 shadow-xl shadow-sage-700/50 mb-5 relative">
                  <Image
                    src="/profile.jpg"
                    alt="Neeti Kayastha — Clinical Dietician and Registered Nurse"
                    width={112}
                    height={112}
                    priority
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <p className="text-white font-serif font-bold text-2xl">
                  {siteConfig.brandName}
                </p>
                <p className="text-sage-300 text-sm mt-1 font-medium">
                  {siteConfig.credentialsShort}
                </p>

                <div className="mt-5 flex flex-wrap justify-center gap-2">
                  {[
                    'PMOS & PCOS',
                    'Fertility & Pregnancy',
                    'Diabetes & Kidney',
                    'Weight & Fitness',
                    'Thyroid Health',
                    'Skin & Hair',
                  ].map(s => (
                    <span
                      key={s}
                      className="px-3 py-1 rounded-full text-xs font-medium text-sage-200 border border-sage-400/30"
                      style={{ background: 'rgba(78,126,78,0.2)' }}
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 text-left space-y-2">
                  {heroAffiliations.map(affil => (
                    <div key={affil} className="flex items-center gap-2 text-slate-200 text-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-sage-400 shrink-0" />
                      {affil}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#services"
        aria-label="Scroll down to Services"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-300 hover:text-sage-300 transition-colors duration-200 animate-fade-up delay-600"
      >
        <span className="text-[11px] tracking-widest uppercase font-medium" aria-hidden="true">
          Scroll
        </span>
        <ArrowDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}
