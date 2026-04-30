export default function WhoShouldJoin() {
  const profiles = [
    {
      title: 'Tech Professionals',
      desc: 'Enhance expertise, embrace tech, drive innovation.',
      icon: (
        <svg className="w-10 h-10 sm:w-14 sm:h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect width="20" height="14" x="2" y="3" rx="2" strokeWidth={1.5} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m9 10 2 2 4-4M12 17v4M8 21h8" />
        </svg>
      ),
    },
    {
      title: 'Non-Tech Professionals',
      desc: 'Adapt digitally, collaborate in tech environments.',
      icon: (
        <svg className="w-10 h-10 sm:w-14 sm:h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <rect width="20" height="14" x="2" y="3" rx="2" strokeWidth={1.5} />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m14.5 12.5-5-5M9.5 12.5l5-5M12 17v4M8 21h8" />
        </svg>
      ),
    },
    {
      title: 'Emerging Professionals',
      desc: 'Develop powerful skills for rapid career growth.',
      icon: (
        <svg className="w-10 h-10 sm:w-14 sm:h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.42 10.922a1 1 0 00-.019-1.838L12.83 5.18a2 2 0 00-1.66 0L2.6 9.08a1 1 0 000 1.832l8.57 3.908a2 2 0 001.66 0zM22 10v6M6 12.5V16a6 3 0 0012 0v-3.5" />
        </svg>
      ),
    },
    {
      title: 'Senior Professionals',
      desc: 'Strengthen leadership, enhance strategic decisions.',
      icon: (
        <svg className="w-10 h-10 sm:w-14 sm:h-14" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 20V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v16" />
          <rect width="20" height="14" x="2" y="6" rx="2" strokeWidth={1.5} />
        </svg>
      ),
    },
  ]

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto bg-universal rounded-2xl overflow-hidden">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left */}
          <div className="p-8 sm:p-12 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-lg sm:text-xl font-medium mb-2">Who Should Join?</h3>
              <h2 className="text-2xl sm:text-4xl font-bold leading-tight">
                Strategic Skill Enhancement
              </h2>
            </div>
            <div className="hidden md:block mt-6">
              <img
                src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/imagehuman.png"
                alt="Professional illustration"
                className="w-64 object-contain"
              />
            </div>
          </div>

          {/* Right */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 p-8 sm:p-12 text-white">
            {profiles.map((p) => (
              <div key={p.title} className="flex gap-4 sm:gap-2 flex-row sm:flex-col">
                <div className="flex-shrink-0">{p.icon}</div>
                <div>
                  <h3 className="text-base sm:text-xl font-semibold mb-1">{p.title}</h3>
                  <p className="text-sm text-blue-100">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
