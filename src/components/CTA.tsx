import { Phone, ArrowRight } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contact" className="relative py-20 md:py-28 bg-neutral-900 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-[800px] h-[400px] rounded-full bg-lime-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-sm font-semibold tracking-widest uppercase text-lime-500 mb-4">
          Get Started Today
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-100 leading-tight">
          Ready to Transform{' '}
          <span className="text-lime-500">Your Landscape?</span>
        </h2>
        <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
          Contact us today for a free consultation and estimate. Let our experienced
          team bring your outdoor vision to life.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:+17135187219"
            className="inline-flex items-center gap-3 rounded-full bg-lime-500 px-10 py-5 text-lg font-bold text-neutral-900 transition-all hover:bg-lime-400 hover:shadow-2xl hover:shadow-lime-500/30 hover:-translate-y-1"
          >
            <Phone className="h-6 w-6" />
            (713) 518-7219
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-8 py-5 text-base font-medium text-gray-300 transition-all hover:border-lime-500/50 hover:text-lime-500"
          >
            Explore Services
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Reassurance */}
        <p className="mt-8 text-sm text-gray-500">
          Free estimates &middot; No obligation &middot; Same-day response
        </p>
      </div>
    </section>
  )
}
