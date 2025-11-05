// utils/sendEmail.js
const nodemailer = require("nodemailer");

const sendEmail = async ({ to, subject, text, html }) => {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!user || !pass) {
    console.log("No EMAIL_USER/EMAIL_PASS configured. Printing reset details instead:");
    console.log("To:", to);
    console.log("Subject:", subject);
    console.log("Text:", text || html);
    return;
  }

  // configure transporter (Gmail example). For Gmail you may need an app password.
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user, pass }
  });

  const info = await transporter.sendMail({
    from: user,
    to,
    subject,
    text,
    html
  });

  return info;
};

module.exports = sendEmail;
