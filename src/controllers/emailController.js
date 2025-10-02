const nodemailer = require("nodemailer");

const sendEmail = async (data) => {
  try {
    console.log("sending nodemailer email");

    let transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      auth: {
        user: process.env.NODE_EMAIL,
        pass: process.env.NODE_PASSWORD, // app password
      },
    });

    let info = await transporter.sendMail({
      from: `"My App" <${process.env.NODE_EMAIL}>`,
      to: data.to,
      subject: data.subject,
      text: data.text,
      html: data.html,
    });

    console.log("Message sent: %s", info.messageId);
  } catch (error) {
    console.error("Error sending email:", error.message);
  }
};

module.exports = sendEmail;
