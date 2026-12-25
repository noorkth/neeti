import HeroSection from '@/components/home/HeroSection'
import TrustStrip from '@/components/home/TrustStrip'
import ServicesSection from '@/components/home/ServicesSection'
import LocalSeoStrip from '@/components/home/LocalSeoStrip'
import AboutSection from '@/components/home/AboutSection'
import CredentialsSection from '@/components/home/CredentialsSection'
import PracticalInfoSection from '@/components/home/PracticalInfoSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import ConsultationForm from '@/components/booking/ConsultationForm'
import FaqAccordion from '@/components/shared/FaqAccordion'
import JsonLd from '@/components/shared/JsonLd'
import { generalFaqs } from '@/data/faqs'
import { buildHomeGraph } from '@/lib/jsonld'

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildHomeGraph(generalFaqs)} />

      <HeroSection />
      <TrustStrip />
      <ServicesSection />
      <LocalSeoStrip />
      <AboutSection preview />
      <CredentialsSection />

      {/* FAQ Section */}
      <section id="faq" aria-label="Frequently Asked Questions" className="section-pad bg-cream-50 border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-4 py-1.5 rounded-full bg-sage-100 text-sage-700 text-xs font-semibold tracking-widest uppercase mb-4">
              FAQ
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 mb-3">
              Common <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base">
              Everything you need to know about online &amp; in-person consultations, Nepali meal plans, and follow-ups.
            </p>
          </div>

          <FaqAccordion faqs={generalFaqs} />
        </div>
      </section>

      <PracticalInfoSection />
      <TestimonialsSection />
      <ConsultationForm />
    </>
  )
}
