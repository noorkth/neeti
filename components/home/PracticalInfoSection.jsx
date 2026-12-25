import { MapPin, Clock, Banknote, ClipboardList, ExternalLink, Video } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'

/**
 * Practical clinic information & first-visit checklist.
 * Automatically hides address, map, hours, or fee blocks while null in data/siteConfig.js.
 */
export default function PracticalInfoSection() {
  const { clinic, contact } = siteConfig
  const hasClinicDetails = Boolean(
    clinic.address ||
      clinic.mapLinkUrl ||
      clinic.mapEmbedUrl ||
      (Array.isArray(clinic.hours) && clinic.hours.length > 0) ||
      (Array.isArray(clinic.fees) && clinic.fees.length > 0)
  )

  return (
    <section aria-label="Practical consultation information" className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sage-50 text-sage-700 text-xs font-semibold tracking-widest uppercase mb-3">
            Practical Info
          </span>
          <h2 className="font-serif text-3xl lg:text-4xl font-bold text-slate-900 mb-3">
            Preparing for Your <span className="gradient-text">Consultation</span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base">
            Available in-person in {contact.city} and online via video call across Nepal and abroad.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left: Clinic info / consultation modes */}
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7 space-y-6">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center shrink-0">
                <Video className="w-5 h-5 text-sage-700" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-slate-900 text-lg">
                  In-Person &amp; Online Appointments
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mt-1">
                  Consultations are available in-person in Kathmandu and online via WhatsApp, Google Meet, or Zoom. Typical response time is <strong>{contact.responseTime}</strong>.
                </p>
              </div>
            </div>

            {hasClinicDetails && (
              <div className="space-y-4 pt-4 border-t border-slate-200/80">
                {clinic.address && (
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-sage-600 shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Clinic Address
                      </p>
                      <p className="text-sm text-slate-800 mt-0.5">{clinic.address}</p>
                      {clinic.mapLinkUrl && (
                        <a
                          href={clinic.mapLinkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-sage-700 hover:text-sage-800 mt-1"
                        >
                          Open in Google Maps
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                )}

                {Array.isArray(clinic.hours) && clinic.hours.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-sage-600 shrink-0 mt-1" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Consultation Hours
                      </p>
                      <ul className="text-sm text-slate-800 mt-0.5 space-y-0.5">
                        {clinic.hours.map(line => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {Array.isArray(clinic.fees) && clinic.fees.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Banknote className="w-4 h-4 text-sage-600 shrink-0 mt-1" aria-hidden="true" />
                    <div className="w-full">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Consultation Fees
                      </p>
                      <ul className="mt-1 space-y-1 text-sm text-slate-800">
                        {clinic.fees.map(item => (
                          <li key={item.label} className="flex justify-between gap-4">
                            <span>{item.label}</span>
                            <span className="font-semibold text-sage-700">{item.amount}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}

                {clinic.mapEmbedUrl && (
                  <div className="rounded-2xl overflow-hidden border border-slate-200 aspect-video">
                    <iframe
                      title="Clinic Location Map"
                      src={clinic.mapEmbedUrl}
                      className="w-full h-full border-0"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: What to bring checklist */}
          <div className="rounded-3xl border border-sage-200 bg-sage-50/50 p-7">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center shrink-0">
                <ClipboardList className="w-5 h-5 text-sage-700" aria-hidden="true" />
              </div>
              <h3 className="font-serif font-bold text-slate-900 text-lg">
                What to Bring to Your First Visit
              </h3>
            </div>
            <ul className="space-y-3">
              {clinic.firstVisitChecklist.map(item => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                  <span className="mt-1.5 w-2 h-2 rounded-full bg-sage-600 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
