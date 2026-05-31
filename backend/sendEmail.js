const nodemailer = require("nodemailer");

async function sendEmail() {

  const transporter = nodemailer.createTransport({
    host: "live.smtp.mailtrap.io",
    port: 2525,
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
      user: "api",
      pass: "a77cd6a0209bccc5dbc7ee2dea25968f",
    },
  });

  const info = await transporter.sendMail({
    from: "team@demomailtrap.co", // sender address
    to: "punayjulius04@gmail.com", // list of recipients
    subject: "Hello", // subject line
    text: "Hello world?", // plain text body
    html: "<b>Hello world? friend domain 23</b>", // HTML body
  });

  console.log("Message sent: %s", info.messageId);
}

async function main() {
  await sendEmail();
}

sendEmail().catch(console.error);
