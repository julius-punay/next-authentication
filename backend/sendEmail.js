const nodemailer = require("nodemailer");

async function sendEmail(data) {
  const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 587,
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
      user: "6d244bca1ba968",
      pass: "7412d4732c49ba",
    },
  });

  const info = await transporter.sendMail({
    ...data,
  });

  console.log("Message sent: %s", info.messageId);
}

module.exports = { sendEmail };
