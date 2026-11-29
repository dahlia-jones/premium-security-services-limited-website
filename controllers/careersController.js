
const path = require("node:path");

const { validationResult } = require("express-validator");

const { sendEmail } = require("../services/mailService");

const {
    validateResume
} = require("../services/resumeValidationService");

const {
    scanResume
} = require("../services/malwareScanService");

const {
    buildCareersEmail
} = require("../services/careersEmailTemplate");

// ==========================================
// DISPLAY FORM WITH FEEDBACK
// ==========================================

function renderCareers(res, status, formData, errors, messages = []) {

    return res.status(status).render("pages/careers", {
        formData,
        errors,
        messages,
        csrfToken: res.locals.csrfToken || ""
    });

}

// ==========================================
// SANITISE ATTACHMENT FILENAME
// ==========================================

function safeResumeFilename(originalname) {

    const extension = path.extname(originalname).toLowerCase();

    // The validated file has already been restricted
    // to PDF or DOCX.
    return `applicant-resume${extension}`;

}

// ==========================================
// PROCESS CAREERS APPLICATION
// ==========================================

async function submitCareersApplication(req, res) {

    const {
        full_name,
        email,
        phone,
        position,
        cover_note,
        privacy_acknowledged,
        company_website
    } = req.body || {};

    // Preserve entered information if the form fails.
    // Never preserve or re-display the uploaded file.
    const formData = {
        full_name,
        email,
        phone,
        position,
        cover_note,
        privacy_acknowledged
    };

    // ======================================
    // 1. HONEYPOT CHECK
    // ======================================

    if (company_website) {
        return renderCareers(
            res,
            400,
            formData,
            ["Unable to process your application. Please try again."]
        );
    }

    // ======================================
    // 2. VALIDATE APPLICANT DETAILS
    // ======================================

    const validationErrors = validationResult(req);

    if (!validationErrors.isEmpty()) {

        const errors = validationErrors.array().map(
            error => error.msg
        );

        return renderCareers(
            res,
            400,
            formData,
            errors
        );
    }

    // ======================================
    // 3. CHECK RÉSUMÉ EXISTS
    // ======================================

    if (!req.file) {

        return renderCareers(
            res,
            400,
            formData,
            ["Please upload your résumé in PDF or DOCX format."]
        );
    }

    // ======================================
    // 4. VALIDATE RÉSUMÉ CONTENT
    // ======================================

    try {

        const resumeResult = await validateResume(req.file);

        if (!resumeResult.valid) {

            return renderCareers(
                res,
                400,
                formData,
                [resumeResult.error]
            );

        }

        // ==================================
        // 5. MALWARE SCANNING
        // ==================================

        const scanResult = await scanResume(req.file.buffer);

        if (!scanResult.clean) {

            if (scanResult.reason === "MALWARE_DETECTED" ||
                scanResult.reason === "SCAN_REJECTED") {

                return renderCareers(
                    res,
                    400,
                    formData,
                    [
                        "The uploaded document could not be accepted. Please provide a different résumé."
                    ]
                );

            }

            // Scanner is unavailable or failed.
            // Reject the submission rather than
            // forwarding an unscanned attachment.

            console.error(
                "Careers résumé scan unavailable:",
                scanResult.reason
            );

            return renderCareers(
                res,
                503,
                formData,
                [
                    "Résumé submissions are temporarily unavailable. Please try again later."
                ]
            );
        }

        // ==================================
        // 6. PREPARE EMAIL
        // ==================================

        const recipient = process.env.CAREERS_RECIPIENT;

        if (!recipient) {
            throw new Error("CAREERS_RECIPIENT is not configured.");
        }

        const subject = "PSSL Website - New Careers Application";

        const emailText = `
NEW CAREERS APPLICATION
Premium Security Services Limited

APPLICANT INFORMATION

Full Name:
${full_name}

Email Address:
${email}

Phone Number:
${phone}

Position of Interest:
${position}

Cover Note:
${cover_note || "Not provided"}

Privacy Notice Acknowledged:
${privacy_acknowledged === "yes" ? "Yes" : "No"}

RÉSUMÉ
Attached to this email.

Submitted through the PSSL website.
        `.trim();

        // ==================================
        // 7. SEND APPLICATION EMAIL
        // ==================================



        const resumeFilename = safeResumeFilename(
            req.file.originalname
        );

        const emailHtml = buildCareersEmail({
            full_name,
            email,
            phone,
            position,
            cover_note,
            privacy_acknowledged,
            resumeFilename
        });

        await sendEmail({
            to: recipient,
            subject,

            // Keep your existing plain-text version as a fallback.
            text: emailText,

            // Styled email version.
            html: emailHtml,

            // Staff can reply directly to the applicant.
            replyTo: email,

            attachments: [
                {
                    filename: resumeFilename,
                    content: req.file.buffer,
                    contentType:
                        resumeResult.fileType === ".pdf"
                            ? "application/pdf"
                            : "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                }
            ]
        });
        
        
        // ==================================
        // 8. DISPLAY SUCCESS MESSAGE
        // ==================================

        return renderCareers(
            res,
            200,
            {},
            [],
            [
                "Thank you for your interest in joining PSSL. Your application has been submitted successfully."
            ]
        );

    } catch (error) {

        console.error(
            "Careers application failed:",
            error.code || error.message
        );

        return renderCareers(
            res,
            503,
            formData,
            [
                "We were unable to process your application at this time. Please try again later."
            ]
        );

    }

}

module.exports = {
    submitCareersApplication
};
