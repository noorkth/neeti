import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AboutSection from '@/components/home/AboutSection'
import CredentialsSection from '@/components/home/CredentialsSection'
import PracticalInfoSection from '@/components/home/PracticalInfoSection'
import Breadcrumbs from '@/components/shared/Breadcrumbs'
import JsonLd from '@/components/shared/JsonLd'
import { siteConfig } from '@/data/siteConfig'
import { buildPersonSchema, buildBreadcrumbSchema } from '@/lib/jsonld'

export const metadata = {
  title: 'About Neeti Kayastha — Clinical Dietician, RN & PhD Scholar',
  description:
    'Meet Neeti Kayastha: Clinical Dietician, Registered Nurse (Reg No. 27480), Diet Consultant at Labs Nepal, and PhD Scholar in Food & Nutrition at Tribhuvan University with 8+ years and 3,000+ clients counselled.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Neeti Kayastha — Clinical Dietician, RN & PhD Scholar',
    description:
      'Dual-qualified Clinical Dietician & Registered Nurse in Kathmandu, Nepal. Diet Consultant at Labs Nepal, PhD Scholar at Tribhuvan University.',
    url: `${siteConfig.siteUrl}/about`,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Neeti Kayastha' }],
  },
}

export default function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'About & Credentials', href: '/about' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [buildPersonSchema(), buildBreadcrumbSchema(breadcrumbs)],
  }

  return (
    <>
      <JsonLd data={jsonLd} />

      <div className="pt-28 pb-6 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <AboutSection isPageHeading />
      <CredentialsSection />
      <PracticalInfoSection />

      <section className="py-16 bg-sage-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-5">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            Ready to Start Your Personalised Nutrition Plan?
          </h2>
          <p className="text-sage-200 text-sm sm:text-base max-w-2xl mx-auto">
            Book an in-person consultation in Kathmandu or an online video session from anywhere in Nepal or abroad.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-sage-500 hover:bg-sage-400 text-white font-semibold text-sm transition-colors"
            >
              Book a Consultation
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/assessment"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-white/25 hover:bg-white/10 text-white font-semibold text-sm transition-colors"
            >
              Try Free Screening
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
