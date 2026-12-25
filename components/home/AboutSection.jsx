import Image from 'next/image'
import Link from 'next/link'
import { Heart, Stethoscope, BookOpen, Leaf, ExternalLink, ArrowRight } from 'lucide-react'
import LinkedInIcon from '@/components/shared/LinkedInIcon'
import { siteConfig } from '@/data/siteConfig'
import { currentPositions } from '@/data/credentials'

const highlights = [
  {
    icon: Stethoscope,
    title: 'Dual Clinical Background',
    desc: 'Uniquely trained as both a Registered Nurse (B.Sc. Nursing) and a Clinical Nutritionist — bringing a holistic, medical-grade perspective to every consultation.',
  },
  {
    icon: BookOpen,
    title: 'Academic Researcher',
    desc: 'Currently pursuing a PhD in Food & Nutrition at Tribhuvan University, with a completed MPhil in Food and Nutrition — ensuring every recommendation is grounded in current peer-reviewed evidence.',
  },
  {
    icon: Heart,
    title: 'Compassionate Counsellor',
    desc: '8+ years of hands-on experience in diet counselling across corporate wellness, hospital, diagnostic lab, and independent settings — having counselled 3,000+ clients.',
  },
  {
    icon: Leaf,
    title: 'Integrative Nepal-Friendly Approach',
    desc: 'Combines clinical lab interpretation with practical Nepali meals and lifestyle coaching, creating sustainable nutrition plans that work for real life.',
  },
]

/**
 * About section: professional biography with credential highlights and Current Positions (including Labs Nepal).
 */
export default function AboutSection({ preview = false, isPageHeading = false }) {
  const HeadingTag = isPageHeading ? 'h1' : 'h2'

  return (
    <section id="about" className="section-pad bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sage-50 text-sage-700 text-xs font-semibold tracking-widest uppercase mb-4">
            About
          </span>
          <HeadingTag className="font-serif text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Where Nursing Meets <span className="gradient-text">Nutrition</span>
          </HeadingTag>
          <p className="text-slate-500 text-lg leading-relaxed">
            A rare dual-qualified clinician who understands both the medical and the nutritional dimensions of your health.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14 items-start">
          {/* Left: bio + current positions */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-sage-700 to-slate-900 p-8 text-white shadow-2xl shadow-sage-900/20">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-white/20 shadow-md shrink-0">
                  <Image
                    src="/profile.jpg"
                    alt="Neeti Kayastha — Clinical Dietician and Registered Nurse"
                    width={64}
                    height={64}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl">{siteConfig.brandName}</h3>
                  <p className="text-sage-300 text-sm">{siteConfig.tagline}</p>
                </div>
              </div>

              <p className="text-slate-200 leading-relaxed text-sm mb-5">
                Neeti Kayastha is a multidimensional healthcare professional whose career bridges the precision of clinical nursing with the transformative power of evidence-based nutrition. With a Bachelor of Science in Nursing from Rajiv Gandhi University of Health Sciences (2010–2014) and a Masters in Food &amp; Nutrition from Tribhuvan University, she completed her MPhil in Food &amp; Nutrition from TU (2023–2024) and is currently a PhD Scholar in Food &amp; Nutrition at Tribhuvan University.
              </p>
              <p className="text-slate-300 leading-relaxed text-sm">
                Over more than 8 years, Neeti has counselled 3,000+ clients — from corporate professionals and reproductive-health patients to diagnostic-lab consultations at Labs Nepal — helping them achieve sustainable health through deeply personalised dietary strategies.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {['Labs Nepal', 'Clinical Practice', 'Corporate Wellness', 'Research Scholar'].map(t => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-sage-200 border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {siteConfig.social.linkedin && (
                <div className="mt-6 pt-5 border-t border-white/15">
                  <a
                    href={siteConfig.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-sage-200 hover:text-white transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4" />
                    Connect with Neeti Kayastha on LinkedIn
                    <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            {/* Current roles */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6 space-y-4">
              <h3 className="font-semibold text-slate-700 text-sm uppercase tracking-wider">
                Current Positions
              </h3>
              <ul className="space-y-4" role="list" aria-label="Current professional positions">
                {currentPositions.map(({ org, role }) => (
                  <li key={`${org}-${role}`} className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-sage-500 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-slate-800 text-sm font-semibold">{org}</p>
                      <p className="text-slate-500 text-xs">{role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: highlight cards + license badge */}
          <div className="space-y-5">
            <ul className="grid sm:grid-cols-2 gap-5" role="list" aria-label="Professional highlights">
              {highlights.map(({ icon: Icon, title, desc }) => (
                <li
                  key={title}
                  className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm hover:shadow-xl hover:shadow-sage-200/30 hover:border-sage-200 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="w-10 h-10 rounded-xl bg-sage-50 group-hover:bg-sage-100 flex items-center justify-center mb-4 transition-colors duration-200">
                    <Icon className="w-5 h-5 text-sage-600" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-slate-800 text-sm mb-2">{title}</h3>
                  <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                </li>
              ))}

              {/* Nursing license badge */}
              <li className="sm:col-span-2 rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 p-5 flex items-center gap-4 shadow-lg">
                <div className="w-12 h-12 rounded-xl bg-gold-400/20 flex items-center justify-center shrink-0 border border-gold-400/30">
                  <span className="text-gold-400 text-xl" aria-hidden="true">🏅</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">
                    {siteConfig.registration.council} Registration
                  </p>
                  <p className="text-slate-300 text-xs">
                    Reg No: {siteConfig.registration.regNo} — Valid until{' '}
                    {siteConfig.registration.validUntilDisplay}
                  </p>
                </div>
                <span className="ml-auto px-3 py-1 rounded-full bg-sage-500/20 text-sage-300 text-xs font-medium border border-sage-500/30">
                  Active
                </span>
              </li>
            </ul>

            {preview && (
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-sage-700 hover:text-sage-800 transition-colors"
                >
                  View full academic &amp; clinical credentials
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
