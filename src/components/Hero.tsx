import { Phone, Star, ArrowRight } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-900 via-neutral-900/95 to-neutral-900" />

      {/* Decorative grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#84cc16 1px, transparent 1px), linear-gradient(90deg, #84cc16 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Accent glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-lime-500/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
        {/* Rating badge */}
        <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-lime-500/20 bg-lime-500/10 px-4 py-2 mb-8">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-lime-500 text-lime-500" />
            ))}
          </div>
          <span className="text-sm font-medium text-lime-500">
            4.9 Rating
          </span>
          <span className="text-sm text-gray-400">
            (135 Reviews)
          </span>
        </div>

        {/* Headline */}
        <h1 className="animate-fade-in-up delay-100 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.1] tracking-tight text-gray-100 max-w-4xl mx-auto">
          Transform Your{' '}
          <span className="text-lime-500">Outdoor Space</span>
          {' '}into a Living Masterpiece
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up delay-200 mt-6 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
          Houston's trusted landscaping experts. From lawn care to custom hardscaping,
          we create outdoor environments that elevate your property and lifestyle.
        </p>

        {/* CTAs */}
        <div className="animate-fade-in-up delay-300 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="tel:+17135187219"
            className="inline-flex items-center gap-2 rounded-full bg-lime-500 px-8 py-4 text-base font-semibold text-neutral-900 transition-all hover:bg-lime-400 hover:shadow-xl hover:shadow-lime-500/25 hover:-translate-y-0.5"
          >
            <Phone className="h-5 w-5" />
            Call (713) 518-7219
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-8 py-4 text-base font-medium text-gray-300 transition-all hover:border-lime-500/50 hover:text-lime-500 hover:-translate-y-0.5"
          >
            View Services
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        {/* Trust indicators */}
        <div className="animate-fade-in-up delay-400 mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
          {[
            { value: '12+', label: 'Years Experience' },
            { value: '2,500+', label: 'Projects Completed' },
            { value: '100%', label: 'Licensed & Insured' },
            { value: '24/7', label: 'Emergency Service' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-lime-500">{stat.value}</div>
              <div className="mt-1 text-xs md:text-sm text-gray-500">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-neutral-900 to-transparent" />
    </section>
  )
}
