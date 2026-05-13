const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // CAMBIAR AQUÍ: Si usas otro proveedor que no sea Gmail (como Outlook o SendGrid), cambia el "service"
  const transporter = nodemailer.createTransport({
    service: 'Gmail', 
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    // CAMBIAR AQUÍ: Cómo quieres que aparezca el remitente
    from: `"Notan de Una 💸" <${process.env.EMAIL_USER}>`,
    to: options.email,
    subject: options.subject,
    html: options.message,
  };

  await transporter.sendMail(mailOptions);
};

module.exports = sendEmail;