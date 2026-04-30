import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import prisma from '@/lib/prisma'
import { PLANS } from '@/lib/plans'

// GET — fetch today's questions for the logged-in user
export async function GET(req) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return Response.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    // Get today's start
    const todayStart = new Date()
    todayStart.setHours(0, 0, 0, 0)

    const questions = await prisma.question.findMany({
      where: {
        userId: session.user.id,
        createdAt: { gte: todayStart },
      },
      orderBy: { createdAt: 'desc' },
    })

    // Get user's active subscription
    const subscription = await prisma.subscription.findFirst({
      where: {
        userId: session.user.id,
        active: true,
        endDate: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    })

    const plan = subscription ? PLANS[subscription.planId] : PLANS.free
    const questionsToday = questions.length
    const limit = plan.questionsPerDay
    const remaining = limit === Infinity ? 'unlimited' : Math.max(0, limit - questionsToday)

    return Response.json({
      success: true,
      questions,
      questionsToday,
      limit: limit === Infinity ? 'unlimited' : limit,
      remaining,
      plan: {
        id: plan.id,
        name: plan.name,
      },
      subscription: subscription
        ? {
            planId: subscription.planId,
            planName: subscription.planName,
            startDate: subscription.startDate,
            endDate: subscription.endDate,
          }
        : null,
    })
  } catch (error) {
    console.error('Get questions error:', error)
    return Response.json(
      { success: false, error: 'Failed to fetch questions' },
      { status: 500 }
    )
  }
}

// POST — create a new question (with limit check)
export async function POST(req) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return Response.json({ success: false, error: 'Unauthorized' }, { status: 401 })
    }

    const body = await req.json()
    const { text } = body

    if (!text || !text.trim()) {
      return Response.json(
        { success: false, error: 'Question text is required' },
        { status: 400 }
      )
    }

    // Get user's active subscription
    const subscription = await prisma.subscription.findFirst({
      where: {
        userId: session.user.id,
        active: true,
        endDate: { gt: new Date() },
      },
      orderBy: { createdAt: 'desc' },
    })

    const plan = subscription ? PLANS[subscription.planId] : PLANS.free

    // Check daily limit
    const todayStart = new Date()
    todayStart.setHours(0, 0, 0, 0)

    const questionsToday = await prisma.question.count({
      where: {
        userId: session.user.id,
        createdAt: { gte: todayStart },
      },
    })

    if (plan.questionsPerDay !== Infinity && questionsToday >= plan.questionsPerDay) {
      return Response.json(
        {
          success: false,
          error: `Daily limit reached! You've used all ${plan.questionsPerDay} question(s) for today on the ${plan.name} plan. Upgrade for more.`,
        },
        { status: 429 }
      )
    }

    // Create question
    const question = await prisma.question.create({
      data: {
        userId: session.user.id,
        text: text.trim(),
      },
    })

    return Response.json({
      success: true,
      question,
      questionsToday: questionsToday + 1,
      limit: plan.questionsPerDay === Infinity ? 'unlimited' : plan.questionsPerDay,
    })
  } catch (error) {
    console.error('Create question error:', error)
    return Response.json(
      { success: false, error: 'Failed to create question' },
      { status: 500 }
    )
  }
}
