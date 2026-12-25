import ServicesSection from '@/components/home/ServicesSection'
import Breadcrumbs from '@/components/shared/Breadcrumbs'
import JsonLd from '@/components/shared/JsonLd'
import { siteConfig } from '@/data/siteConfig'
import { services } from '@/data/services'
import { buildBreadcrumbSchema } from '@/lib/jsonld'

export const metadata = {
  title: 'Clinical Nutrition & Dietetics Services in Kathmandu, Nepal',
  description:
    'Explore all 9 clinical nutrition services by Neeti Kayastha in Kathmandu and online across Nepal: PMOS & PCOS, fertility, pregnancy, diabetes/heart/kidney, weight & fitness, child/elderly, thyroid, reproductive health, and skin & hair.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Clinical Nutrition & Dietetics Services | Neeti Kayastha',
    description:
      '9 evidence-based clinical nutrition services in Kathmandu and online across Nepal.',
    url: `${siteConfig.siteUrl}/services`,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Neeti Kayastha Nutrition Services' }],
  },
}

export default function ServicesIndexPage() {
  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: 'Clinical Nutrition & Dietetics Services',
        url: `${siteConfig.siteUrl}/services`,
        description: metadata.description,
      },
      {
        '@type': 'ItemList',
        itemListElement: services.map((service, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: service.title,
          url: `${siteConfig.siteUrl}/services/${service.slug}`,
        })),
      },
      buildBreadcrumbSchema(breadcrumbs),
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />

      <div className="pt-28 pb-2 bg-cream-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
        </div>
      </div>

      <ServicesSection isPageHeading />
    </>
  )
}
