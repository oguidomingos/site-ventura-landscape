import { Star, Quote } from 'lucide-react'

interface Review {
  name: string
  text: string
  rating: number
  service: string
}

const reviews: Review[] = [
  {
    name: 'Maria Gonzalez',
    text: 'Ventura transformed our backyard from a bare lot into a stunning garden oasis. The attention to detail was incredible and the crew was professional from start to finish.',
    rating: 5,
    service: 'Landscape Design',
  },
  {
    name: 'James Patterson',
    text: 'Been using them for lawn maintenance for over three years now. Always reliable, always on time, and the lawn looks better than ever. Highly recommend their services.',
    rating: 5,
    service: 'Lawn Maintenance',
  },
  {
    name: 'Sarah Chen',
    text: 'They installed a beautiful paver patio and pergola in our backyard. The craftsmanship is outstanding and the project was completed on time and within budget.',
    rating: 5,
    service: 'Hardscaping',
  },
  {
    name: 'Robert Williams',
    text: 'Had several large oak trees that needed professional trimming. The crew was knowledgeable, careful, and left the property cleaner than they found it.',
    rating: 5,
    service: 'Tree Services',
  },
  {
    name: 'Linda Martinez',
    text: 'Our irrigation system was a mess before Ventura came in. They redesigned the entire system and our water bill dropped significantly. Great investment.',
    rating: 5,
    service: 'Irrigation & Drainage',
  },
  {
    name: 'David Thompson',
    text: 'The spring cleanup service was thorough and affordable. They mulched all the beds, trimmed the hedges, and removed all the debris. Yard has never looked better.',
    rating: 5,
    service: 'Seasonal Services',
  },
]

export default function Reviews() {
  return (
    <section id="reviews" className="relative py-20 md:py-28 bg-neutral-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-lime-500 mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-100 leading-tight">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            Don't just take our word for it. Here's what Houston homeowners
            have to say about working with Ventura Landscape.
          </p>
        </div>

        {/* Reviews grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="group relative rounded-2xl border border-neutral-800 bg-neutral-800/40 p-6 transition-all duration-300 hover:border-lime-500/20 hover:bg-neutral-800/70 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote icon */}
              <Quote className="h-8 w-8 text-lime-500/20 mb-4" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-lime-500 text-lime-500" />
                ))}
              </div>

              {/* Review text */}
              <p className="text-gray-400 text-sm leading-relaxed mb-6">
                "{review.text}"
              </p>

              {/* Reviewer */}
              <div className="flex items-center justify-between border-t border-neutral-700/50 pt-4">
                <div>
                  <div className="font-medium text-gray-200 text-sm">{review.name}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{review.service}</div>
                </div>
                <div className="flex items-center gap-1 rounded-full bg-lime-500/10 px-3 py-1">
                  <Star className="h-3 w-3 fill-lime-500 text-lime-500" />
                  <span className="text-xs font-medium text-lime-500">5.0</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating */}
        <div className="mt-12 text-center animate-fade-in">
          <div className="inline-flex items-center gap-3 rounded-full border border-neutral-800 bg-neutral-800/50 px-6 py-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-lime-500 text-lime-500" />
              ))}
            </div>
            <span className="text-sm text-gray-400">
              <span className="font-semibold text-gray-100">4.9</span> average from{' '}
              <span className="font-semibold text-gray-100">135</span> reviews
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
