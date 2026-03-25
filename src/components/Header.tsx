import { useState } from 'react'
import { Phone, Menu, X, Leaf } from 'lucide-react'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-neutral-900/90 backdrop-blur-md border-b border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <Leaf className="h-7 w-7 text-lime-500 transition-transform group-hover:rotate-12" />
            <span className="text-xl font-bold tracking-tight text-gray-100">
              Ventura<span className="text-lime-500"> Landscape</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-400 transition-colors hover:text-lime-500"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Phone CTA */}
          <a
            href="tel:+17135187219"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-lime-500 px-5 py-2.5 text-sm font-semibold text-neutral-900 transition-all hover:bg-lime-400 hover:shadow-lg hover:shadow-lime-500/25"
          >
            <Phone className="h-4 w-4" />
            (713) 518-7219
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 text-gray-400 hover:text-lime-500 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-neutral-900/98 border-t border-neutral-800 animate-fade-in">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-4 py-3 text-base font-medium text-gray-400 hover:bg-neutral-800 hover:text-lime-500 transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+17135187219"
              className="flex items-center justify-center gap-2 mt-4 rounded-full bg-lime-500 px-5 py-3 text-base font-semibold text-neutral-900 transition-all hover:bg-lime-400"
            >
              <Phone className="h-4 w-4" />
              (713) 518-7219
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
