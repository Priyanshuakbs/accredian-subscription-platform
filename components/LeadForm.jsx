'use client'
import { useState } from 'react'

const domains = [
  'Leadership Development',
  'Tech & Data',
  'Fintech',
  'Digital Business',
  'Product Innovation',
  'Operations Management',
  'Generative AI',
  'Other',
]

const deliveryModes = ['Online', 'Offline', 'Hybrid']

export default function LeadForm({ isOpen, onClose }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    domain: '',
    candidates: '',
    deliveryMode: '',
    location: '',
  })
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', phone: '', companyName: '', domain: '', candidates: '', deliveryMode: '', location: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-content">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Enquire Now</h2>
            <p className="text-gray-500 text-sm">Fill in the details and we&apos;ll reach out within 24 hours</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-gray-900 font-bold text-xl mb-2">Thank You!</h3>
              <p className="text-gray-500 text-sm mb-6">Our team will reach out within 24 hours.</p>
              <button
                onClick={onClose}
                className="bg-blue-600 text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Row 1: Name + Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-1.5">Name <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="form-input"
                  />
                </div>
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-1.5">Email <span className="text-red-400">*</span></label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="work@company.com"
                    className="form-input"
                  />
                </div>
              </div>

              {/* Row 2: Phone + Company */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-1.5">Phone <span className="text-red-400">*</span></label>
                  <div className="flex gap-2">
                    <select className="form-input w-20 text-xs" defaultValue="+91">
                      <option>+91</option>
                      <option>+1</option>
                      <option>+44</option>
                      <option>+971</option>
                    </select>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      placeholder="Phone number"
                      className="form-input flex-1"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-1.5">Company Name <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    name="companyName"
                    value={form.companyName}
                    onChange={handleChange}
                    required
                    placeholder="Your company"
                    className="form-input"
                  />
                </div>
              </div>

              {/* Row 3: Domain + Candidates */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-1.5">Select Domain <span className="text-red-400">*</span></label>
                  <select
                    name="domain"
                    value={form.domain}
                    onChange={handleChange}
                    required
                    className="form-input"
                  >
                    <option value="" disabled>Choose domain</option>
                    {domains.map((d) => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-1.5">No. of Candidates <span className="text-red-400">*</span></label>
                  <input
                    type="number"
                    name="candidates"
                    value={form.candidates}
                    onChange={handleChange}
                    required
                    min="1"
                    placeholder="e.g. 50"
                    className="form-input"
                  />
                </div>
              </div>

              {/* Row 4: Delivery Mode + Location */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-1.5">Mode of Delivery <span className="text-red-400">*</span></label>
                  <select
                    name="deliveryMode"
                    value={form.deliveryMode}
                    onChange={handleChange}
                    required
                    className="form-input"
                  >
                    <option value="" disabled>Select mode</option>
                    {deliveryModes.map((m) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-600 text-xs font-medium mb-1.5">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="City / Region"
                    className="form-input"
                  />
                </div>
              </div>

              {status === 'error' && (
                <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3.5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Submitting...
                  </>
                ) : (
                  'Submit'
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
