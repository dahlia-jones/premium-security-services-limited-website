// services/careersEmailTemplate.js

function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function buildCareersEmail({
    full_name,
    email,
    phone,
    position,
    cover_note,
    privacy_acknowledged,
    resumeFilename
}) {
    const rows = [
        ["Full name", full_name],
        ["Email address", email],
        ["Phone number", phone],
        ["Position of interest", position],
        [
            "Privacy notice acknowledged",
            privacy_acknowledged === "yes" ? "Yes" : "No"
        ]
    ];

    const applicantRows = rows.map(([label, value]) => `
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

    const coverNote = escapeHtml(
        cover_note?.trim() || "No cover note provided."
    ).replace(/\r\n|\r|\n/g, "<br>");

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>New Careers Application</title>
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
                                New Careers Application
                            </h1>

                            <p style="margin: 0; color: #707070;">
                                Submitted through the PSSL website
                            </p>
                        </td>
                    </tr>

                    <!-- APPLICANT DETAILS -->
                    <tr>
                        <td style="padding: 24px 0 0;">
                            <h2 style="
                                margin: 0 0 14px;
                                font-size: 20px;
                                line-height: 1.3;
                            ">
                                Applicant Details
                            </h2>

                            <table
                                width="100%"
                                cellspacing="0"
                                cellpadding="0"
                                border="0"
                                aria-label="Applicant details"
                                style="
                                    width: 100%;
                                    border-collapse: collapse;
                                    table-layout: fixed;
                                    font-size: 15px;
                                    line-height: 1.5;
                                "
                            >
                                <tbody>
                                    ${applicantRows}
                                </tbody>
                            </table>
                        </td>
                    </tr>

                    <!-- COVER NOTE -->
                    <tr>
                        <td style="padding: 28px 0 0;">
                            <h2 style="
                                margin: 0 0 14px;
                                font-size: 20px;
                                line-height: 1.3;
                            ">
                                Cover Note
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
                                        ${coverNote}
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- RÉSUMÉ -->
                    <tr>
                        <td style="padding: 28px 0 0;">
                            <h2 style="
                                margin: 0 0 14px;
                                font-size: 20px;
                                line-height: 1.3;
                            ">
                                Résumé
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
                                    ">
                                        <p style="
                                            margin: 0 0 3px;
                                            font-weight: 600;
                                        ">
                                            ${escapeHtml(resumeFilename)}
                                        </p>

                                        <p style="margin: 0; color: #707070;">
                                            Attached to this email
                                        </p>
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
                                Reply to this email to contact the applicant.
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
    buildCareersEmail
};