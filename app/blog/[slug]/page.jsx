import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { Calendar, Clock, ArrowLeft } from 'lucide-react'
import { getAllPostSlugs, getPostBySlug } from '@/lib/blog'
import { siteConfig } from '@/data/siteConfig'
import { buildArticleGraph } from '@/lib/jsonld'
import Breadcrumbs from '@/components/shared/Breadcrumbs'
import JsonLd from '@/components/shared/JsonLd'
import AuthorCard from '@/components/blog/AuthorCard'

export function generateStaticParams() {
  return getAllPostSlugs().map(slug => ({ slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authors: [siteConfig.brandName],
      title: post.title,
      description: post.description,
      url: `${siteConfig.siteUrl}/blog/${post.slug}`,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: ['/og-image.png'],
    },
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Blog', href: '/blog' },
    { name: post.title, href: `/blog/${post.slug}` },
  ]

  return (
    <>
      <JsonLd data={buildArticleGraph(post)} />

      <article className="pt-28 pb-20 bg-cream-50">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <header className="mb-10 pb-8 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mb-4">
              <span className="px-3 py-1 rounded-full bg-sage-100 text-sage-800 font-semibold">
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

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
              {post.title}
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              {post.description}
            </p>
          </header>

          <div className="article-prose">
            <MDXRemote source={post.content} />
          </div>

          <div className="mt-12 space-y-8">
            <AuthorCard />

            <div className="rounded-3xl bg-slate-900 text-white p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <p className="font-serif text-xl font-bold">
                  Want a personalised clinical meal plan?
                </p>
                <p className="text-slate-300 text-xs sm:text-sm mt-1">
                  Book an in-person consultation in Kathmandu or an online video session.
                </p>
              </div>
              <Link
                href="/#contact"
                className="px-6 py-3 rounded-xl bg-sage-500 hover:bg-sage-400 text-white text-sm font-semibold shrink-0 transition-colors"
              >
                Book Consultation
              </Link>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-sage-700 hover:text-sage-800"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to all articles
            </Link>
          </div>
        </div>
      </article>
    </>
  )
}
