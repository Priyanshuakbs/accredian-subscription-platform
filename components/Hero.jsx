'use client'

export default function Hero({ onEnquireClick }) {
  return (
    <section id="home" className="pt-20 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="section-card overflow-hidden">
          <div className="grid lg:grid-cols-2 items-center">
            {/* Left Content */}
            <div className="p-8 sm:p-12 lg:p-16 animate-fade-in-up">
              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.1] mb-6 text-gray-900">
                Next-Gen{' '}
                <span className="text-blue-600">Expertise</span>
                <br />
                For Your{' '}
                <span className="text-blue-600">Enterprise</span>
              </h1>

              <p className="text-gray-500 text-lg sm:text-xl mb-8 leading-relaxed">
                Cultivate high-performance<br className="hidden sm:block" />
                teams through expert learning.
              </p>

              {/* Checkmarks */}
              <div className="flex flex-wrap gap-4 sm:gap-6 mb-10">
                {['Tailored Solutions', 'Industry Insights', 'Expert Guidance'].map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" strokeWidth="2" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                    </svg>
                    <span className="text-gray-700 text-sm font-medium">{item}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button
                onClick={onEnquireClick}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-lg text-base transition-all duration-200 hover:shadow-lg hover:shadow-blue-200"
              >
                Enquire Now
              </button>
            </div>

            {/* Right Image */}
            <div className="hidden lg:flex items-end justify-end relative h-full min-h-[400px]">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-blue-100/50" />
              <img
                src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/imagehuman.png"
                alt="Enterprise professionals"
                className="relative z-10 w-full max-w-md object-contain object-bottom ml-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
