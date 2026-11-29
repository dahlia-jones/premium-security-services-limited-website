const { validationResult } = require("express-validator");

const { sendEmail } = require("../services/mailService");

const {
    buildContactEmail
} = require("../services/contactEmailTemplate");

// ==========================================
// PSSL CONTACT US CONTROLLER
// ==========================================

// Service labels used in outgoing emails
const serviceLabels = {
    "armed-estate-constables": "Armed Estate Constables",
    "unarmed-security-officers": "Unarmed Security Officers",
    "land-surveillance": "Land Surveillance",
    "mobile-patrols": "Mobile Patrols",
    "risk-assessments": "Risk Assessments",
    "rapid-response": "Rapid Response",
    "general-enquiry": "General Enquiry",
    "quotation": "Quotation Request"
};

// ==========================================
// PROCESS CONTACT ENQUIRY
// ==========================================

async function submitContact(req, res) {

    // Only use the expected form fields
    const {
        full_name,
        email,
        phone,
        service,
        message,
        company_website
    } = req.body || {};

    // Preserve entered values if validation fails
    const formData = {
        full_name,
        email,
        phone,
        service,
        message
    };

    const renderContact = (status, errors = [], messages = []) => {
        return res.status(status).render("pages/contact", {
            formData,
            errors,
            messages,
            csrfToken: res.locals.csrfToken || ""
        });
    };

    // ==========================================
    // HONEYPOT SPAM CHECK
    // ==========================================

    if (company_website) {
        return renderContact(400, [
            "Unable to process your enquiry. Please try again."
        ]);
    }

    // ==========================================
    // SERVER-SIDE VALIDATION
    // ==========================================

    const validationErrors = validationResult(req);

    if (!validationErrors.isEmpty()) {

        const errors = validationErrors.array().map(
            error => error.msg
        );

        return renderContact(400, errors);
    }

    // Reject service values outside the supported options
    if (!Object.prototype.hasOwnProperty.call(serviceLabels, service)) {
        return renderContact(400, [
            "Please select a valid service."
        ]);
    }

    // ==========================================
    // FORMAT OUTGOING EMAIL
    // ==========================================

    const selectedService = serviceLabels[service];

    const subject =
        `PSSL Website Enquiry - ${selectedService}`;

    // Plain-text fallback
    const emailText = `
NEW WEBSITE ENQUIRY
Premium Security Services Limited

CONTACT DETAILS

Full Name:
${full_name}

Email Address:
${email}

Phone Number:
${phone || "Not provided"}

Service Required:
${selectedService}

MESSAGE

${message}

Submitted through the PSSL website.

Reply to this email to contact the sender.
    `.trim();

    // ==========================================
    // BUILD HTML AND SEND EMAIL
    // ==========================================

    try {

        const emailHtml = buildContactEmail({
            full_name,
            email,
            phone,
            service: selectedService,
            message
        });

        await sendEmail({
            to: process.env.CONTACT_RECIPIENT,
            subject,
            text: emailText,
            html: emailHtml,
            replyTo: email
        });

        // Show confirmation without retaining form data
        return res.status(200).render("pages/contact", {
            formData: {},
            errors: [],
            messages: [
                "Thank you for contacting PSSL. Your enquiry has been submitted successfully."
            ],
            csrfToken: res.locals.csrfToken || ""
        });

    } catch (error) {

        // ==========================================
        // EMAIL ERROR DIAGNOSTICS
        // ==========================================

        // Log useful troubleshooting information.
        // Never log SMTP passwords, API keys,
        // full email contents or authentication headers.

        console.error("Contact enquiry email failed:", {
            code: error.code || "UNKNOWN",
            originalCode: error.originalCode || null,
            command: error.command || null,
            responseCode: error.responseCode || null,
            message: error.message,
            causeCode: error.cause?.code || null
        });

        // ==========================================
        // USER-FRIENDLY ERROR RESPONSE
        // ==========================================

        return renderContact(503, [
            "We were unable to submit your enquiry at this time. Please try again later."
        ]);

    }
}

module.exports = {
    submitContact
};