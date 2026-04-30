// Subscription plan definitions — shared between client and server
export const PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    priceDisplay: '₹0',
    period: 'forever',
    questionsPerDay: 1,
    features: [
      '1 question per day',
      'Community support',
      'Basic analytics',
    ],
    color: 'gray',
    gradient: 'from-gray-500 to-gray-600',
    popular: false,
  },
  bronze: {
    id: 'bronze',
    name: 'Bronze',
    price: 10000, // in paise (₹100)
    priceDisplay: '₹100',
    period: '/month',
    questionsPerDay: 5,
    features: [
      '5 questions per day',
      'Priority support',
      'Advanced analytics',
      'Email notifications',
    ],
    color: 'amber',
    gradient: 'from-amber-600 to-amber-700',
    popular: false,
  },
  silver: {
    id: 'silver',
    name: 'Silver',
    price: 30000, // in paise (₹300)
    priceDisplay: '₹300',
    period: '/month',
    questionsPerDay: 10,
    features: [
      '10 questions per day',
      'Priority support',
      'Full analytics suite',
      'Email notifications',
      'API access',
    ],
    color: 'slate',
    gradient: 'from-slate-400 to-slate-500',
    popular: true,
  },
  gold: {
    id: 'gold',
    name: 'Gold',
    price: 100000, // in paise (₹1000)
    priceDisplay: '₹1,000',
    period: '/month',
    questionsPerDay: Infinity,
    features: [
      'Unlimited questions',
      'Dedicated support',
      'Full analytics suite',
      'Email notifications',
      'API access',
      'Custom integrations',
    ],
    color: 'yellow',
    gradient: 'from-yellow-500 to-yellow-600',
    popular: false,
  },
}

export const getPlanById = (id) => PLANS[id] || PLANS.free
