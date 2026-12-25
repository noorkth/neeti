'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

export default function FaqAccordion({ faqs = [] }) {
  const [openIndex, setOpenIndex] = useState(0)

  if (!faqs.length) return null

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx
        return (
          <div
            key={faq.question}
            className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-xs transition-colors hover:border-sage-200"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
              aria-expanded={isOpen}
              className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
            >
              <span className="font-semibold text-slate-900 text-sm sm:text-base leading-snug">
                {faq.question}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-sage-600 shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-slate-600 text-sm leading-relaxed border-t border-slate-100">
                {faq.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
