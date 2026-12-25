import Link from 'next/link'
import { Leaf, Mail, Phone, MapPin, ExternalLink } from 'lucide-react'
import LinkedInIcon from '@/components/shared/LinkedInIcon'
import { siteConfig } from '@/data/siteConfig'
import { services } from '@/data/services'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Nutrition Assessment', href: '/assessment' },
  { label: 'About & Credentials', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Privacy Note', href: '/privacy' },
]

export default function Footer() {
  const featuredServices = services.slice(0, 6)

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sage-500 to-sage-700 flex items-center justify-center">
                <Leaf className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <p className="font-serif font-bold text-base text-white">
                  {siteConfig.brandName}
                </p>
                <p className="text-sage-400 text-[10px] font-medium tracking-widest uppercase">
                  Clinical Dietician
                </p>
              </div>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Clinical Dietician, Registered Nurse, and PhD Scholar with over 8 years of experience helping clients across Kathmandu and online through personalised, Nepal-friendly clinical nutrition.
            </p>

            <div className="space-y-2.5 pt-2">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex items-center gap-2.5 text-slate-300 hover:text-sage-300 transition-colors text-sm group"
              >
                <Phone className="w-3.5 h-3.5 text-sage-500 group-hover:text-sage-300" aria-hidden="true" />
                {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-sage-300 transition-colors text-sm group"
              >
                <Mail className="w-3.5 h-3.5 text-sage-500 group-hover:text-sage-300" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
              <div className="flex items-center gap-2.5 text-slate-400 text-sm">
                <MapPin className="w-3.5 h-3.5 text-sage-500" aria-hidden="true" />
                {siteConfig.clinic.address || siteConfig.contact.city}
              </div>
              {siteConfig.social.linkedin && (
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-sage-300 transition-colors text-sm pt-1"
                >
                  <LinkedInIcon className="w-3.5 h-3.5 text-sage-500" />
                  LinkedIn Profile
                  <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-5">
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-slate-300 hover:text-sage-300 text-sm transition-colors duration-150"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-5">
              Key Services
            </h4>
            <ul className="space-y-3">
              {featuredServices.map(service => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-300 hover:text-sage-300 text-sm transition-colors duration-150"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-sage-400 hover:text-sage-300 text-sm font-medium transition-colors"
                >
                  View all 9 services →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-slate-400 text-xs">
            © {new Date().getFullYear()} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400">
            <span>
              Nursing Council Reg No:{' '}
              <span className="text-slate-200 font-medium">{siteConfig.registration.regNo}</span>
            </span>
            <span className="text-slate-600">·</span>
            <span>
              Valid until{' '}
              <span className="text-slate-200 font-medium">
                {siteConfig.registration.validUntilDisplay}
              </span>
            </span>
          </div>
          <Link
            href="/privacy"
            className="text-slate-400 hover:text-sage-300 text-xs underline underline-offset-4"
          >
            Privacy Note
          </Link>
        </div>
      </div>
    </footer>
  )
}
