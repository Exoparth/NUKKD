import nodemailer from 'nodemailer';

export const sendEmail = async (options) => {
  // Create a transporter
  const transporter = nodemailer.createTransport({
    service: 'Gmail', // Assuming Gmail, user can change if using SendGrid/Mailgun
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
  });

  // Define the email options
  const mailOptions = {
    from: `Nukkd App <${process.env.EMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    // html: options.html, // Optional: if we want HTML templates later
  };

  // Actually send the email
  await transporter.sendMail(mailOptions);
};
