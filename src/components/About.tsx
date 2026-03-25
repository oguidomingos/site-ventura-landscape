import { Shield, Award, Clock, Users } from 'lucide-react'

const stats = [
  {
    icon: Clock,
    value: '12+',
    label: 'Years Serving Houston',
    description: 'Over a decade of trusted landscaping excellence in the Greater Houston area.',
  },
  {
    icon: Users,
    value: '2,500+',
    label: 'Happy Clients',
    description: 'Residential and commercial clients who trust us with their outdoor spaces.',
  },
  {
    icon: Award,
    value: '4.9',
    label: 'Star Rating',
    description: 'Consistently rated among the top landscaping companies in Houston.',
  },
  {
    icon: Shield,
    value: '100%',
    label: 'Licensed & Insured',
    description: 'Fully licensed, bonded, and insured for your peace of mind.',
  },
]

export default function About() {
  return (
    <section id="about" className="relative py-20 md:py-28 bg-neutral-800/50">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-500/20 to-transparent" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text content */}
          <div className="animate-slide-in-left">
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-lime-500 mb-4">
              About Ventura
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-100 leading-tight">
              Houston's Landscape{' '}
              <span className="text-lime-500">Professionals</span>
            </h2>
            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              At Ventura Landscape, we believe every outdoor space has the potential to become
              something extraordinary. Since our founding, we've been dedicated to bringing
              that vision to life for Houston homeowners and businesses.
            </p>
            <p className="mt-4 text-gray-400 leading-relaxed">
              Our team combines horticultural expertise with innovative design to deliver
              landscapes that thrive in Houston's unique climate. From the initial consultation
              to final installation, we're committed to exceeding your expectations.
            </p>

            {/* Key differentiators */}
            <div className="mt-8 grid grid-cols-2 gap-4">
              {['Family-Owned', 'Eco-Friendly Practices', 'Custom Solutions', 'Free Estimates'].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-lime-500" />
                    <span className="text-sm text-gray-300">{item}</span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 gap-4 animate-slide-in-right">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.label}
                  className="group rounded-2xl border border-neutral-700/50 bg-neutral-800/80 p-6 transition-all duration-300 hover:border-lime-500/30 hover:shadow-lg hover:shadow-lime-500/5"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="h-5 w-5 text-lime-500 mb-3" />
                  <div className="text-3xl font-bold text-gray-100">{stat.value}</div>
                  <div className="mt-1 text-sm font-medium text-lime-500">{stat.label}</div>
                  <p className="mt-2 text-xs text-gray-500 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-500/20 to-transparent" />
    </section>
  )
}
