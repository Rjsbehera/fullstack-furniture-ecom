const nodemailer = require("nodemailer");

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false, // use STARTTLS (upgrade connection to TLS after connecting)
    auth: {
        user: "rajeshbehera0120123@gmail.com",
        pass: process.env.APPPASSWORD,
    },
});

module.exports=transporter