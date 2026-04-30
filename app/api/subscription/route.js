import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { PLANS } from '@/lib/plans'

// GET — fetch current user's subscription and payment history
export async function GET(req) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return Response.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    // Get active subscription
    const subscription = await prisma.subscription.findFirst({
      where: {
        userId: session.user.id,
        active: true,
        endDate: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
      include: { payment: true },
    })

    // Get payment history
    const payments = await prisma.payment.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
      take: 10,
      include: {
        subscription: {
          select: { planName: true, planId: true },
        },
      },
    })

    // Get today's question count
    const todayStart = new Date()
    todayStart.setHours(0, 0, 0, 0)

    const questionsToday = await prisma.question.count({
      where: {
        userId: session.user.id,
        createdAt: { gte: todayStart },
      },
    })

    const plan = subscription ? PLANS[subscription.planId] : PLANS.free

    return Response.json({
      success: true,
      currentPlan: {
        id: plan.id,
        name: plan.name,
        priceDisplay: plan.priceDisplay,
        period: plan.period,
        questionsPerDay: plan.questionsPerDay === Infinity ? 'Unlimited' : plan.questionsPerDay,
      },
      subscription: subscription
        ? {
            id: subscription.id,
            planId: subscription.planId,
            planName: subscription.planName,
            startDate: subscription.startDate,
            endDate: subscription.endDate,
            active: subscription.active,
          }
        : null,
      questionsToday,
      payments: payments.map((p) => ({
        id: p.id,
        amount: p.amount,
        currency: p.currency,
        status: p.status,
        razorpayPaymentId: p.razorpayPaymentId,
        planName: p.subscription?.planName,
        createdAt: p.createdAt,
      })),
    })
  } catch (error) {
    console.error('Subscription status error:', error)
    return Response.json(
      { success: false, error: 'Failed to fetch subscription' },
      { status: 500 }
    )
  }
}
