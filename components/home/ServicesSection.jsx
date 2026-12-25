import Link from 'next/link'
import {
  Activity,
  Baby,
  Scale,
  Brain,
  Heart,
  Stethoscope,
  Users,
  Sparkles,
  Sun,
  ArrowRight,
} from 'lucide-react'
import { services } from '@/data/services'

const iconMap = {
  Heart,
  Sparkles,
  Baby,
  Activity,
  Scale,
  Users,
  Brain,
  Stethoscope,
  Sun,
}

export default function ServicesSection({ isPageHeading = false }) {
  const HeadingTag = isPageHeading ? 'h1' : 'h2'

  return (
    <section id="services" aria-label="Nutrition Services" className="section-pad bg-cream-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold tracking-widest uppercase mb-4">
            Services
          </span>
          <HeadingTag className="font-serif text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Areas of <span className="gradient-text">Clinical Expertise</span>
          </HeadingTag>
          <p className="text-slate-500 text-lg leading-relaxed">
            9 evidence-based nutrition specialties designed for Nepali lifestyles, clinical lab markers, and long-term health.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(service => {
            const Icon = iconMap[service.iconKey] || Heart
            return (
              <article
                key={service.slug}
                className="group relative rounded-3xl bg-white border border-slate-100 p-6 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 hover:border-sage-200 transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
              >
                <div
                  className={`w-11 h-11 rounded-2xl ${service.accent.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-5.5 h-5.5 ${service.accent.iconColor}`} aria-hidden="true" />
                </div>

                <h3 className="font-serif font-semibold text-slate-900 text-lg mb-2 leading-snug">
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-sage-700 transition-colors after:absolute after:inset-0"
                  >
                    {service.title}
                  </Link>
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4 flex-1">
                  {service.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {service.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-slate-50 text-slate-600 text-[11px] font-medium border border-slate-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-700 group-hover:text-sage-800">
                  Explore service details
                  <ArrowRight
                    className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </article>
            )
          })}
        </div>

        <div className="mt-14 text-center space-y-4">
          <p className="text-slate-500 text-sm">
            Not sure which service fits your health goals? Try our free adult screening or book a consultation directly.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Link
              href="/#contact"
              className="px-8 py-3.5 bg-sage-600 hover:bg-sage-700 text-white font-semibold rounded-2xl shadow-lg shadow-sage-600/25 hover:shadow-sage-600/40 transition-all duration-200 hover:-translate-y-0.5 text-sm"
            >
              Book a Consultation
            </Link>
            <Link
              href="/assessment"
              className="px-7 py-3.5 border border-sage-200 bg-white hover:bg-sage-50 text-sage-800 font-semibold rounded-2xl transition-colors text-sm"
            >
              Free Nutrition Screening
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
