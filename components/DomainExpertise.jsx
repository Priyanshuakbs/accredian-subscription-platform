const domains = [
  { title: 'Product & Innovation Hub', icon: '🚀', color: 'from-purple-500 to-purple-700' },
  { title: 'Gen-AI Mastery', icon: '🤖', color: 'from-blue-500 to-blue-700' },
  { title: 'Leadership Elevation', icon: '👑', color: 'from-amber-500 to-amber-700' },
  { title: 'Tech & Data Insights', icon: '📊', color: 'from-green-500 to-green-700' },
  { title: 'Operations Excellence', icon: '⚙️', color: 'from-slate-500 to-slate-700' },
  { title: 'Digital Enterprise', icon: '🌐', color: 'from-cyan-500 to-cyan-700' },
  { title: 'Fintech Innovation Lab', icon: '💰', color: 'from-emerald-500 to-emerald-700' },
]

export default function DomainExpertise() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            Domain Expertise{' '}
            <span className="text-blue-600">Hubs</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Specialized training across critical business domains
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {domains.map((domain) => (
            <div
              key={domain.title}
              className="section-card p-6 hover-lift text-center group cursor-pointer"
            >
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${domain.color} flex items-center justify-center mx-auto mb-4 text-2xl shadow-lg`}>
                {domain.icon}
              </div>
              <h3 className="text-gray-900 font-semibold text-sm leading-tight">
                {domain.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
