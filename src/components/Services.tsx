import {
  Scissors,
  Palette,
  Droplets,
  TreePine,
  Hammer,
  Sun,
  type LucideIcon,
} from 'lucide-react'

interface Service {
  icon: LucideIcon
  title: string
  description: string
  features: string[]
}

const services: Service[] = [
  {
    icon: Scissors,
    title: 'Lawn Maintenance',
    description: 'Keep your lawn pristine year-round with our professional maintenance programs.',
    features: ['Mowing & Edging', 'Weed Control', 'Fertilization'],
  },
  {
    icon: Palette,
    title: 'Landscape Design',
    description: 'Custom designs that transform your vision into a stunning outdoor reality.',
    features: ['Custom Design', 'Plantings', 'Garden Beds'],
  },
  {
    icon: Droplets,
    title: 'Irrigation & Drainage',
    description: 'Smart water management solutions to protect your landscape investment.',
    features: ['Sprinkler Install', 'Repair', 'French Drains'],
  },
  {
    icon: TreePine,
    title: 'Tree Services',
    description: 'Expert arborist care to maintain healthy, beautiful trees on your property.',
    features: ['Trimming', 'Removal', 'Stump Grinding'],
  },
  {
    icon: Hammer,
    title: 'Hardscaping',
    description: 'Durable, beautiful hardscape features that add structure and value.',
    features: ['Patios & Walkways', 'Retaining Walls', 'Pergolas'],
  },
  {
    icon: Sun,
    title: 'Seasonal Services',
    description: 'Prepare your landscape for every season with our specialized programs.',
    features: ['Spring Cleanup', 'Fall Prep', 'Mulching'],
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-20 md:py-28 bg-neutral-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-lime-500 mb-4">
            Our Services
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-100 leading-tight">
            Complete Landscape Solutions
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            From routine maintenance to full property transformations, we deliver
            results that exceed expectations.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group relative rounded-2xl border border-neutral-800 bg-neutral-800/50 p-8 transition-all duration-300 hover:border-lime-500/30 hover:bg-neutral-800/80 hover:-translate-y-1 hover:shadow-xl hover:shadow-lime-500/5 animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className="mb-6 inline-flex items-center justify-center rounded-xl bg-lime-500/10 p-3 transition-colors group-hover:bg-lime-500/20">
                  <Icon className="h-6 w-6 text-lime-500" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-100 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-lime-500 shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover accent line */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-lime-500/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
