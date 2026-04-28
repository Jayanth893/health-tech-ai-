const nodemailer = require('nodemailer');

// Create transporter
const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    },
    tls: {
      rejectUnauthorized: false
    }
  });
};

// Send email wrapper
const sendEmail = async (options) => {
  try {
    const transporter = createTransporter();
    
    const message = {
      from: `${process.env.FROM_NAME || 'HealthMate AI'} <${process.env.FROM_EMAIL || 'noreply@healthmate.ai'}>`,
      to: options.to,
      subject: options.subject,
      html: options.html,
      text: options.text
    };

    const info = await transporter.sendMail(message);
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Email send error:', error);
    throw new Error('Failed to send email');
  }
};

// Send OTP Email
exports.sendOTPEmail = async (email, otp, name) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Inter', sans-serif; background: #f8fafc; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .header { background: linear-gradient(135deg, #0ea5e9 0%, #10b981 100%); padding: 40px 30px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 24px; font-weight: 700; }
        .content { padding: 40px 30px; }
        .otp-box { background: #f1f5f9; border-radius: 12px; padding: 30px; text-align: center; margin: 30px 0; }
        .otp-code { font-size: 42px; font-weight: 700; color: #0f172a; letter-spacing: 8px; font-family: 'Courier New', monospace; }
        .message { color: #475569; font-size: 16px; line-height: 1.6; }
        .warning { color: #ef4444; font-size: 14px; margin-top: 20px; }
        .footer { background: #f8fafc; padding: 20px 30px; text-align: center; color: #94a3b8; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔐 HealthMate AI Security</h1>
        </div>
        <div class="content">
          <p class="message">Hi ${name || 'there'},</p>
          <p class="message">Your verification code for HealthMate AI is:</p>
          <div class="otp-box">
            <div class="otp-code">${otp}</div>
          </div>
          <p class="message">This code will expire in <strong>10 minutes</strong>.</p>
          <p class="warning">If you didn't request this code, please ignore this email or contact support if you're concerned.</p>
        </div>
        <div class="footer">
          <p>HealthMate AI - Your Personal Health Assistant</p>
          <p style="font-size: 12px; margin-top: 10px;">This is an automated message. Please do not reply.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `Your HealthMate AI verification code is: ${otp}. This code will expire in 10 minutes.`;

  return await sendEmail({
    to: email,
    subject: 'Your HealthMate AI Verification Code',
    html,
    text
  });
};

// Send Password Reset Email
exports.sendPasswordResetEmail = async (email, resetUrl, name) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Inter', sans-serif; background: #f8fafc; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .header { background: linear-gradient(135deg, #0ea5e9 0%, #10b981 100%); padding: 40px 30px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 24px; font-weight: 700; }
        .content { padding: 40px 30px; }
        .button { display: inline-block; background: linear-gradient(135deg, #0ea5e9 0%, #10b981 100%); color: white; padding: 16px 40px; border-radius: 12px; text-decoration: none; font-weight: 600; font-size: 16px; margin: 30px 0; }
        .message { color: #475569; font-size: 16px; line-height: 1.6; }
        .warning { color: #ef4444; font-size: 14px; margin-top: 20px; }
        .footer { background: #f8fafc; padding: 20px 30px; text-align: center; color: #94a3b8; font-size: 14px; }
        .url-box { background: #f1f5f9; border-radius: 8px; padding: 15px; word-break: break-all; font-family: monospace; font-size: 14px; color: #64748b; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔐 Password Reset Request</h1>
        </div>
        <div class="content">
          <p class="message">Hi ${name || 'there'},</p>
          <p class="message">We received a request to reset your password for your HealthMate AI account.</p>
          <p class="message">Click the button below to reset your password:</p>
          <div style="text-align: center;">
            <a href="${resetUrl}" class="button">Reset Password</a>
          </div>
          <p class="message">Or copy and paste this link into your browser:</p>
          <div class="url-box">${resetUrl}</div>
          <p class="message">This link will expire in <strong>30 minutes</strong>.</p>
          <p class="warning">If you didn't request a password reset, please ignore this email or contact support immediately.</p>
        </div>
        <div class="footer">
          <p>HealthMate AI - Your Personal Health Assistant</p>
          <p style="font-size: 12px; margin-top: 10px;">This is an automated message. Please do not reply.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  const text = `Password Reset Request\n\nHi ${name || 'there'},\n\nWe received a request to reset your password. Click the link to reset: ${resetUrl}\n\nThis link expires in 30 minutes.`;

  return await sendEmail({
    to: email,
    subject: 'Reset Your HealthMate AI Password',
    html,
    text
  });
};

// Send Welcome Email
exports.sendWelcomeEmail = async (email, name) => {
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: 'Inter', sans-serif; background: #f8fafc; margin: 0; padding: 0; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
        .header { background: linear-gradient(135deg, #0ea5e9 0%, #10b981 100%); padding: 40px 30px; text-align: center; }
        .header h1 { color: white; margin: 0; font-size: 24px; font-weight: 700; }
        .content { padding: 40px 30px; }
        .features { background: #f8fafc; border-radius: 12px; padding: 25px; margin: 25px 0; }
        .feature { display: flex; align-items: center; gap: 15px; margin: 15px 0; }
        .feature-icon { width: 40px; height: 40px; background: linear-gradient(135deg, #0ea5e9 0%, #10b981 100%); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 20px; }
        .message { color: #475569; font-size: 16px; line-height: 1.6; }
        .button { display: inline-block; background: linear-gradient(135deg, #0ea5e9 0%, #10b981 100%); color: white; padding: 16px 40px; border-radius: 12px; text-decoration: none; font-weight: 600; font-size: 16px; margin: 20px 0; }
        .footer { background: #f8fafc; padding: 20px 30px; text-align: center; color: #94a3b8; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Welcome to HealthMate AI!</h1>
        </div>
        <div class="content">
          <p class="message">Hi ${name},</p>
          <p class="message">Welcome to HealthMate AI! We're excited to have you on board. Your personal health assistant is ready to help you manage your health journey.</p>
          
          <div class="features">
            <div class="feature">
              <div class="feature-icon">🩺</div>
              <div>
                <strong style="color: #0f172a;">AI Symptom Checker</strong>
                <p style="margin: 5px 0 0 0; color: #64748b; font-size: 14px;">Get instant health insights</p>
              </div>
            </div>
            <div class="feature">
              <div class="feature-icon">🤖</div>
              <div>
                <strong style="color: #0f172a;">24/7 Health Assistant</strong>
                <p style="margin: 5px 0 0 0; color: #64748b; font-size: 14px;">Always here to help</p>
              </div>
            </div>
            <div class="feature">
              <div class="feature-icon">💊</div>
              <div>
                <strong style="color: #0f172a;">Medicine Reminders</strong>
                <p style="margin: 5px 0 0 0; color: #64748b; font-size: 14px;">Never miss a dose</p>
              </div>
            </div>
          </div>
          
          <div style="text-align: center;">
            <a href="${process.env.FRONTEND_URL}/home" class="button">Get Started</a>
          </div>
          
          <p class="message" style="margin-top: 30px;">If you have any questions, feel free to reach out to our support team.</p>
        </div>
        <div class="footer">
          <p>HealthMate AI - Your Personal Health Assistant</p>
          <p style="font-size: 12px; margin-top: 10px;">© 2024 HealthMate AI. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;

  return await sendEmail({
    to: email,
    subject: 'Welcome to HealthMate AI!',
    html,
    text: `Welcome to HealthMate AI, ${name}! Your personal health assistant is ready to help you. Get started at ${process.env.FRONTEND_URL}/home`
  });
};

module.exports = exports;
