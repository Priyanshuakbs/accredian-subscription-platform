const testimonials = [
  {
    quote: 'The training program was highly relevant and practical. Our team immediately applied the learnings, resulting in measurable improvements within weeks.',
    name: 'Rajesh Kumar',
    role: 'L&D Head',
    company: 'ADP',
    initials: 'RK',
    color: 'from-blue-500 to-blue-700',
  },
  {
    quote: 'Accredian understood our unique challenges and designed a program that addressed them perfectly. The quality of instructors was exceptional.',
    name: 'Meera Patel',
    role: 'HR Director',
    company: 'Bayer',
    initials: 'MP',
    color: 'from-green-500 to-green-700',
  },
  {
    quote: 'What impressed us most was the blend of theory and hands-on application. Our engineers are now confident leading data-driven projects independently.',
    name: 'Vikram Singh',
    role: 'VP Engineering',
    company: 'HCL Technologies',
    initials: 'VS',
    color: 'from-purple-500 to-purple-700',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
            What Our <span className="text-blue-600">Clients</span> Say
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Hear from organizations that transformed their teams with Accredian
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="section-card p-7 hover-lift flex flex-col">
              {/* Quote icon */}
              <div className="text-blue-200 text-5xl font-serif leading-none mb-3 select-none">&ldquo;</div>

              <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">{t.quote}</p>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs">{t.role} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
