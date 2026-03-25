import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'What areas in Houston do you serve?',
    answer:
      'We serve the entire Greater Houston area, including Katy, Sugar Land, The Woodlands, Pearland, Cypress, Spring, and surrounding communities. Contact us to confirm service availability in your specific area.',
  },
  {
    question: 'Do you offer free estimates?',
    answer:
      'Yes! We provide free, no-obligation estimates for all our services. One of our landscape professionals will visit your property, discuss your vision, and provide a detailed quote. Call us at (713) 518-7219 to schedule.',
  },
  {
    question: 'Are you licensed and insured?',
    answer:
      'Absolutely. Ventura Landscape is fully licensed, bonded, and insured in the state of Texas. We carry comprehensive general liability and workers\' compensation insurance to protect both our clients and team members.',
  },
  {
    question: 'How often should I schedule lawn maintenance?',
    answer:
      'In Houston\'s climate, we recommend weekly mowing during the growing season (March-November) and bi-weekly during winter months. We offer flexible maintenance plans tailored to your lawn\'s specific needs and your budget.',
  },
  {
    question: 'What is the typical timeline for a landscape design project?',
    answer:
      'Small projects like garden bed installations can be completed in 1-3 days. Medium projects such as patio installations typically take 1-2 weeks. Full landscape redesigns may take 3-6 weeks depending on scope. We provide detailed timelines during the estimate process.',
  },
  {
    question: 'Do you handle irrigation system repairs?',
    answer:
      'Yes, we handle all irrigation needs including installation of new sprinkler systems, repairs to existing systems, seasonal adjustments, winterization, and smart controller upgrades. We also install French drains and other drainage solutions.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="relative py-20 md:py-28 bg-neutral-800/50">
      {/* Top divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-500/20 to-transparent" />

      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-lime-500 mb-4">
            FAQ
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-gray-100 leading-tight">
            Common Questions
          </h2>
          <p className="mt-4 text-gray-400 text-lg">
            Everything you need to know about our landscaping services.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className="rounded-xl border border-neutral-700/50 bg-neutral-800/60 overflow-hidden transition-colors hover:border-lime-500/20"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-gray-200 pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-lime-500 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm text-gray-400 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-lime-500/20 to-transparent" />
    </section>
  )
}
