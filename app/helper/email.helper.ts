import { transporter } from "../config/emailConfig";
import crypto from "crypto";

export const sendEmailVerification = async (user: { email: string; name: string }, token: string) => {
  try {
    const verificationUrl = `http://localhost:5002/api/verify-email?token=${token}&email=${user.email}`;
    
    const mailOptions = {
      from: `"Task Planner" <${process.env.EMAIL_FROM}>`,
      to: user.email,
      subject: "Verify Your Email - Task Planner",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
          <h2>Verify Your Email Address</h2>
          <p>Hello <strong>${user.name}</strong>,</p>
          <p>Click the button below to verify your email address:</p>
          <a href="${verificationUrl}" style="background: #007bff; color: white; padding: 10px 20px; border-radius: 5px; text-decoration: none; display: inline-block; margin: 15px 0;">Verify Email</a>
          <p>Or copy this link: ${verificationUrl}</p>
          <p>If you didn't create an account, ignore this email.</p>
          <p><small>This link expires in 24 hours.</small></p>
        </div>
      `,
    };

    const result = await transporter.sendMail(mailOptions);
    return { success: true, messageId: result.messageId };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
};