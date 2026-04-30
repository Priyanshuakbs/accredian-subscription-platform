'use client'
import { useState } from 'react'

const faqCategories = [
  {
    category: 'About the Course',
    items: [
      {
        q: 'What types of corporate training programs does Accredian offer?',
        a: 'Accredian provides industry-specific, customizable training programs tailored to meet your organization\'s unique needs, covering domains like leadership, tech, data, and fintech.',
      },
      {
        q: 'What domain specializations are available?',
        a: 'We offer expertise in various domains, including Leadership Development, Tech & Data, Fintech, Digital Business, Product Innovation, Operations Management, and Generative AI.',
      },
    ],
  },
  {
    category: 'About the Delivery',
    items: [
      {
        q: 'Can the courses be customized for specific industries or teams?',
        a: 'Absolutely! Our programs are fully customizable. We work with your team to tailor content, case studies, and projects to your industry and organizational needs.',
      },
      {
        q: 'What modes of delivery are available?',
        a: 'We offer three modes: Online (live and self-paced), Offline (on-site at your premises), and Hybrid (combination of both). Choose what works best for your team.',
      },
    ],
  },
  {
    category: 'Miscellaneous',
    items: [
      {
        q: 'How do I get started with Accredian Enterprise?',
        a: 'Simply click the "Enquire Now" button and fill in your details. Our enterprise team will reach out within 24 hours to understand your needs and propose a tailored solution.',
      },
      {
        q: 'What is the minimum team size required?',
        a: 'We work with teams of all sizes. Whether you have 5 employees or 5,000, our programs scale to fit your requirements.',
      },
    ],
  },
]

export default function FAQs() {
  const [activeCategory, setActiveCategory] = useState(0)
  const [openItem, setOpenItem] = useState(null)

  return (
    <section id="faqs" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Frequently Asked{' '}
            <span className="text-blue-600">Questions</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-[220px_1fr] gap-6">
          {/* Category tabs */}
          <div className="flex md:flex-col gap-2">
            {faqCategories.map((cat, i) => (
              <button
                key={cat.category}
                onClick={() => { setActiveCategory(i); setOpenItem(null) }}
                className={`text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  activeCategory === i
                    ? 'bg-white text-blue-600 shadow-sm border border-blue-100'
                    : 'text-gray-500 hover:bg-white/50'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {/* FAQ items */}
          <div className="section-card divide-y divide-gray-100">
            {faqCategories[activeCategory].items.map((item, i) => (
              <div key={i} className="faq-item">
                <button
                  onClick={() => setOpenItem(openItem === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-gray-900 text-sm sm:text-base pr-4">{item.q}</span>
                  <svg
                    className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                      openItem === i ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openItem === i && (
                  <div className="px-5 pb-5 text-gray-500 text-sm leading-relaxed animate-fade-in-up">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
