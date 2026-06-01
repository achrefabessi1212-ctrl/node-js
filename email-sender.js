let nodemailer = require("nodemailer");

let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "achrefabessi1212@gmail.com",
    pass: "xbeq lsby bsmd goqu", // ⚠️ See security note below
  },
});

let mailOptions = {
  from: "achrefabessi1212@gmail.com",
  to: "ddounkire@gmail.com",
  to: "ysoudeni@gmail.com",
  subject: "Sending Email using Node.js",
  text: "Check out this image!", // Plain text fallback
  html: `
    <p>Hello,</p>
    <p>Here is the image you requested:</p>
    <img src="https://thfvnext.bing.com/th/id/OIP.UXqbw3KyDOHNGxXG8Kv__AHaEK?w=261&h=180&c=7&r=0&o=7&cb=thfvnextfalcon&dpr=1.5&pid=1.7&rm=3" alt="Image" style="max-width: 100%; height: auto;">
    <p>Best regards</p>
  `,
};

transporter.sendMail(mailOptions, function (error, info) {
  if (error) {
    console.log("Error sending email:", error);
  } else {
    console.log("Email sent: " + info.response);
  }
});
