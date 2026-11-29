
const nodemailer = require("nodemailer");

// ==========================================
// PSSL EMAIL DELIVERY SERVICE
// ==========================================

function createMailTransporter() {

    const requiredSettings = [
        "SMTP_HOST",
        "SMTP_PORT",
        "SMTP_USER",
        "SMTP_PASSWORD",
        "MAIL_FROM"
    ];

    const missingSettings = requiredSettings.filter(
        setting => !process.env[setting]
    );

    if (missingSettings.length > 0) {
        throw new Error(
            "Email service is not fully configured."
        );
    }

    const port = Number(process.env.SMTP_PORT);

    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error("Invalid SMTP port configuration.");
    }

    return nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: port,

        // Port 465 uses TLS immediately.
        // Port 587 normally uses STARTTLS.
        secure: port === 465,
        requireTLS: port !== 465,

        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASSWORD
        },

        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 20000
    });
}

// ==========================================
// SEND EMAIL
// ==========================================

async function sendEmail({
    to,
    subject,
    text,
    html,
    replyTo,
    attachments = []
}) {

    if (!to || !subject || !text) {
        throw new Error("Missing required email information.");
    }

    const transporter = createMailTransporter();

    return await transporter.sendMail({
        from: process.env.MAIL_FROM,
        to,
        subject,
        text,
        ...(html ? { html } : {}),
        ...(replyTo ? { replyTo } : {}),
        ...(attachments ? { attachments } : {})
    });
}

// ==========================================
// VERIFY SMTP CONNECTION
// ==========================================

async function verifyEmailConnection() {

    const transporter = createMailTransporter();

    return transporter.verify();
}

module.exports = {
    sendEmail,
    verifyEmailConnection
};
