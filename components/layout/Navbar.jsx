'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Leaf, Phone } from 'lucide-react'
import { siteConfig } from '@/data/siteConfig'

const navLinks = [
  { label: 'Services', href: '/services' },
  { label: 'Nutrition Assessment', href: '/assessment' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact' },
]

/**
 * Sticky top navigation bar across all App Router pages.
 * Transparent over the dark botanical hero on `/`, opaque on inner pages and on scroll.
 */
export default function Navbar() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [pathname])

  const useLightBg = !isHome || scrolled || menuOpen

  const isActive = (href) => {
    if (href === '/#contact') return false
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useLightBg
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-200/60'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3.5">
          {/* ── Brand Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sage-500 to-sage-700 flex items-center justify-center shadow-md group-hover:shadow-sage-400/40 transition-shadow duration-300">
              <Leaf className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <p
                className={`font-serif font-semibold text-base leading-tight transition-colors duration-300 ${
                  useLightBg ? 'text-slate-900' : 'text-white'
                }`}
              >
                {siteConfig.brandName}
              </p>
              <p
                className={`text-[10px] font-medium tracking-widest uppercase transition-colors duration-300 ${
                  useLightBg ? 'text-sage-600' : 'text-sage-300'
                }`}
              >
                Clinical Dietician
              </p>
            </div>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.href)
                    ? 'text-sage-700 bg-sage-50 font-semibold'
                    : useLightBg
                      ? 'text-slate-600 hover:text-sage-700 hover:bg-sage-50'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* ── CTA & Direct Phone ── */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={siteConfig.contact.phoneHref}
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors duration-200 ${
                useLightBg ? 'text-slate-600 hover:text-sage-600' : 'text-white/80 hover:text-white'
              }`}
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              {siteConfig.contact.phoneDisplay}
            </a>
            <Link
              href="/#contact"
              className="px-5 py-2.5 bg-sage-600 hover:bg-sage-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-sage-600/25 hover:shadow-sage-600/40 transition-all duration-200 hover:-translate-y-0.5 pulse-glow"
            >
              Book Consultation
            </Link>
          </div>

          {/* ── Mobile CTA + Hamburger ── */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/#contact"
              className="px-3.5 py-2 bg-sage-600 hover:bg-sage-700 text-white text-xs font-semibold rounded-lg shadow-sm"
            >
              Book
            </Link>
            <button
              id="mobile-menu-btn"
              type="button"
              onClick={() => setMenuOpen(v => !v)}
              className={`p-2 rounded-lg transition-colors ${
                useLightBg ? 'text-slate-700 hover:bg-slate-100' : 'text-white hover:bg-white/10'
              }`}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Mobile Drawer ── */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white/98 backdrop-blur-md border-t border-slate-100 px-6 py-4 flex flex-col gap-1">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive(link.href)
                  ? 'text-sage-700 bg-sage-50 font-semibold'
                  : 'text-slate-700 hover:text-sage-700 hover:bg-sage-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={siteConfig.contact.phoneHref}
            className="px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:text-sage-700 hover:bg-sage-50 flex items-center gap-2"
          >
            <Phone className="w-4 h-4 text-sage-600" aria-hidden="true" />
            Call {siteConfig.contact.phoneDisplay}
          </a>
          <Link
            href="/#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-5 py-3 bg-sage-600 text-white text-sm font-semibold rounded-xl text-center shadow-md"
          >
            Book Consultation
          </Link>
        </div>
      </div>
    </header>
  )
}
