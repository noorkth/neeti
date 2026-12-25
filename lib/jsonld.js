import { siteConfig, getSameAsLinks } from '@/data/siteConfig'
import { services } from '@/data/services'

const BASE = siteConfig.siteUrl

export function buildPersonSchema() {
  const person = {
    '@type': 'Person',
    '@id': `${BASE}/#person`,
    name: siteConfig.brandName,
    givenName: 'Neeti',
    familyName: 'Kayastha',
    jobTitle: siteConfig.tagline,
    description: siteConfig.defaultDescription,
    url: `${BASE}/`,
    image: `${BASE}/og-image.png`,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kathmandu',
      addressCountry: 'NP',
    },
    worksFor: [
      { '@type': 'Organization', name: 'Labs Nepal' },
      { '@type': 'Organization', name: 'National Center for Reproductive Health Pvt. Ltd.' },
      { '@type': 'Organization', name: 'Fusemachines Nepal Pvt. Ltd.' },
    ],
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Tribhuvan University',
        sameAs: 'https://www.tu.edu.np/',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Rajiv Gandhi University of Health Sciences',
      },
    ],
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'PhD Scholar – Food and Nutrition',
        credentialCategory: 'Doctorate',
        recognizedBy: { '@type': 'Organization', name: 'Tribhuvan University' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: 'MPhil in Food and Nutrition',
        credentialCategory: 'PostGraduate',
        recognizedBy: { '@type': 'Organization', name: 'Tribhuvan University' },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: `Registered Nurse – Nursing Council Reg No: ${siteConfig.registration.regNo}`,
        validUntil: siteConfig.registration.validUntil,
      },
    ],
    knowsAbout: [
      'PMOS Management',
      'PCOS Nutrition',
      'Fertility & Conception Nutrition',
      'Pregnancy & Postnatal Nutrition',
      'Diabetes, Heart & Kidney Diets',
      'Weight Management & Fitness Nutrition',
      'Pediatric & Geriatric Nutrition',
      'Thyroid Health Nutrition',
      'Reproductive Health Nutrition',
      'Skin & Hair Nutrition',
      'Clinical Dietetics',
      'Medical Nutrition Therapy',
    ],
    sameAs: getSameAsLinks(),
  }

  return person
}

export function buildMedicalBusinessSchema() {
  const address = {
    '@type': 'PostalAddress',
    addressLocality: 'Kathmandu',
    addressCountry: 'NP',
  }
  if (siteConfig.clinic.address) {
    address.streetAddress = siteConfig.clinic.address
  }

  const business = {
    '@type': 'MedicalBusiness',
    '@id': `${BASE}/#business`,
    name: siteConfig.siteName,
    url: `${BASE}/`,
    image: `${BASE}/og-image.png`,
    telephone: siteConfig.contact.phoneDisplay,
    email: siteConfig.contact.email,
    description:
      'Evidence-based personalised nutrition counselling and clinical dietetics services in Kathmandu, Nepal. Available in-person and online.',
    address,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    priceRange: '$$',
    medicalSpecialty: ['Dietetics', 'Clinical Nutrition', 'Therapeutic Nutrition'],
    availableService: services.map(service => ({
      '@type': 'MedicalTherapy',
      name: service.title,
      url: `${BASE}/services/${service.slug}`,
    })),
    employee: { '@id': `${BASE}/#person` },
  }

  if (Array.isArray(siteConfig.clinic.hours) && siteConfig.clinic.hours.length > 0) {
    business.openingHours = siteConfig.clinic.hours
  }

  return business
}

export function buildWebSiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${BASE}/#website`,
    url: `${BASE}/`,
    name: 'Neeti Kayastha | Clinical Dietician & Nutritionist',
    description:
      'Official website of Neeti Kayastha, Clinical Dietician and Registered Nurse based in Kathmandu, Nepal.',
    publisher: { '@id': `${BASE}/#person` },
    inLanguage: 'en-US',
  }
}

export function buildFaqSchema(faqs = []) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(item => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function buildBreadcrumbSchema(items = []) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.href.startsWith('http') ? item.href : `${BASE}${item.href}`,
    })),
  }
}

export function buildHomeGraph(faqs = []) {
  const graph = [buildPersonSchema(), buildMedicalBusinessSchema(), buildWebSiteSchema()]
  if (faqs.length > 0) graph.push(buildFaqSchema(faqs))
  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function buildServiceGraph(service) {
  const graph = [
    {
      '@type': 'MedicalTherapy',
      name: service.title,
      description: service.seoDescription,
      url: `${BASE}/services/${service.slug}`,
      provider: { '@id': `${BASE}/#person` },
    },
    buildBreadcrumbSchema([
      { name: 'Home', href: '/' },
      { name: 'Services', href: '/services' },
      { name: service.title, href: `/services/${service.slug}` },
    ]),
  ]

  if (service.faqs?.length) {
    graph.push(buildFaqSchema(service.faqs))
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function buildArticleGraph(post) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt || post.publishedAt,
        mainEntityOfPage: `${BASE}/blog/${post.slug}`,
        image: `${BASE}/og-image.png`,
        author: buildPersonSchema(),
        publisher: {
          '@type': 'Person',
          '@id': `${BASE}/#person`,
          name: siteConfig.brandName,
        },
      },
      buildBreadcrumbSchema([
        { name: 'Home', href: '/' },
        { name: 'Blog', href: '/blog' },
        { name: post.title, href: `/blog/${post.slug}` },
      ]),
    ],
  }
}
