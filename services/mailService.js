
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

    // Careers attachments need separate handling
    // because GoDaddy has a 2 MB attachment limit.
    if (attachments.length > 0) {
        throw new Error(
            "RESUME_ATTACHMENT_DELIVERY_NOT_CONFIGURED"
        );
    }

    // ======================================
    // BUILD EMAIL MESSAGE
    // ======================================

    const recipients = Array.isArray(to) ? to : [to];

    const payload = {
        to: recipients,
        subject,
        ...(text ? { text } : {}),
        ...(html ? { html } : {}),
        ...(replyTo ? { replyTo } : {})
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
