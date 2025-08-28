import nodemailer from "nodemailer";

// in-memory otp store (email → otp)
const otpStore = {};

/**
 * Generate 6-digit OTP
 */
export const generateOtp = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

/** 
 * Send OTP via email with StudentsNeed branding
 */
export const sendOtpMail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.SMTP_EMAIL,
      pass: process.env.SMTP_PASS,
    },
  });

  const htmlContent = `
  <div style="font-family: Arial, sans-serif;">
    <div style="margin: auto; background: #ffffff; border-radius: 12px; padding: 5px; box-shadow: 0px 4px 12px rgba(0,0,0,0.1);">
      
      <!-- Logo / Branding -->
      <div style="text-align:center; margin-bottom: 20px;">
        <img src="https://i.ibb.co/ckPpFQg/studentsneed-logo.png" alt="StudentsNeed" style="height:50px;"/>
      </div>

      <h2 style="text-align: center; color: #2563eb; margin-bottom: 10px;">
        🔐 StudentsNeeds Verification
      </h2>
      <p style="text-align: center; color: #444; font-size: 15px; margin-bottom: 20px;">
        Thank you for signing up with <b>StudentsNeeds</b>!  
        Please use the OTP below to complete your verification:
      </p>

      <div style="text-align: center; margin: 25px 0;">
        <span style="font-size: 28px; font-weight: bold; color: #2563eb; letter-spacing: 4px; background: #f1f5ff; padding: 12px 24px; border-radius: 8px; display: inline-block; border: 1px solid #dbeafe;">
          ${otp}
        </span>
      </div>

      <p style="text-align: center; color: #666; font-size: 14px;">
        ⚠️ This OTP is valid for <b>5 minutes</b>.  
        Do not share it with anyone for security reasons.
      </p>

      <div style="margin-top: 30px; text-align: center; font-size: 13px; color: #999;">
        © ${new Date().getFullYear()} StudentsNeeds. All rights reserved.
      </div>
    </div>
  </div>`;

  await transporter.sendMail({
    from: `"StudentsNeeds" <${process.env.SMTP_EMAIL}>`,
    to: email,
    subject: "StudentsNeeds OTP Verification Code",
    html: htmlContent,
  });
};

/**
 * Save OTP in memory
 */
export const storeOtp = (email, otp) => {
  otpStore[email] = { otp, expires: Date.now() + 5 * 60 * 1000 }; // 5 min expiry
};

/**
 * Verify OTP
 */
export const verifyOtp = (email, otp) => {
  if (!otpStore[email]) return false;
  const { otp: savedOtp, expires } = otpStore[email];

  // expired
  if (Date.now() > expires) {
    delete otpStore[email];
    return false;
  }

  // correct
  if (savedOtp === otp) {
    delete otpStore[email];
    return true;
  }

  return false;
};
