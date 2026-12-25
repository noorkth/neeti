import Breadcrumbs from '@/components/shared/Breadcrumbs'
import JsonLd from '@/components/shared/JsonLd'
import NutritionAssessment from '@/components/assessment/NutritionAssessment'
import { siteConfig } from '@/data/siteConfig'
import { buildBreadcrumbSchema } from '@/lib/jsonld'

export const metadata = {
  title: 'Free Nutrition Assessment & BMI Screening (Asian & WHO)',
  description:
    'Free, private adult nutrition screening calculators by Clinical Dietician Neeti Kayastha: Asian & WHO BMI, waist-to-hip ratio, waist circumference, and waist-to-height ratio. Zero data stored.',
  alternates: { canonical: '/assessment' },
  openGraph: {
    title: 'Free Nutrition Assessment & BMI Screening | Neeti Kayastha',
    description:
      'Calculate Asian & WHO BMI, waist-to-hip ratio, waist circumference, and waist-to-height ratio privately in your browser. Nothing you enter is saved.',
    url: `${siteConfig.siteUrl}/assessment`,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Nutrition Assessment Calculators' }],
  },
}

export default function AssessmentPage() {
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Nutrition Assessment', href: '/assessment' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: 'Free Nutrition Assessment & Clinical Screening Calculators',
        url: `${siteConfig.siteUrl}/assessment`,
        description: metadata.description,
      },
      buildBreadcrumbSchema(breadcrumbs),
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pt-28 pb-20 bg-cream-50">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl mb-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold tracking-widest uppercase mb-4">
              Nutrition Assessment
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Free Adult <span className="gradient-text">Nutrition Screening</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Check your BMI (Asian and WHO references) and body fat distribution indicators privately in your browser.
            </p>
          </div>

          <NutritionAssessment />
        </div>
      </section>
    </>
  )
}
