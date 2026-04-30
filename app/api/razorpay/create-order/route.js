import Razorpay from 'razorpay'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { PLANS } from '@/lib/plans'
import { checkPaymentWindow } from '@/lib/timeRestriction'

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
})

export async function POST(req) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return Response.json(
        { success: false, error: 'Please login to subscribe' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const { planId } = body

    // Validate plan
    const plan = PLANS[planId]
    if (!plan || plan.price === 0) {
      return Response.json(
        { success: false, error: 'Invalid plan selected' },
        { status: 400 }
      )
    }

    // Check payment time window (10:00 AM - 11:00 AM IST)
    const timeCheck = checkPaymentWindow()
    if (!timeCheck.isOpen) {
      return Response.json(
        {
          success: false,
          error: 'Payment window closed',
          message: timeCheck.message,
          currentIST: timeCheck.currentIST,
        },
        { status: 403 }
      )
    }

    // Create Razorpay order
    const order = await razorpay.orders.create({
      amount: plan.price, // amount in paise
      currency: 'INR',
      receipt: `order_${Date.now()}`,
      notes: {
        planId: plan.id,
        planName: plan.name,
        userId: session.user.id,
        customerEmail: session.user.email,
        customerName: session.user.name,
      },
    })

    return Response.json({
      success: true,
      order: {
        id: order.id,
        amount: order.amount,
        currency: order.currency,
      },
      plan: {
        id: plan.id,
        name: plan.name,
        priceDisplay: plan.priceDisplay,
      },
    })
  } catch (error) {
    console.error('Create order error:', error)
    return Response.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
