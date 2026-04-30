'use client'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { PLANS } from '@/lib/plans'
import { checkPaymentWindow } from '@/lib/timeRestriction'

const planOrder = ['free', 'bronze', 'silver', 'gold']

export default function Pricing() {
  const { data: session } = useSession()
  const router = useRouter()
  const [currentPlan, setCurrentPlan] = useState('free')
  const [loading, setLoading] = useState(null)
  const [toast, setToast] = useState(null)
  const [showCheckoutForm, setShowCheckoutForm] = useState(null)
  const [timeInfo, setTimeInfo] = useState(null)

  useEffect(() => {
    // Fetch subscription status from API
    if (session?.user) {
      fetch('/api/subscription')
        .then((res) => res.json())
        .then((data) => {
          if (data.success && data.subscription) {
            setCurrentPlan(data.subscription.planId)
          }
        })
        .catch(() => {})
    }

    // Update time info every second
    const updateTime = () => setTimeInfo(checkPaymentWindow())
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [session])

  const showToast = (message, type = 'error') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 5000)
  }

  const handleSubscribe = (planId) => {
    if (planId === 'free') return

    // Check if logged in
    if (!session?.user) {
      router.push('/login')
      return
    }

    // Check time restriction
    const timeCheck = checkPaymentWindow()
    if (!timeCheck.isOpen) {
      showToast(timeCheck.message, 'warning')
      return
    }

    setShowCheckoutForm(planId)
  }

  const initiatePayment = async (planId) => {
    setLoading(planId)

    try {
      // Create order on server
      const res = await fetch('/api/razorpay/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planId }),
      })

      const data = await res.json()

      if (!data.success) {
        showToast(data.message || data.error, 'error')
        setLoading(null)
        return
      }

      // Open Razorpay checkout
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.order.amount,
        currency: data.order.currency,
        name: 'Accredian',
        description: `${data.plan.name} Plan Subscription`,
        order_id: data.order.id,
        prefill: {
          name: session.user.name,
          email: session.user.email,
        },
        theme: {
          color: '#1565d8',
        },
        handler: async function (response) {
          // Verify payment on server
          try {
            const verifyRes = await fetch('/api/razorpay/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                planId,
              }),
            })

            const verifyData = await verifyRes.json()

            if (verifyData.success) {
              setCurrentPlan(planId)
              setShowCheckoutForm(null)
              showToast(
                `🎉 ${data.plan.name} Plan activated! Invoice sent to ${session.user.email}`,
                'success'
              )
            } else {
              showToast('Payment verification failed. Please contact support.', 'error')
            }
          } catch (err) {
            showToast('Payment verification error. Please contact support.', 'error')
          }
          setLoading(null)
        },
        modal: {
          ondismiss: function () {
            setLoading(null)
          },
        },
      }

      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (error) {
      console.error('Payment error:', error)
      showToast('Failed to initiate payment. Please try again.', 'error')
      setLoading(null)
    }
  }

  return (
    <>
      {/* Razorpay Script */}
      <script src="https://checkout.razorpay.com/v1/checkout.js" async />

      <section id="pricing" className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1.5 rounded-full mb-4 tracking-wide uppercase">
              Pricing Plans
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Choose Your <span className="text-blue-600">Subscription</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Post questions based on your plan. Upgrade anytime to unlock more.
            </p>
          </div>

          {/* Payment Window Timer */}
          {timeInfo && (
            <div className={`max-w-xl mx-auto mb-10 rounded-xl p-4 flex items-center gap-3 ${
              timeInfo.isOpen
                ? 'bg-green-50 border border-green-200'
                : 'bg-amber-50 border border-amber-200'
            }`}>
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                timeInfo.isOpen ? 'bg-green-100' : 'bg-amber-100'
              }`}>
                <span className="text-lg">{timeInfo.isOpen ? '🟢' : '🔒'}</span>
              </div>
              <div>
                <p className={`text-sm font-semibold ${
                  timeInfo.isOpen ? 'text-green-800' : 'text-amber-800'
                }`}>
                  {timeInfo.isOpen ? 'Payment Window Open' : 'Payment Window Closed'}
                </p>
                <p className={`text-xs ${
                  timeInfo.isOpen ? 'text-green-600' : 'text-amber-600'
                }`}>
                  {timeInfo.message} • Current IST: {timeInfo.currentIST}
                </p>
              </div>
            </div>
          )}

          {/* Pricing Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {planOrder.map((planId) => {
              const plan = PLANS[planId]
              const isCurrentPlan = currentPlan === planId
              const isFree = planId === 'free'

              return (
                <div
                  key={planId}
                  className={`pricing-card relative rounded-2xl p-6 transition-all duration-300 ${
                    plan.popular
                      ? 'pricing-card-popular bg-white ring-2 ring-blue-500 shadow-xl shadow-blue-100 scale-[1.02]'
                      : 'bg-white border border-gray-200 hover:border-blue-200 hover:shadow-lg'
                  }`}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-blue-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                        Most Popular
                      </span>
                    </div>
                  )}

                  {/* Plan Icon */}
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center mb-4`}>
                    {planId === 'free' && (
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {planId === 'bronze' && (
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    )}
                    {planId === 'silver' && (
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                      </svg>
                    )}
                    {planId === 'gold' && (
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                    )}
                  </div>

                  {/* Plan Name */}
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{plan.name}</h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-1 mb-4">
                    <span className="text-3xl font-extrabold text-gray-900">{plan.priceDisplay}</span>
                    <span className="text-gray-400 text-sm">{plan.period}</span>
                  </div>

                  {/* Questions Badge */}
                  <div className="bg-blue-50 rounded-lg px-3 py-2 mb-5">
                    <p className="text-blue-700 text-sm font-semibold">
                      {plan.questionsPerDay === Infinity
                        ? '∞ Unlimited questions/day'
                        : `${plan.questionsPerDay} question${plan.questionsPerDay > 1 ? 's' : ''}/day`}
                    </p>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-sm text-gray-600">
                        <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  {isCurrentPlan ? (
                    <div className="w-full bg-gray-100 text-gray-500 font-semibold py-3 rounded-lg text-center text-sm">
                      Current Plan
                    </div>
                  ) : isFree ? (
                    <div className="w-full bg-gray-50 text-gray-400 font-semibold py-3 rounded-lg text-center text-sm">
                      Default Plan
                    </div>
                  ) : (
                    <button
                      onClick={() => handleSubscribe(planId)}
                      disabled={loading === planId}
                      className={`w-full font-bold py-3 rounded-lg text-sm transition-all duration-200 ${
                        plan.popular
                          ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300'
                          : 'bg-gray-900 hover:bg-gray-800 text-white'
                      } disabled:opacity-50`}
                    >
                      {loading === planId ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Processing...
                        </span>
                      ) : (
                        `Subscribe — ${plan.priceDisplay}/mo`
                      )}
                    </button>
                  )}
                </div>
              )
            })}
          </div>

          {/* Payment window note */}
          <p className="text-center text-gray-400 text-sm mt-8">
            ⏰ Payments are accepted only between <strong className="text-gray-600">10:00 AM — 11:00 AM IST</strong> daily
          </p>
        </div>
      </section>

      {/* Checkout Confirmation Modal */}
      {showCheckoutForm && (
        <div
          className="modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowCheckoutForm(null)
              setLoading(null)
            }
          }}
        >
          <div className="modal-content">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Confirm Purchase</h2>
                  <p className="text-gray-500 text-sm mt-1">
                    {PLANS[showCheckoutForm].name} Plan — {PLANS[showCheckoutForm].priceDisplay}/month
                  </p>
                </div>
                <button
                  onClick={() => {
                    setShowCheckoutForm(null)
                    setLoading(null)
                  }}
                  className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 hover:bg-gray-200 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Plan Summary */}
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${PLANS[showCheckoutForm].gradient} flex items-center justify-center`}>
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{PLANS[showCheckoutForm].name} Plan</p>
                      <p className="text-xs text-gray-500">
                        {PLANS[showCheckoutForm].questionsPerDay === Infinity
                          ? 'Unlimited questions/day'
                          : `${PLANS[showCheckoutForm].questionsPerDay} questions/day`}
                      </p>
                    </div>
                  </div>
                  <p className="text-xl font-extrabold text-gray-900">{PLANS[showCheckoutForm].priceDisplay}<span className="text-sm text-gray-400 font-normal">/mo</span></p>
                </div>
              </div>

              {/* User Info */}
              <div className="bg-gray-50 rounded-xl p-4 mb-6 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Name</span>
                  <span className="text-gray-900 font-medium">{session?.user?.name}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Email</span>
                  <span className="text-gray-900 font-medium">{session?.user?.email}</span>
                </div>
                <p className="text-xs text-gray-400 pt-1">Invoice will be sent to your email</p>
              </div>

              <button
                onClick={() => initiatePayment(showCheckoutForm)}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3.5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Pay {PLANS[showCheckoutForm].priceDisplay} — Secure Checkout
                  </>
                )}
              </button>

              <p className="text-xs text-gray-400 text-center mt-3 flex items-center justify-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Secured by Razorpay • 256-bit SSL encryption
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`toast-notification ${
          toast.type === 'success'
            ? 'toast-success'
            : toast.type === 'warning'
            ? 'toast-warning'
            : 'toast-error'
        }`}>
          <div className="flex items-center gap-3">
            <span className="text-lg">
              {toast.type === 'success' ? '✅' : toast.type === 'warning' ? '⚠️' : '❌'}
            </span>
            <p className="text-sm font-medium">{toast.message}</p>
          </div>
          <button onClick={() => setToast(null)} className="text-current opacity-60 hover:opacity-100 ml-4">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </>
  )
}
