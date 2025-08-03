import nodemailer from 'nodemailer';

// Create transporter
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendVerificationEmail = async (email: string, userId: string): Promise<void> => {
  try {
    const verificationUrl = `${process.env.FRONTEND_URL}/verify/${userId}`;

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Verify Your SweetMummy Account',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Welcome to SweetMummy!</h2>
          <p>Thank you for registering with SweetMummy. Please verify your email address by clicking the button below:</p>
          <a href="${verificationUrl}" style="background-color: #007bff; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0;">Verify Email</a>
          <p>If the button doesn't work, copy and paste this link into your browser:</p>
          <p>${verificationUrl}</p>
          <p>This link will expire in 24 hours.</p>
          <p>Best regards,<br>The SweetMummy Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Verification email sent to ${email}`);
  } catch (error) {
    console.error('Error sending verification email:', error);
    throw error;
  }
};

export const sendPasswordResetEmail = async (email: string, resetToken: string): Promise<void> => {
  try {
    const resetUrl = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;

    const mailOptions = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Reset Your SweetMummy Password',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Password Reset Request</h2>
          <p>You requested to reset your password. Click the button below to create a new password:</p>
          <a href="${resetUrl}" style="background-color: #dc3545; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0;">Reset Password</a>
          <p>If the button doesn't work, copy and paste this link into your browser:</p>
          <p>${resetUrl}</p>
          <p>This link will expire in 1 hour.</p>
          <p>If you didn't request this password reset, please ignore this email.</p>
          <p>Best regards,<br>The SweetMummy Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Password reset email sent to ${email}`);
  } catch (error) {
    console.error('Error sending password reset email:', error);
    throw error;
  }
};

export const sendSubscriptionExpiryEmail = async (email: string, daysLeft: number): Promise<void> => {
  try {
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: email,
      subject: `Your SweetMummy Subscription Expires in ${daysLeft} Days`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Subscription Expiry Notice</h2>
          <p>Your SweetMummy subscription will expire in ${daysLeft} days.</p>
          <p>To continue enjoying our services, please renew your subscription:</p>
          <a href="${process.env.FRONTEND_URL}/subscription" style="background-color: #28a745; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0;">Renew Subscription</a>
          <p>If you don't renew, your profile will be hidden from the site.</p>
          <p>Best regards,<br>The SweetMummy Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Subscription expiry email sent to ${email}`);
  } catch (error) {
    console.error('Error sending subscription expiry email:', error);
    throw error;
  }
};

export const sendSubscriptionExpiredEmail = async (email: string): Promise<void> => {
  try {
    const mailOptions = {
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Your SweetMummy Subscription Has Expired',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">Subscription Expired</h2>
          <p>Your SweetMummy subscription has expired and your profile is now hidden from the site.</p>
          <p>To reactivate your profile, please renew your subscription:</p>
          <a href="${process.env.FRONTEND_URL}/subscription" style="background-color: #28a745; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block; margin: 20px 0;">Renew Subscription</a>
          <p>Best regards,<br>The SweetMummy Team</p>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`Subscription expired email sent to ${email}`);
  } catch (error) {
    console.error('Error sending subscription expired email:', error);
    throw error;
  }
}; 