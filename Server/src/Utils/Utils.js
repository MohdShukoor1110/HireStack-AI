export function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export function getOtpHtml(otp, username = "User") {
    return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Email Verification</title>
    </head>
    <body style="margin: 0; padding: 0; background-color: #f4f7fb; font-family: Arial, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="padding: 40px 16px;">
            <tr>
                <td align="center">
                    <table width="480" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border: 1px solid #dbdbdb;">
                        <!-- Header -->
                        <tr>
                            <td style="background-color: #2563eb; padding: 40px 24px; color: white; text-align: center;">
                                <h1 style="margin: 0; font-size: 28px; font-weight: bold;">Welcome 👋</h1>
                                <p style="margin-top: 12px; font-size: 15px; color: white;">Verify your email to complete registration</p>
                            </td>
                        </tr>

                        <!-- Main Content -->
                        <tr>
                            <td style="padding: 40px 32px; text-align: center;">
                                <h2 style="margin: 0; color: #111827; font-size: 24px;">Hello, ${username}</h2>

                                <p style="margin: 18px 0 30px; color: #6b7280; font-size: 15px; line-height: 1.7;">
                                    Thank you for registering your account. Use the verification code below to confirm your email address and activate your account.
                                </p>

                                <!-- OTP Box -->
                                <table cellpadding="0" cellspacing="0" style="margin: 30px auto; border: 2px solid #2563eb; background-color: #eef2ff;">
                                    <tr>
                                        <td style="padding: 20px 40px; font-size: 36px; font-weight: bold; color: #2563eb; letter-spacing: 8px;">
                                            ${otp}
                                        </td>
                                    </tr>
                                </table>

                                <p style="margin: 20px 0 0; color: #ef4444; font-size: 14px; font-weight: bold;">
                                    This OTP expires in 10 minutes.
                                </p>

                                <p style="margin-top: 24px; color: #9ca3af; font-size: 13px; line-height: 1.6;">
                                    Never share this OTP with anyone.<br />
                                    If you didn't create this account, you can safely ignore this email.
                                </p>
                            </td>
                        </tr>

                        <!-- Footer -->
                        <tr>
                            <td style="background-color: #f9fafb; padding: 22px; font-size: 12px; color: #9ca3af; text-align: center;">
                                © ${new Date().getFullYear()} - HireStack AI - All rights reserved.
                            </td>
                        </tr>
                    </table>
                </td>
            </tr>
        </table>
    </body>
    </html>
    `;
}