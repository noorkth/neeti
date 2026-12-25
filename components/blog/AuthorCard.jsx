import Image from 'next/image'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'
import LinkedInIcon from '@/components/shared/LinkedInIcon'
import { siteConfig } from '@/data/siteConfig'

export default function AuthorCard() {
  return (
    <aside
      aria-label="About the clinical author"
      className="rounded-3xl bg-sage-50 border border-sage-200 p-6 flex flex-col sm:flex-row items-start gap-5"
    >
      <div className="w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-sage-300/70 shrink-0">
        <Image
          src="/profile.jpg"
          alt="Neeti Kayastha — Clinical Dietician and Registered Nurse"
          width={64}
          height={64}
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="space-y-2">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-sage-700">
            Written &amp; Clinically Reviewed By
          </p>
          <p className="font-serif font-bold text-lg text-slate-900">
            {siteConfig.brandName}
          </p>
          <p className="text-xs text-slate-600">
            {siteConfig.credentialsShort} • Diet Consultant, Labs Nepal • Nursing Reg No.{' '}
            {siteConfig.registration.regNo}
          </p>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          PhD Scholar in Food &amp; Nutrition at Tribhuvan University with 8+ years of clinical experience and 3,000+ clients counselled across Nepal.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold">
          <Link href="/about" className="text-sage-700 hover:text-sage-800 underline underline-offset-2">
            Full credentials
          </Link>
          {siteConfig.social.linkedin && (
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-slate-700 hover:text-sage-700"
            >
              <LinkedInIcon className="w-3.5 h-3.5" />
              LinkedIn
              <ExternalLink className="w-3 h-3 opacity-70" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </aside>
  )
}
