import Link from 'next/link'
import { Calendar, Clock, ArrowRight, BookOpen } from 'lucide-react'
import { getAllPosts } from '@/lib/blog'
import { siteConfig } from '@/data/siteConfig'
import { buildBreadcrumbSchema } from '@/lib/jsonld'
import Breadcrumbs from '@/components/shared/Breadcrumbs'
import JsonLd from '@/components/shared/JsonLd'
import VideosSection from '@/components/blog/VideosSection'

export const metadata = {
  title: 'Evidence-Based Nutrition Blog & Guides for Nepal',
  description:
    'Clinical nutrition articles and practical Nepali diet guides by Neeti Kayastha — covering PMOS & PCOS, weight management, diabetes, pregnancy, thyroid, and everyday dal-bhat nutrition.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Evidence-Based Nutrition Blog & Guides | Neeti Kayastha',
    description:
      'Practical, science-backed nutrition articles tailored to Nepali kitchens and clinical health.',
    url: `${siteConfig.siteUrl}/blog`,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Neeti Kayastha Nutrition Blog' }],
  },
}

export default function BlogIndexPage() {
  const posts = getAllPosts()

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
  ]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Blog',
        name: 'Neeti Kayastha — Clinical Nutrition Blog',
        url: `${siteConfig.siteUrl}/blog`,
        description: metadata.description,
      },
      buildBreadcrumbSchema(breadcrumbs),
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />

      <section className="pt-28 pb-20 bg-cream-50 min-h-[70vh]">
        <div className="max-w-5xl mx-auto px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="max-w-3xl mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold tracking-widest uppercase mb-4">
              Blog &amp; Guides
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
              Evidence-Based <span className="gradient-text">Nutrition Articles</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Practical, peer-reviewed nutrition guidance written for everyday Nepali meals and real clinical concerns.
            </p>
          </div>

          {posts.length === 0 ? (
            <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-sage-50 flex items-center justify-center mx-auto">
                <BookOpen className="w-6 h-6 text-sage-600" aria-hidden="true" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                New Clinical Nutrition Guides Coming Soon
              </h2>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                In the meantime, explore our 9 nutrition services or try the free adult Nutrition Assessment calculators.
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <Link
                  href="/services"
                  className="px-6 py-3 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold transition-colors"
                >
                  Explore Services
                </Link>
                <Link
                  href="/assessment"
                  className="px-6 py-3 rounded-xl border border-sage-200 bg-sage-50 hover:bg-sage-100 text-sage-800 text-sm font-semibold transition-colors"
                >
                  Free Screening
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {posts.map(post => (
                <article
                  key={post.slug}
                  className="group relative rounded-3xl bg-white border border-slate-200 p-7 shadow-xs hover:shadow-xl hover:border-sage-200 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-sage-50 text-sage-700 font-semibold border border-sage-100">
                        {post.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {post.readingMinutes} min read
                      </span>
                    </div>

                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mb-2.5 leading-snug">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-sage-700 transition-colors after:absolute after:inset-0"
                      >
                        {post.title}
                      </Link>
                    </h2>
                    <p className="text-slate-600 text-sm leading-relaxed mb-5">
                      {post.description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage-700 group-hover:text-sage-800">
                    Read article
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                </article>
              ))}
            </div>
          )}

          {/* Auto-hidden until videos are added in data/videos.js */}
          <VideosSection />
        </div>
      </section>
    </>
  )
}
