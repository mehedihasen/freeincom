// ===============================================
// FREEINCOM EMAIL SERVICE
// ===============================================

const nodemailer = require("nodemailer");

// ===============================================
// Transport
// ===============================================

const transporter = nodemailer.createTransport({

  host: process.env.EMAIL_HOST,

  port: process.env.EMAIL_PORT,

  secure: false,

  auth: {

    user: process.env.EMAIL_USER,

    pass: process.env.EMAIL_PASS,

  },

});

// ===============================================
// Send Email
// ===============================================

const sendEmail = async (

  to,

  subject,

  html

) => {

  await transporter.sendMail({

    from: process.env.EMAIL_FROM,

    to,

    subject,

    html,

  });

};

module.exports = {

  sendEmail,

};