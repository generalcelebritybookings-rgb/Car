import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, fullName } = await request.json()

    const gmailUser = process.env.GMAIL_USER
    const gmailPassword = process.env.GMAIL_APP_PASSWORD

    if (!gmailUser || !gmailPassword) {
      console.log("[v0] Gmail credentials not configured. Email skipped for:", email)
      return NextResponse.json({
        success: true,
        message: "Account created. Email will be sent once Gmail is configured.",
      })
    }

    const nodemailer = await import("nodemailer")

    // Create transporter using Gmail
    const transporter = nodemailer.default.createTransport({
      service: "gmail",
      auth: {
        user: gmailUser,
        pass: gmailPassword,
      },
    })

    // Professional welcome email template
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: linear-gradient(135deg, #1e3a8a 0%, #1e40af 100%); color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f9fafb; padding: 30px; border: 1px solid #e5e7eb; }
            .footer { background: #f3f4f6; padding: 20px; text-align: center; font-size: 12px; color: #6b7280; border-radius: 0 0 8px 8px; }
            .button { display: inline-block; background: #1e40af; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; margin: 20px 0; }
            .stats { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; margin: 20px 0; }
            .stat { background: white; padding: 15px; border-radius: 6px; text-align: center; border: 1px solid #e5e7eb; }
            .stat-number { font-size: 24px; font-weight: bold; color: #1e40af; }
            .stat-label { font-size: 12px; color: #6b7280; margin-top: 5px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>Welcome to Consumer Recovery Agency</h1>
              <p>Your Journey to Financial Recovery Starts Here</p>
            </div>
            <div class="content">
              <p>Hello ${fullName || "Valued Customer"},</p>
              <p>Thank you for creating your account with <strong>Consumer Recovery Agency</strong>. We're thrilled to have you join our community of over 2.8 million consumers who have successfully recovered their funds.</p>
              
              <h3>Your Account is Ready</h3>
              <p>Your account has been successfully created and is ready to use. You can now:</p>
              <ul>
                <li>Access your personalized recovery dashboard</li>
                <li>Track your recovery status in real-time</li>
                <li>Initiate withdrawals through multiple secure methods</li>
                <li>Receive live support from our expert team</li>
              </ul>

              <div class="stats">
                <div class="stat">
                  <div class="stat-number">$30B+</div>
                  <div class="stat-label">Total Recovered</div>
                </div>
                <div class="stat">
                  <div class="stat-number">350K+</div>
                  <div class="stat-label">Cases Handled</div>
                </div>
                <div class="stat">
                  <div class="stat-number">99.8%</div>
                  <div class="stat-label">Recovery Rate</div>
                </div>
              </div>

              <h3>Secure Access Your Dashboard</h3>
              <p>Click the button below to access your dashboard and start your recovery journey:</p>
              <center>
                <a href="${process.env.NEXT_PUBLIC_APP_URL || "https://consumerrecoveryagency.com"}/dashboard" class="button">Access Your Dashboard</a>
              </center>

              <h3>Security & Privacy</h3>
              <p>Your data is protected with:</p>
              <ul>
                <li>Military-grade SSL encryption</li>
                <li>GDPR & CCPA compliance</li>
                <li>PCI-DSS certified payment processing</li>
                <li>24/7 fraud detection monitoring</li>
              </ul>

              <h3>Next Steps</h3>
              <ol>
                <li>Log in to your dashboard using your email and password</li>
                <li>Complete your profile information</li>
                <li>Review your recovery case details</li>
                <li>Choose your preferred withdrawal method</li>
                <li>Our team will process your recovery</li>
              </ol>

              <p><strong>Questions?</strong> Contact us at <a href="mailto:consumer.recovery@outlook.com">consumer.recovery@outlook.com</a> or use the live chat in your dashboard.</p>

              <p>Best regards,<br><strong>Consumer Recovery Agency Team</strong></p>
            </div>
            <div class="footer">
              <p>&copy; 2026 Consumer Recovery Agency. All rights reserved.</p>
              <p>This email was sent to ${email} because you created an account with us.</p>
              <p><a href="#" style="color: #1e40af;">Privacy Policy</a> | <a href="#" style="color: #1e40af;">Terms of Service</a></p>
            </div>
          </div>
        </body>
      </html>
    `

    // Send email
    await transporter.sendMail({
      from: gmailUser,
      to: email,
      subject: "Welcome to Consumer Recovery Agency - Account Created Successfully",
      html: htmlContent,
      text: `Welcome to Consumer Recovery Agency\n\nHello ${fullName},\n\nThank you for creating your account. Your account is ready to use.\n\nAccess your dashboard: ${process.env.NEXT_PUBLIC_APP_URL || "https://consumerrecoveryagency.com"}/dashboard\n\nBest regards,\nConsumer Recovery Agency Team`,
    })

    console.log("[v0] Welcome email sent to:", email)
    return NextResponse.json({
      success: true,
      message: "Welcome email sent successfully",
    })
  } catch (error) {
    console.error("[v0] Email API error:", error)
    // Don't fail signup if email fails - account already created in Supabase
    return NextResponse.json({
      success: true,
      message: "Account created. Email notification pending.",
    })
  }
}
