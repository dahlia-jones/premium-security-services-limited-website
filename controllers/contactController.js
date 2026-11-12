
const { validationResult } = require("express-validator");

const { sendEmail } = require("../services/mailService");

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
    } = req.body;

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
            messages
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

    // ==========================================
    // FORMAT OUTGOING EMAIL
    // ==========================================

    const selectedService = serviceLabels[service];

    const subject =
        `PSSL Website Enquiry - ${selectedService}`;

    const emailText = `
NEW WEBSITE ENQUIRY
Premium Security Services Limited

----------------------------------------

Full Name:
${full_name}

Email Address:
${email}

Phone Number:
${phone || "Not provided"}

Service Required:
${selectedService}

----------------------------------------

MESSAGE

${message}

----------------------------------------

Submitted through the PSSL website.
    `.trim();

    // ==========================================
    // SEND EMAIL
    // ==========================================

    try {

        await sendEmail({
            to: process.env.CONTACT_RECIPIENT,
            subject,
            text: emailText,
            replyTo: email
        });

        // Show confirmation without retaining form data
        return res.status(200).render("pages/contact", {
            formData: {},
            errors: [],
            messages: [
                "Thank you for contacting PSSL. Your enquiry has been submitted successfully."
            ]
        });

    } catch (error) {

        // Do not expose SMTP details to visitors
        console.error(
            "Contact enquiry email failed:",
            error.code || "EMAIL_ERROR"
        );

        return renderContact(503, [
            "We were unable to submit your enquiry at this time. Please try again later."
        ]);

    }
}

module.exports = {
    submitContact
};
