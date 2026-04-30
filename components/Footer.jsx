export default function Footer({ onEnquireClick }) {
  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Top section */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-8 pb-8 border-b border-gray-200">
          {/* Brand */}
          <div>
            <a href="#home" className="flex flex-col mb-4">
              <span className="text-blue-600 font-bold text-3xl tracking-tight leading-none" style={{ fontFamily: 'serif' }}>
                accredian
              </span>
              <span className="text-gray-400 text-xs tracking-wider">credentials that matter</span>
            </a>

            {/* Social icons */}
            <div className="flex gap-3 mt-4">
              {[
                { label: 'Facebook', icon: 'f' },
                { label: 'LinkedIn', icon: 'in' },
                { label: 'Twitter', icon: '𝕏' },
                { label: 'Instagram', icon: '📷' },
                { label: 'YouTube', icon: '▶' },
              ].map((s) => (
                <button
                  key={s.label}
                  aria-label={s.label}
                  className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center text-gray-500 hover:text-blue-600 hover:bg-blue-50 transition-colors text-xs font-bold"
                >
                  {s.icon}
                </button>
              ))}
            </div>
          </div>

          {/* Enquire Now */}
          <div className="text-right">
            <button
              onClick={onEnquireClick}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Enquire Now
            </button>
            <p className="text-gray-400 text-sm mt-2">Speak with our Advisor</p>
          </div>
        </div>

        {/* Links section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-8">
          {/* Company links */}
          <div>
            <h4 className="text-gray-900 font-bold text-sm mb-4">Accredian</h4>
            <ul className="space-y-2.5">
              {['About', 'Blog', 'Why Accredian'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-500 hover:text-blue-600 text-sm transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-gray-900 font-bold text-sm mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm text-gray-500">
              <p>
                Email us:{' '}
                <a href="mailto:enterprise@accredian.com" className="text-blue-600 hover:text-blue-700 transition-colors">
                  enterprise@accredian.com
                </a>
              </p>
              <p>
                Office Address: 4th Floor, 250, Phase IV, Udyog Vihar, Sector 18,
                Gurugram, Haryana
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 border-t border-gray-200">
          <p className="text-gray-400 text-sm text-center">
            © 2026 Accredian A Brand of FullStack Education Pvt Ltd. All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  )
}
