import nodemailer from 'nodemailer'

/**
 * Send an invoice email after successful payment
 * @param {Object} params
 * @param {string} params.to - Recipient email
 * @param {string} params.name - Customer name
 * @param {string} params.planName - Subscription plan name
 * @param {string} params.amount - Amount in display format (e.g. "₹300")
 * @param {string} params.paymentId - Razorpay payment ID
 * @param {string} params.orderId - Razorpay order ID
 */
export async function sendInvoiceEmail({ to, name, planName, amount, paymentId, orderId }) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASSWORD,
    },
  })

  const today = new Date()
  const renewalDate = new Date(today)
  renewalDate.setMonth(renewalDate.getMonth() + 1)

  const formatDate = (d) =>
    d.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })

  const invoiceNumber = `ACC-${Date.now().toString(36).toUpperCase()}`

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="margin:0;padding:0;background-color:#f0f4f8;font-family:'Segoe UI',Arial,sans-serif;">
      <div style="max-width:600px;margin:0 auto;padding:40px 20px;">
        
        <!-- Header -->
        <div style="background:linear-gradient(135deg,#1565d8 0%,#1e88e5 50%,#42a5f5 100%);border-radius:16px 16px 0 0;padding:40px 32px;text-align:center;">
          <h1 style="color:#ffffff;font-size:28px;font-weight:700;margin:0 0 8px;letter-spacing:-0.5px;">
            accredian
          </h1>
          <p style="color:#bbdefb;font-size:12px;margin:0;letter-spacing:2px;text-transform:uppercase;">
            credentials that matter
          </p>
        </div>
        
        <!-- Body -->
        <div style="background:#ffffff;padding:40px 32px;border-radius:0 0 16px 16px;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
          
          <!-- Success Icon -->
          <div style="text-align:center;margin-bottom:24px;">
            <div style="width:64px;height:64px;background:#e8f5e9;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;">
              <span style="font-size:32px;">✅</span>
            </div>
          </div>
          
          <h2 style="color:#1a1a2e;font-size:22px;font-weight:700;text-align:center;margin:0 0 8px;">
            Payment Successful!
          </h2>
          <p style="color:#7a7a96;font-size:14px;text-align:center;margin:0 0 32px;">
            Thank you for your subscription, ${name}!
          </p>
          
          <!-- Invoice Details -->
          <div style="background:#f8faff;border:1px solid #e8f0fe;border-radius:12px;padding:24px;margin-bottom:24px;">
            <h3 style="color:#1565d8;font-size:14px;font-weight:600;margin:0 0 16px;text-transform:uppercase;letter-spacing:1px;">
              Invoice Details
            </h3>
            
            <table style="width:100%;border-collapse:collapse;">
              <tr>
                <td style="padding:8px 0;color:#7a7a96;font-size:14px;">Invoice No.</td>
                <td style="padding:8px 0;color:#1a1a2e;font-size:14px;font-weight:600;text-align:right;">${invoiceNumber}</td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#7a7a96;font-size:14px;">Date</td>
                <td style="padding:8px 0;color:#1a1a2e;font-size:14px;font-weight:600;text-align:right;">${formatDate(today)}</td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#7a7a96;font-size:14px;">Payment ID</td>
                <td style="padding:8px 0;color:#1a1a2e;font-size:14px;font-weight:600;text-align:right;">${paymentId}</td>
              </tr>
              <tr>
                <td style="padding:8px 0;color:#7a7a96;font-size:14px;">Order ID</td>
                <td style="padding:8px 0;color:#1a1a2e;font-size:14px;font-weight:600;text-align:right;">${orderId}</td>
              </tr>
            </table>
          </div>
          
          <!-- Plan Details -->
          <div style="background:linear-gradient(135deg,#1565d8,#1e88e5);border-radius:12px;padding:24px;margin-bottom:24px;color:#ffffff;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <div>
                <p style="margin:0 0 4px;font-size:12px;opacity:0.8;text-transform:uppercase;letter-spacing:1px;">Subscription Plan</p>
                <h3 style="margin:0;font-size:24px;font-weight:700;">${planName} Plan</h3>
              </div>
              <div style="text-align:right;">
                <p style="margin:0;font-size:28px;font-weight:800;">${amount}</p>
                <p style="margin:0;font-size:12px;opacity:0.8;">/month</p>
              </div>
            </div>
          </div>
          
          <!-- Renewal Info -->
          <div style="background:#fff8e1;border:1px solid #ffecb3;border-radius:12px;padding:16px 24px;margin-bottom:24px;">
            <p style="margin:0;color:#f57f17;font-size:14px;">
              <strong>📅 Next Renewal:</strong> ${formatDate(renewalDate)}
            </p>
          </div>
          
          <!-- Support -->
          <p style="color:#7a7a96;font-size:13px;text-align:center;margin:24px 0 0;line-height:1.6;">
            If you have any questions, contact us at<br>
            <a href="mailto:enterprise@accredian.com" style="color:#1565d8;text-decoration:none;font-weight:600;">
              enterprise@accredian.com
            </a>
          </p>
        </div>
        
        <!-- Footer -->
        <div style="text-align:center;padding:24px 0;">
          <p style="color:#7a7a96;font-size:12px;margin:0;">
            © 2026 Accredian — A Brand of FullStack Education Pvt Ltd.
          </p>
        </div>
      </div>
    </body>
    </html>
  `

  const mailOptions = {
    from: `"Accredian" <${process.env.SMTP_EMAIL}>`,
    to,
    subject: `🎉 Subscription Confirmed — ${planName} Plan | Accredian`,
    html,
  }

  try {
    const info = await transporter.sendMail(mailOptions)
    console.log('Invoice email sent:', info.messageId)
    return { success: true, messageId: info.messageId }
  } catch (error) {
    console.error('Failed to send invoice email:', error)
    return { success: false, error: error.message }
  }
}
