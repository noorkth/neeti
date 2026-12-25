import { Stethoscope, ClipboardCheck, Utensils, Video } from 'lucide-react'

const trustItems = [
  {
    icon: Stethoscope,
    title: 'Clinical Nutrition',
    desc: 'Dual-qualified Clinical Dietician & Registered Nurse',
  },
  {
    icon: ClipboardCheck,
    title: 'Personalised Plans',
    desc: 'Built around your lab reports, meds & schedule',
  },
  {
    icon: Utensils,
    title: 'Nepal-Friendly Meals',
    desc: 'Practical everyday dal-bhat-tarkari & local foods',
  },
  {
    icon: Video,
    title: 'In-Person & Online',
    desc: 'Kathmandu clinic visits & video consultations',
  },
]

export default function TrustStrip() {
  return (
    <section aria-label="Key highlights" className="bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustItems.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sage-50 border border-sage-100 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5 text-sage-600" aria-hidden="true" />
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm">{title}</p>
                <p className="text-slate-500 text-xs leading-relaxed mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
