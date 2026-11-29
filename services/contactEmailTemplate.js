// services/contactEmailTemplate.js

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function buildContactEmail({
    full_name,
    email,
    phone,
    service,
    message
}) {
    const rows = [
        ["Full name", full_name],
        ["Email address", email],
        ["Phone number", phone || "Not provided"],
        ["Service required", service || "General Enquiry"]
    ];

    const contactRows = rows.map(([label, value]) => `
        <tr>
            <th
                scope="row"
                align="left"
                valign="top"
                style="
                    width: 40%;
                    padding: 12px 14px;
                    border: 1px solid #d4d4d4;
                    background-color: #f3f3f3;
                    font-weight: 600;
                    text-align: left;
                "
            >
                ${escapeHtml(label)}
            </th>

            <td
                valign="top"
                style="
                    padding: 12px 14px;
                    border: 1px solid #d4d4d4;
                    background-color: #ffffff;
                    overflow-wrap: anywhere;
                    word-break: break-word;
                "
            >
                ${escapeHtml(value)}
            </td>
        </tr>
    `).join("");

    const formattedMessage = escapeHtml(message)
        .replace(/\r\n|\r|\n/g, "<br>");

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>New Website Enquiry</title>
</head>

<body style="
    margin: 0;
    padding: 0;
    background-color: #ffffff;
    color: #222222;
    font-family: Arial, Helvetica, sans-serif;
">
    <table
        role="presentation"
        width="100%"
        cellspacing="0"
        cellpadding="0"
        border="0"
        style="background-color: #ffffff;"
    >
        <tr>
            <td align="center" style="padding: 24px 12px;">

                <table
                    role="presentation"
                    width="100%"
                    cellspacing="0"
                    cellpadding="0"
                    border="0"
                    style="
                        width: 100%;
                        max-width: 640px;
                        font-size: 15px;
                        line-height: 1.6;
                    "
                >
                    <!-- TITLE -->
                    <tr>
                        <td style="
                            padding: 0 0 24px;
                            border-bottom: 1px solid #d4d4d4;
                        ">
                            <h1 style="
                                margin: 0 0 6px;
                                font-size: 26px;
                                line-height: 1.3;
                                color: #222222;
                            ">
                                New Website Enquiry
                            </h1>

                            <p style="margin: 0; color: #707070;">
                                Submitted through the PSSL website
                            </p>
                        </td>
                    </tr>

                    <!-- CONTACT DETAILS -->
                    <tr>
                        <td style="padding: 24px 0 0;">
                            <h2 style="
                                margin: 0 0 14px;
                                font-size: 20px;
                                line-height: 1.3;
                            ">
                                Contact Details
                            </h2>

                            <table
                                width="100%"
                                cellspacing="0"
                                cellpadding="0"
                                border="0"
                                aria-label="Contact details"
                                style="
                                    width: 100%;
                                    border-collapse: collapse;
                                    table-layout: fixed;
                                    font-size: 15px;
                                    line-height: 1.5;
                                "
                            >
                                <tbody>
                                    ${contactRows}
                                </tbody>
                            </table>
                        </td>
                    </tr>

                    <!-- MESSAGE -->
                    <tr>
                        <td style="padding: 28px 0 0;">
                            <h2 style="
                                margin: 0 0 14px;
                                font-size: 20px;
                                line-height: 1.3;
                            ">
                                Message
                            </h2>

                            <table
                                role="presentation"
                                width="100%"
                                cellspacing="0"
                                cellpadding="0"
                                border="0"
                            >
                                <tr>
                                    <td style="
                                        padding: 16px;
                                        border: 1px solid #d4d4d4;
                                        background-color: #fafafa;
                                        overflow-wrap: anywhere;
                                        word-break: break-word;
                                    ">
                                        ${formattedMessage}
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- FOOTER -->
                    <tr>
                        <td style="padding: 28px 0 0;">
                            <p style="
                                margin: 0;
                                padding-top: 16px;
                                border-top: 1px solid #d4d4d4;
                                color: #707070;
                                font-size: 13px;
                            ">
                                Reply to this email to contact the sender.
                            </p>
                        </td>
                    </tr>
                </table>

            </td>
        </tr>
    </table>
</body>
</html>
    `.trim();
}

module.exports = {
    buildContactEmail
};