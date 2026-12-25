import { Quote } from 'lucide-react'
import { reviews } from '@/data/reviews'

/**
 * Client testimonials grid.
 * Automatically stays hidden (returns null) until verified reviews are added in data/reviews.js.
 */
export default function TestimonialsSection() {
  const verifiedReviews = reviews.filter(r => r && r.verifiedPermission === true)
  if (verifiedReviews.length === 0) return null

  return (
    <section aria-label="Client testimonials" className="section-pad bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold tracking-widest uppercase mb-4">
            Client Stories
          </span>
          <h2 className="font-serif text-4xl font-bold text-slate-900 mb-3">
            Trusted by <span className="gradient-text">Real Clients</span>
          </h2>
          <p className="text-slate-500 text-base">
            Verified experiences shared with client permission.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {verifiedReviews.map(review => (
            <figure
              key={review.id}
              className="rounded-3xl bg-cream-50 border border-slate-200/80 p-6 flex flex-col justify-between shadow-xs"
            >
              <div>
                <Quote className="w-6 h-6 text-sage-400 mb-4" aria-hidden="true" />
                <blockquote className="text-slate-700 text-sm leading-relaxed">
                  “{review.quote}”
                </blockquote>
              </div>
              <figcaption className="mt-6 pt-4 border-t border-slate-200/70">
                <p className="font-semibold text-slate-900 text-sm">{review.name}</p>
                <p className="text-sage-700 text-xs mt-0.5">{review.service}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
