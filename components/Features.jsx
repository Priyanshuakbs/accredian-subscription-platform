const edgeItems = [
  {
    title: 'Tailored Solutions',
    desc: 'Customized programs designed to address your unique business challenges and team requirements.',
  },
  {
    title: 'Expert Guidance',
    desc: 'Industry veterans and academic leaders drive every learning experience.',
  },
  {
    title: 'Innovative Framework',
    desc: 'Our proprietary CAT framework ensures concept mastery, real application, and tool proficiency.',
  },
  {
    title: 'Advanced Technology',
    desc: 'AI-powered learning paths that adapt to individual progress and organizational goals.',
  },
  {
    title: 'Diverse Offerings',
    desc: 'Programs spanning tech, leadership, fintech, product, and operations domains.',
  },
  {
    title: 'Proven Impact',
    desc: 'Measurable outcomes with real-time analytics tracking learning ROI.',
  },
  {
    title: 'Flexible Delivery',
    desc: 'Online, offline, and hybrid modes to fit your workforce schedule.',
  },
]

export default function AccredianEdge() {
  return (
    <section id="accredianEdge" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            The Accredian{' '}
            <span className="text-blue-600">Edge</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            What makes our enterprise training framework stand apart
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 sm:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-blue-300 sm:transform sm:-translate-x-1/2" />

          {edgeItems.map((item, i) => (
            <div
              key={item.title}
              className={`relative flex items-start gap-6 mb-10 ${
                i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'
              }`}
            >
              {/* Dot */}
              <div className="absolute left-6 sm:left-1/2 w-3 h-3 bg-blue-600 border-2 border-blue-100 rounded-full transform -translate-x-1/2 mt-2 z-10" />

              {/* Content card */}
              <div className={`ml-14 sm:ml-0 sm:w-[45%] ${i % 2 === 0 ? 'sm:pr-8 sm:text-right' : 'sm:pl-8 sm:text-left sm:ml-auto'}`}>
                <div className="section-card p-5 hover-lift border border-blue-50">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-7 h-7 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </span>
                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
