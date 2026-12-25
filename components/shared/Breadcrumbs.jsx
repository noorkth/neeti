import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export default function Breadcrumbs({ items = [], dark = false }) {
  if (!items.length) return null

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`w-3.5 h-3.5 ${dark ? 'text-slate-400' : 'text-slate-400'}`}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={dark ? 'text-sage-200' : 'text-slate-700'}
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    dark
                      ? 'text-slate-300 hover:text-white'
                      : 'text-slate-500 hover:text-sage-700'
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
