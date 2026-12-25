import Link from 'next/link'
import { ShieldCheck, Calculator, Lock, Mail } from 'lucide-react'
import Breadcrumbs from '@/components/shared/Breadcrumbs'
import JsonLd from '@/components/shared/JsonLd'
import { siteConfig } from '@/data/siteConfig'
import { buildBreadcrumbSchema } from '@/lib/jsonld'

export const metadata = {
  title: 'Privacy Note — Zero-Storage Screening & Consultation Privacy',
  description:
    'Learn how neetikayastha.com.np protects your privacy: the Nutrition Assessment calculators run 100% in your browser with zero data saved, and booking requests are handled securely over HTTPS.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Privacy Note', href: '/privacy' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Privacy Note — Neeti Kayastha Clinical Dietician',
        url: `${siteConfig.siteUrl}/privacy`,
        description: metadata.description,
      },
      buildBreadcrumbSchema(breadcrumbs),
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pt-28 pb-20 bg-cream-50">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mb-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold tracking-widest uppercase mb-4">
              Privacy Note
            </span>
            <h1 className="font-serif text-4xl font-bold text-slate-900 mb-4">
              Your Privacy &amp; Health Data
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Health and nutrition information is deeply personal. This page explains clearly how your information is handled on{' '}
              <span className="font-medium text-slate-800">neetikayastha.com.np</span>.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-sage-50 flex items-center justify-center">
                  <Calculator className="w-5 h-5 text-sage-600" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-xl font-bold text-slate-900">
                  1. Nutrition Assessment Calculators (Zero Storage)
                </h2>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                Every calculator on our{' '}
                <Link href="/assessment" className="text-sage-700 font-medium underline underline-offset-2">
                  Nutrition Assessment
                </Link>{' '}
                page runs 100% inside your own web browser. Your age, height, weight, waist, hip measurements, and screening results are{' '}
                <strong>never saved</strong> to local storage, cookies, or any server, and are{' '}
                <strong>never attached to URLs or sent to analytics tools</strong>. Closing or refreshing the page clears everything completely.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-sage-50 flex items-center justify-center">
                  <Lock className="w-5 h-5 text-sage-600" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-xl font-bold text-slate-900">
                  2. Consultation Booking Inquiries
                </h2>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-3">
                When you submit the consultation booking form, your details are transmitted over encrypted HTTPS solely to deliver your inquiry to Neeti Kayastha ({siteConfig.contact.email}) so she can respond and schedule your appointment.
              </p>
              <ul className="list-disc pl-5 text-slate-600 text-sm space-y-1.5">
                <li>Your inquiry details are never sold, rented, or shared with third-party advertisers.</li>
                <li>If you choose <strong>Send via WhatsApp instead</strong>, your message opens directly in WhatsApp so you can review it before sending.</li>
                <li>To prevent spam abuse, the booking form stores only a temporary anonymous rate-limit counter in your browser (maximum 3 submissions per hour) — never your name, phone, or health notes.</li>
              </ul>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-xs">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-sage-50 flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5 text-sage-600" aria-hidden="true" />
                </div>
                <h2 className="font-serif text-xl font-bold text-slate-900">
                  3. Analytics &amp; No Health Profiling
                </h2>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed">
                We do not send personal health details, medical conditions, calculator entries, or form fields to any analytics or advertising platform.
              </p>
            </div>

            <div className="rounded-2xl bg-sage-50 border border-sage-200 p-6">
              <div className="flex items-center gap-3 mb-2">
                <Mail className="w-5 h-5 text-sage-700" aria-hidden="true" />
                <h2 className="font-serif text-lg font-bold text-slate-900">
                  Questions or Data Deletion Requests
                </h2>
              </div>
              <p className="text-slate-700 text-sm leading-relaxed">
                If you have questions about how your consultation inquiry is handled or want a past email inquiry deleted, email{' '}
                <a href={`mailto:${siteConfig.contact.email}`} className="font-semibold text-sage-700 underline underline-offset-2">
                  {siteConfig.contact.email}
                </a>{' '}
                or call{' '}
                <a href={siteConfig.contact.phoneHref} className="font-semibold text-sage-700 underline underline-offset-2">
                  {siteConfig.contact.phoneDisplay}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
