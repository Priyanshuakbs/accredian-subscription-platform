const steps = [
  {
    num: 1,
    title: 'Skill Gap Analysis',
    desc: 'Assess team skill gaps and developmental needs.',
    icon: (
      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  },
  {
    num: 2,
    title: 'Customized Training Plan',
    desc: 'Create a tailored roadmap addressing organizational goals.',
    icon: (
      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 3h20M21 3v11a2 2 0 01-2 2H5a2 2 0 01-2-2V3m7 18l5-5 5 5" />
      </svg>
    ),
  },
  {
    num: 3,
    title: 'Flexible Program Delivery',
    desc: 'Deliver adaptable programs aligned with industry and organizational needs.',
    icon: (
      <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <rect width="20" height="14" x="2" y="3" rx="2" strokeWidth={1.5} />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 7.75l3.664 2.249a.75.75 0 010 1.278L10 13.527M12 17v4M8 21h8" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section id="howItWorks" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* CAT Framework */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Our <span className="text-blue-600">CAT</span> Framework
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-8">
            A proven methodology: Concept → Application → Tools
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-0 mb-12">
            {['Concept', 'Application', 'Tools'].map((item, i) => (
              <div key={item} className="flex items-center">
                <div className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl text-sm">
                  {item}
                </div>
                {i < 2 && (
                  <svg className="w-8 h-8 text-blue-400 mx-2 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Steps */}
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            How It <span className="text-blue-600">Works</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {steps.map((step) => (
            <div
              key={step.num}
              className="section-card p-8 text-center hover-lift border-t-4 border-blue-500 relative"
            >
              {/* Step number badge */}
              <span className="absolute -top-3 left-6 w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center text-sm font-bold border-2 border-white">
                {step.num}
              </span>

              <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-5">
                {step.icon}
              </div>
              <h3 className="font-bold text-lg text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
