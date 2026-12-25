import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CheckCircle2, Utensils, ArrowRight, MessageCircle, Activity } from 'lucide-react'
import { services, getServiceBySlug, getAllServiceSlugs } from '@/data/services'
import { siteConfig } from '@/data/siteConfig'
import { buildServiceGraph } from '@/lib/jsonld'
import { buildWhatsAppUrl } from '@/lib/whatsapp'
import Breadcrumbs from '@/components/shared/Breadcrumbs'
import FaqAccordion from '@/components/shared/FaqAccordion'
import JsonLd from '@/components/shared/JsonLd'

export function generateStaticParams() {
  return getAllServiceSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) return {}

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.seoTitle} | ${siteConfig.brandName}`,
      description: service.seoDescription,
      url: `${siteConfig.siteUrl}/services/${service.slug}`,
      type: 'website',
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${service.title} — ${siteConfig.brandName}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.seoTitle} | ${siteConfig.brandName}`,
      description: service.seoDescription,
      images: ['/og-image.png'],
    },
  }
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params
  const service = getServiceBySlug(slug)
  if (!service) notFound()

  const relatedServices = services.filter(s => s.slug !== service.slug).slice(0, 3)

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: service.title, href: `/services/${service.slug}` },
  ]

  return (
    <>
      <JsonLd data={buildServiceGraph(service)} />

      {/* Dark botanical hero header */}
      <section className="hero-bg pt-28 pb-16 text-white">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} dark />

          <div className="flex flex-wrap gap-2 mb-4">
            {service.tags.map(tag => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full text-xs font-medium text-sage-200 border border-sage-400/30 bg-sage-500/15"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight mb-4">
            {service.title}
          </h1>
          <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-3xl mb-8">
            {service.summary}
          </p>

          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-sage-500 hover:bg-sage-600 text-white font-semibold text-sm shadow-lg transition-colors"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl(
                `Namaste Neeti, I would like to book a consultation for ${service.title}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl border border-emerald-400/40 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-200 font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              Ask on WhatsApp
            </a>
            <Link
              href="/assessment"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-white/20 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
            >
              <Activity className="w-4 h-4 text-sage-300" aria-hidden="true" />
              Free Screening
            </Link>
          </div>
        </div>
      </section>

      {/* Main clinical content */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-5xl mx-auto px-6 lg:px-8 space-y-12">
          {/* Who it helps + What is included */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-slate-200 p-7 shadow-xs">
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4">
                Who It Helps
              </h2>
              <ul className="space-y-3">
                {service.whoItHelps.map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white border border-slate-200 p-7 shadow-xs">
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4">
                What Is Included
              </h2>
              <ul className="space-y-3">
                {service.whatIsIncluded.map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Nepali-diet clinical approach */}
          <div className="rounded-3xl bg-sage-50 border border-sage-200 p-7 sm:p-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center shrink-0">
                <Utensils className="w-5 h-5 text-sage-700" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                Nepali-Diet &amp; Clinical Approach
              </h2>
            </div>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {service.nepaliApproach}
            </p>
          </div>

          {/* Service FAQs */}
          {service.faqs?.length > 0 && (
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mb-5">
                Frequently Asked Questions
              </h2>
              <FaqAccordion faqs={service.faqs} />
            </div>
          )}

          {/* How to Book */}
          <div className="rounded-3xl bg-gradient-to-r from-slate-900 to-sage-900 p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                How to Book {service.shortTitle} Counselling
              </h2>
              <p className="text-slate-200 text-sm leading-relaxed">
                Available in-person in Kathmandu and online across Nepal &amp; abroad. Select{' '}
                <strong>{service.title}</strong> in the consultation form or message directly on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/#contact"
                className="px-6 py-3.5 rounded-2xl bg-sage-500 hover:bg-sage-400 text-white font-semibold text-sm transition-colors"
              >
                Book Consultation
              </Link>
              <a
                href={buildWhatsAppUrl(
                  `Namaste Neeti, I would like to book a consultation for ${service.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-2xl border border-white/25 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* Related Services */}
          <div>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-xl font-bold text-slate-900">
                Other Nutrition Services
              </h2>
              <Link href="/services" className="text-xs font-semibold text-sage-700 hover:text-sage-800">
                View all 9 →
              </Link>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              {relatedServices.map(rel => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="rounded-2xl bg-white border border-slate-200 p-5 hover:border-sage-300 hover:shadow-md transition-all"
                >
                  <p className="font-serif font-semibold text-slate-900 text-base mb-1.5">
                    {rel.title}
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-2">{rel.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
