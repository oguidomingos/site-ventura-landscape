import { Leaf, Phone, MapPin, Clock } from 'lucide-react'

const services = [
  'Lawn Maintenance',
  'Landscape Design',
  'Irrigation & Drainage',
  'Tree Services',
  'Hardscaping',
  'Seasonal Services',
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-neutral-900 border-t border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-12 md:py-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <Leaf className="h-6 w-6 text-lime-500" />
              <span className="text-lg font-bold text-gray-100">
                Ventura<span className="text-lime-500"> Landscape</span>
              </span>
            </a>
            <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
              Houston's trusted landscaping professionals. Transforming outdoor
              spaces with expertise and passion since 2012.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Services
            </h3>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-gray-500 transition-colors hover:text-lime-500"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+17135187219"
                  className="flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-lime-500"
                >
                  <Phone className="h-4 w-4 text-lime-500 shrink-0" />
                  (713) 518-7219
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-500">
                <MapPin className="h-4 w-4 text-lime-500 mt-0.5 shrink-0" />
                Houston, TX &amp; Surrounding Areas
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-500">
                <Clock className="h-4 w-4 text-lime-500 mt-0.5 shrink-0" />
                <div>
                  Mon - Sat: 7:00 AM - 6:00 PM
                  <br />
                  Sun: Emergency Only
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-300 mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', href: '#about' },
                { label: 'Services', href: '#services' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-500 transition-colors hover:text-lime-500"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-neutral-800 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {year} Ventura Landscape. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Licensed &amp; Insured &middot; Houston, TX
          </p>
        </div>
      </div>
    </footer>
  )
}
