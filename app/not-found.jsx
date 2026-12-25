import Link from 'next/link'

export const metadata = {
  title: 'Page Not Found',
  robots: { index: false, follow: true },
}

export default function NotFound() {
  return (
    <section className="pt-36 pb-24 px-6 bg-cream-50 min-h-[70vh] flex items-center">
      <div className="max-w-xl mx-auto text-center space-y-6">
        <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold tracking-widest uppercase">
          404 — Page Not Found
        </span>
        <h1 className="font-serif text-4xl font-bold text-slate-900">
          We couldn’t find that page
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          The page you’re looking for may have moved. Explore our clinical nutrition services, try the free Nutrition Assessment, or return home.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/services"
            className="px-6 py-3 rounded-xl border border-slate-200 bg-white hover:border-sage-300 text-slate-700 text-sm font-semibold transition-colors"
          >
            Browse Services
          </Link>
          <Link
            href="/assessment"
            className="px-6 py-3 rounded-xl border border-sage-200 bg-sage-50 hover:bg-sage-100 text-sage-800 text-sm font-semibold transition-colors"
          >
            Free Screening
          </Link>
        </div>
      </div>
    </section>
  )
}
