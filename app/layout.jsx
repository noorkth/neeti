import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingWhatsApp from '@/components/layout/FloatingWhatsApp'
import { siteConfig } from '@/data/siteConfig'

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

export const viewport = {
  themeColor: '#4e7e4e',
  width: 'device-width',
  initialScale: 1,
}

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.defaultTitle,
    template: `%s | ${siteConfig.siteName}`,
  },
  description: siteConfig.defaultDescription,
  keywords: [
    'clinical dietician Nepal',
    'nutritionist Kathmandu',
    'Neeti Kayastha',
    'PMOS nutrition Nepal',
    'PCOS nutritionist Kathmandu',
    'weight management dietician',
    'fertility nutrition Nepal',
    'prenatal nutrition Nepal',
    'therapeutic diet Nepal',
    'online dietician Nepal',
  ],
  authors: [{ name: siteConfig.brandName, url: siteConfig.siteUrl }],
  creator: siteConfig.brandName,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: `${siteConfig.siteUrl}/`,
    siteName: siteConfig.siteName,
    title: siteConfig.defaultTitle,
    description:
      'Personalised, evidence-based nutrition counselling from a dual-qualified Clinical Dietician & Registered Nurse. 8+ years | 3,000+ clients | PhD Scholar.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Neeti Kayastha — Clinical Dietician & Registered Nurse, Kathmandu Nepal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Neeti Kayastha | Clinical Dietician & Nutritionist',
    description:
      'Personalised nutrition counselling from a Clinical Dietician & Registered Nurse in Kathmandu, Nepal. 8+ years | 3,000+ clients.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', type: 'image/x-icon' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  other: {
    'geo.region': siteConfig.geo.region,
    'geo.placename': siteConfig.geo.placename,
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen bg-cream-50 flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
