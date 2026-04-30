'use client'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { PLANS } from '@/lib/plans'
import Link from 'next/link'

export default function QuestionsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [currentPlan, setCurrentPlan] = useState(PLANS.free)
  const [subscription, setSubscription] = useState(null)
  const [questionsToday, setQuestionsToday] = useState(0)
  const [question, setQuestion] = useState('')
  const [questions, setQuestions] = useState([])
  const [toast, setToast] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  // Redirect if not logged in
  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])

  // Fetch data from API
  useEffect(() => {
    if (session?.user) {
      fetchQuestions()
    }
  }, [session])

  const fetchQuestions = async () => {
    try {
      const res = await fetch('/api/questions')
      const data = await res.json()

      if (data.success) {
        setQuestions(data.questions)
        setQuestionsToday(data.questionsToday)
        setCurrentPlan(PLANS[data.plan.id] || PLANS.free)
        setSubscription(data.subscription)
      }
    } catch (e) {
      console.error('Failed to fetch questions:', e)
    } finally {
      setLoading(false)
    }
  }

  const showToast = (message, type = 'error') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 4000)
  }

  const remainingQuestions = () => {
    if (currentPlan.questionsPerDay === Infinity) return '∞'
    return Math.max(0, currentPlan.questionsPerDay - questionsToday)
  }

  const canPostQuestion = () => {
    if (currentPlan.questionsPerDay === Infinity) return true
    return questionsToday < currentPlan.questionsPerDay
  }

  const handleSubmitQuestion = async (e) => {
    e.preventDefault()

    if (!question.trim()) {
      showToast('Please enter a question', 'error')
      return
    }

    if (!canPostQuestion()) {
      showToast(
        `Daily limit reached! You've used all ${currentPlan.questionsPerDay} question(s) for today. Upgrade your plan for more.`,
        'warning'
      )
      return
    }

    setSubmitting(true)

    try {
      const res = await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: question.trim() }),
      })

      const data = await res.json()

      if (data.success) {
        setQuestions([data.question, ...questions])
        setQuestionsToday(data.questionsToday)
        setQuestion('')
        showToast('Question posted successfully!', 'success')
      } else {
        showToast(data.error, 'error')
      }
    } catch (err) {
      showToast('Failed to post question. Please try again.', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-main)]">
        <div className="text-center">
          <svg className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-3" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <p className="text-gray-500 text-sm">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session) return null

  return (
    <div className="min-h-screen bg-[var(--bg-main)]">
      {/* Header */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex flex-col">
              <span className="text-blue-600 font-bold text-xl tracking-tight leading-none" style={{ fontFamily: 'serif' }}>
                accredian
              </span>
              <span className="text-gray-400 text-[9px] tracking-wider">credentials that matter</span>
            </Link>
            <span className="text-gray-300 text-lg">|</span>
            <span className="text-gray-700 font-semibold text-sm">Q&A Forum</span>
          </div>

          <div className="flex items-center gap-3">
            {/* User Info */}
            <div className="hidden sm:flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                {session.user.name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <span className="text-gray-700 text-sm font-medium">{session.user.name}</span>
            </div>
            {/* Plan Badge */}
            <div className={`px-3 py-1.5 rounded-full text-xs font-bold ${
              currentPlan.id === 'gold'
                ? 'bg-yellow-100 text-yellow-700'
                : currentPlan.id === 'silver'
                ? 'bg-gray-100 text-gray-700'
                : currentPlan.id === 'bronze'
                ? 'bg-amber-100 text-amber-700'
                : 'bg-gray-100 text-gray-500'
            }`}>
              {currentPlan.name}
            </div>
            <Link
              href="/#pricing"
              className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Upgrade
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left — Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Ask Question Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h1 className="text-xl font-bold text-gray-900 mb-1">Ask a Question</h1>
              <p className="text-gray-500 text-sm mb-5">
                Share your question with the community and get expert answers.
              </p>

              <form onSubmit={handleSubmitQuestion}>
                <textarea
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="What would you like to ask?"
                  rows={4}
                  className="form-input resize-none mb-4"
                  disabled={!canPostQuestion() || submitting}
                />

                {!canPostQuestion() && (
                  <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-4 flex items-start gap-3">
                    <span className="text-red-500 text-lg mt-0.5">🚫</span>
                    <div>
                      <p className="text-red-700 text-sm font-semibold">Daily Limit Reached</p>
                      <p className="text-red-500 text-xs mt-0.5">
                        You&apos;ve posted {questionsToday}/{currentPlan.questionsPerDay} questions today.{' '}
                        <Link href="/#pricing" className="text-blue-600 font-semibold hover:underline">
                          Upgrade your plan
                        </Link>{' '}
                        for more questions.
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <p className="text-xs text-gray-400">
                    {remainingQuestions()} question{remainingQuestions() !== 1 ? 's' : ''} remaining today
                  </p>
                  <button
                    type="submit"
                    disabled={!canPostQuestion() || submitting}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition-all duration-200 flex items-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Posting...
                      </>
                    ) : (
                      'Post Question'
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* Questions Feed */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-gray-900">Your Questions Today</h2>

              {questions.length === 0 ? (
                <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-gray-500 text-sm">No questions posted yet today.</p>
                  <p className="text-gray-400 text-xs mt-1">Ask your first question above!</p>
                </div>
              ) : (
                questions.map((q) => (
                  <div key={q.id} className="bg-white rounded-xl p-5 border border-gray-100 hover:shadow-md transition-shadow">
                    <p className="text-gray-900 text-sm leading-relaxed">{q.text}</p>
                    <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-50">
                      <span className="text-xs text-gray-400">
                        {new Date(q.createdAt).toLocaleTimeString('en-IN', {
                          hour: '2-digit',
                          minute: '2-digit',
                          hour12: true,
                        })}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-blue-50 text-blue-600">
                        {currentPlan.name}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Right Sidebar — Subscription Info */}
          <div className="space-y-6">
            {/* Current Plan Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-4">Your Subscription</h3>

              <div className={`rounded-xl p-4 bg-gradient-to-br ${currentPlan.gradient} text-white mb-4`}>
                <p className="text-xs opacity-80 mb-1">Active Plan</p>
                <p className="text-2xl font-extrabold">{currentPlan.name}</p>
                <p className="text-sm opacity-80 mt-1">{currentPlan.priceDisplay}{currentPlan.period}</p>
              </div>

              {/* Usage */}
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-gray-500">Questions Today</span>
                    <span className="font-bold text-gray-900">
                      {questionsToday} / {currentPlan.questionsPerDay === Infinity ? '∞' : currentPlan.questionsPerDay}
                    </span>
                  </div>
                  {currentPlan.questionsPerDay !== Infinity && (
                    <div className="w-full bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-blue-600 rounded-full h-2 transition-all duration-500"
                        style={{ width: `${Math.min(100, (questionsToday / currentPlan.questionsPerDay) * 100)}%` }}
                      />
                    </div>
                  )}
                  {currentPlan.questionsPerDay === Infinity && (
                    <div className="w-full bg-green-100 rounded-full h-2">
                      <div className="bg-green-500 rounded-full h-2 w-full" />
                    </div>
                  )}
                </div>

                {subscription && (
                  <div className="pt-3 border-t border-gray-100 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">Started</span>
                      <span className="text-gray-600">
                        {new Date(subscription.startDate).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">Expires</span>
                      <span className="text-gray-600">
                        {new Date(subscription.endDate).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <Link
                href="/#pricing"
                className="block w-full mt-5 bg-blue-600 hover:bg-blue-700 text-white text-center font-semibold py-2.5 rounded-lg text-sm transition-colors"
              >
                {currentPlan.id === 'gold' ? 'Manage Plan' : 'Upgrade Plan'}
              </Link>
            </div>

            {/* Plan Comparison */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <h3 className="text-sm font-bold text-gray-900 mb-4">All Plans</h3>
              <div className="space-y-3">
                {['free', 'bronze', 'silver', 'gold'].map((planId) => {
                  const plan = PLANS[planId]
                  const isActive = currentPlan.id === planId
                  return (
                    <div
                      key={planId}
                      className={`flex items-center justify-between p-3 rounded-lg text-sm ${
                        isActive ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isActive && (
                          <span className="w-2 h-2 bg-blue-600 rounded-full" />
                        )}
                        <span className={isActive ? 'font-bold text-blue-700' : 'text-gray-600'}>
                          {plan.name}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className={`text-xs ${isActive ? 'text-blue-600 font-semibold' : 'text-gray-400'}`}>
                          {plan.questionsPerDay === Infinity ? '∞' : plan.questionsPerDay} Q/day
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Toast */}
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
    </div>
  )
}
