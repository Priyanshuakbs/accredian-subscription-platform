import crypto from 'crypto'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { PLANS } from '@/lib/plans'
import prisma from '@/lib/prisma'
import { sendInvoiceEmail } from '@/lib/sendInvoiceEmail'

export async function POST(req) {
  try {
    // Check authentication
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return Response.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const body = await req.json()
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      planId,
    } = body

    // Verify payment signature
    const generatedSignature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex')

    if (generatedSignature !== razorpay_signature) {
      return Response.json(
        { success: false, error: 'Payment verification failed — invalid signature' },
        { status: 400 }
      )
    }

    // Payment verified successfully
    const plan = PLANS[planId]
    if (!plan) {
      return Response.json(
        { success: false, error: 'Invalid plan' },
        { status: 400 }
      )
    }

    // Deactivate any existing active subscriptions
    await prisma.subscription.updateMany({
      where: {
        userId: session.user.id,
        active: true,
      },
      data: { active: false },
    })

    // Create subscription in database
    const endDate = new Date()
    endDate.setMonth(endDate.getMonth() + 1)

    const subscription = await prisma.subscription.create({
      data: {
        userId: session.user.id,
        planId: plan.id,
        planName: plan.name,
        endDate,
        active: true,
      },
    })

    // Create payment record
    await prisma.payment.create({
      data: {
        userId: session.user.id,
        subscriptionId: subscription.id,
        razorpayOrderId: razorpay_order_id,
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        amount: plan.price,
        status: 'success',
      },
    })

    // Send invoice email
    const emailResult = await sendInvoiceEmail({
      to: session.user.email,
      name: session.user.name || 'Valued Customer',
      planName: plan.name,
      amount: plan.priceDisplay,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
    })

    console.log('Payment verified & saved:', {
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
      plan: plan.name,
      userId: session.user.id,
      email: session.user.email,
      emailSent: emailResult.success,
    })

    return Response.json({
      success: true,
      message: 'Payment verified and subscription activated!',
      subscription: {
        id: subscription.id,
        plan: plan.name,
        planId: plan.id,
        questionsPerDay: plan.questionsPerDay === Infinity ? 'Unlimited' : plan.questionsPerDay,
        startDate: subscription.startDate,
        endDate: subscription.endDate,
        paymentId: razorpay_payment_id,
      },
      emailSent: emailResult.success,
    })
  } catch (error) {
    console.error('Verify payment error:', error)
    return Response.json(
      { success: false, error: 'Payment verification failed' },
      { status: 500 }
    )
  }
}
