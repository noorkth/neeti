import { GraduationCap, Briefcase, Award, CheckCircle2 } from 'lucide-react'
import { educationTimeline, experienceTimeline, certBadges } from '@/data/credentials'

/**
 * Education & Experience timeline + certification badges (includes Diet Consultant — Labs Nepal).
 */
export default function CredentialsSection() {
  return (
    <section id="credentials" className="section-pad bg-cream-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-slate-100 text-slate-600 text-xs font-semibold tracking-widest uppercase mb-4">
            Credentials
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            Education &amp; <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-slate-500 text-lg leading-relaxed">
            A decade of academic rigour and clinical practice, united by a passion for evidence-based nutrition.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mb-14">
          {/* Education Timeline */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-sage-100 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-sage-700" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-slate-900 text-base">Academic Background</h3>
            </div>

            <ol className="relative pl-6 border-l-2 border-sage-200 space-y-6" aria-label="Education timeline">
              {educationTimeline.map(({ degree, institution, period, dateTime, status, statusColor, dotColor }) => (
                <li key={degree} className="relative">
                  <span
                    className={`absolute -left-[1.45rem] top-1.5 w-3.5 h-3.5 rounded-full ${dotColor} border-2 border-white shadow-md`}
                    aria-hidden="true"
                  />

                  <div className="rounded-2xl border border-slate-100 bg-white p-5 hover:border-sage-200 transition-all duration-200 shadow-xs">
                    <div className="flex items-start justify-between gap-3 mb-1">
                      <h4 className="font-serif font-semibold text-slate-800 text-sm leading-snug">
                        {degree}
                      </h4>
                      <span
                        className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-medium border ${statusColor}`}
                      >
                        {status}
                      </span>
                    </div>
                    <p className="text-sage-700 text-xs font-medium mb-1">{institution}</p>
                    <time className="text-slate-400 text-xs" dateTime={dateTime}>
                      {period}
                    </time>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Experience Timeline */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-slate-200/70 flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-slate-700" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-slate-900 text-base">Professional Experience</h3>
            </div>

            <ol className="relative pl-6 border-l-2 border-slate-200 space-y-5" aria-label="Work experience timeline">
              {experienceTimeline.map(({ role, org, period, dateTime, desc }) => (
                <li key={`${role}-${org}`} className="relative">
                  <span
                    className="absolute -left-[1.45rem] top-1.5 w-3.5 h-3.5 rounded-full bg-sage-500 border-2 border-white shadow-sm"
                    aria-hidden="true"
                  />

                  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-xs hover:shadow-md hover:border-sage-200 transition-all duration-200">
                    <p className="text-slate-800 font-semibold text-sm">{role}</p>
                    <p className="text-sage-600 text-xs font-medium mt-0.5 mb-1">{org}</p>
                    <time className="text-slate-400 text-[11px] mb-2 block" dateTime={dateTime}>
                      {period}
                    </time>
                    <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Certification badges */}
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 to-sage-900 p-8">
          <div className="flex items-center gap-2 mb-6">
            <Award className="w-5 h-5 text-gold-400" aria-hidden="true" />
            <h3 className="text-white font-semibold text-sm">Certifications &amp; Specialisations</h3>
          </div>
          <ul
            className="grid sm:grid-cols-2 md:grid-cols-3 gap-3"
            role="list"
            aria-label="Certifications and specialisations"
          >
            {certBadges.map(badge => (
              <li
                key={badge}
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors duration-200"
              >
                <CheckCircle2 className="w-4 h-4 text-sage-400 shrink-0" aria-hidden="true" />
                <span className="text-slate-200 text-xs font-medium">{badge}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
