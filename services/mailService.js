
/* ==========================================
   PSSL EMAIL DELIVERY SERVICE
   GoDaddy Node.js Hosting
   ========================================== */

// GoDaddy's internal email gateway
const EMAIL_GATEWAY_URL =
    "http://127.0.0.1:2525/api/email/send";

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

    // ======================================
    // VALIDATE REQUIRED INFORMATION
    // ======================================

    if (!to || !subject || (!text && !html)) {
        throw new Error("Missing required email information.");
    }

        
    // ==========================================
    // VALIDATE AND PREPARE ATTACHMENTS
    // ==========================================

    const MAX_ATTACHMENT_SIZE = 2 * 1024 * 1024;

    const preparedAttachments = attachments.map(file => {

        if (!Buffer.isBuffer(file.content)) {
            throw new Error("INVALID_ATTACHMENT_CONTENT");
        }

        if (
            file.content.length === 0 ||
            file.content.length > MAX_ATTACHMENT_SIZE
        ) {
            throw new Error("ATTACHMENT_TOO_LARGE");
        }

        const filename = file.filename;

        // Restrict names to simple, safe filenames.
        if (
            typeof filename !== "string" ||
            !/^applicant-resume\.(pdf|docx)$/.test(filename)
        ) {
            throw new Error("INVALID_ATTACHMENT_FILENAME");
        }

        const expectedMime =
            filename.endsWith(".pdf")
                ? "application/pdf"
                : "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

        if (file.contentType !== expectedMime) {
            throw new Error("INVALID_ATTACHMENT_TYPE");
        }

        return {
            filename,
            content: file.content.toString("base64"),
            contentType: expectedMime
        };
    });


    // ======================================
    // BUILD EMAIL MESSAGE
    // ======================================

    const recipients = Array.isArray(to) ? to : [to];

    
    const payload = {
        to: recipients,
        subject,

        ...(text ? { text } : {}),
        ...(html ? { html } : {}),
        ...(replyTo ? { replyTo } : {}),

        ...(preparedAttachments.length > 0
            ? { attachments: preparedAttachments }
            : {})
    };

    // ======================================
    // SEND THROUGH GODADDY
    // ======================================

    let response;

    try {
        response = await fetch(EMAIL_GATEWAY_URL, {
            method: "POST",
            headers: {
                "content-type": "application/json"
            },
            body: JSON.stringify(payload),
            signal: AbortSignal.timeout(30000)
        });
    } catch (error) {

        console.error("GoDaddy gateway connection error:", {
            code: error.cause?.code || null,
            name: error.name
        });

        throw new Error("EMAIL_GATEWAY_UNAVAILABLE");
    }

    // ======================================
    // CHECK RESPONSE
    // ======================================

    if (!response.ok) {
        console.error(
            "GoDaddy gateway HTTP error:",
            response.status
        );

        throw new Error("EMAIL_GATEWAY_REJECTED");
    }

    let result;

    try {
        result = await response.json();
    } catch {
        throw new Error("INVALID_GATEWAY_RESPONSE");
    }

    if (result.success !== true) {
        throw new Error("EMAIL_GATEWAY_REJECTED");
    }

    // Log the message ID for delivery troubleshooting.
    console.log("PSSL email accepted by GoDaddy:", {
        messageId: result.messageId || null
    });

    return result;
}

// ==========================================
// EXPORT EMAIL SERVICE
// ==========================================

module.exports = {
    sendEmail
};
