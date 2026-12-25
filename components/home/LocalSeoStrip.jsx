import Link from 'next/link'
import { MapPin, Sparkles, Globe, ArrowUpRight } from 'lucide-react'

const localLinks = [
  {
    icon: MapPin,
    label: 'Clinical Dietician Kathmandu',
    sub: 'Credentials, Labs Nepal & in-person practice',
    href: '/about',
  },
  {
    icon: Sparkles,
    label: 'PCOS/PMOS & Weight Management',
    sub: 'Evidence-based hormone & metabolic plans',
    href: '/services/pcos-pmos-nutrition',
  },
  {
    icon: Globe,
    label: 'Online Dietician Nepal',
    sub: 'Book a confidential video consultation anywhere',
    href: '/#contact',
  },
]

export default function LocalSeoStrip() {
  return (
    <section aria-label="Popular consultation pathways" className="py-10 bg-sage-50/70 border-y border-sage-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-4">
          {localLinks.map(({ icon: Icon, label, sub, href }) => (
            <Link
              key={label}
              href={href}
              className="group flex items-center justify-between gap-4 rounded-2xl bg-white border border-sage-200/70 px-5 py-4 shadow-xs hover:shadow-md hover:border-sage-300 transition-all duration-200"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-sage-50 flex items-center justify-center shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-sage-700" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm group-hover:text-sage-700 transition-colors">
                    {label}
                  </p>
                  <p className="text-slate-500 text-xs mt-0.5">{sub}</p>
                </div>
              </div>
              <ArrowUpRight
                className="w-4 h-4 text-slate-400 group-hover:text-sage-600 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
