export async function POST(req) {
  try {
    const body = await req.json()
    const { name, email, phone, companyName, domain, candidates, deliveryMode, location } = body

    // Validate required fields
    if (!name || !email || !phone || !companyName || !domain || !candidates || !deliveryMode) {
      return Response.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Log lead (in production: save to DB, send email, CRM, etc.)
    console.log('New enterprise lead:', {
      name,
      email,
      phone,
      companyName,
      domain,
      candidates,
      deliveryMode,
      location,
      timestamp: new Date().toISOString(),
    })

    // TODO: Integrate with your preferred service:
    // - Database: Prisma / Supabase / MongoDB
    // - Email: Resend / Nodemailer / SendGrid
    // - CRM: HubSpot / Salesforce API

    return Response.json(
      {
        success: true,
        message: 'Thank you! We will reach out within 24 hours.',
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('Lead API error:', error)
    return Response.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}
