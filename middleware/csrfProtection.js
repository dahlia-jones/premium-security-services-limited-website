
const crypto = require("crypto");

const COOKIE_NAME = "pssl_csrf_nonce";

function makeToken(nonce) {
    const secret = process.env.CSRF_SECRET;

    if (!secret || secret.length < 32) {
        throw new Error("CSRF_SECRET is not configured securely.");
    }

    return crypto
        .createHmac("sha256", secret)
        .update(nonce)
        .digest("hex");
}

// Called when displaying the Contact form.
function issueCsrfToken(req, res, next) {
    let nonce = req.cookies?.[COOKIE_NAME];

    if (
        typeof nonce !== "string" ||
        !/^[a-f0-9]{64}$/.test(nonce)
    ) {
        nonce = crypto.randomBytes(32).toString("hex");

        res.cookie(COOKIE_NAME, nonce, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 1000
        });
    }

    res.locals.csrfToken = makeToken(nonce);
    next();
}

// Called before accepting a Contact submission.
function verifyCsrfToken(req, res, next) {
    const nonce = req.cookies?.[COOKIE_NAME];
    const submittedToken = req.body?._csrf;

    if (
        typeof nonce !== "string" ||
        !/^[a-f0-9]{64}$/.test(nonce) ||
        typeof submittedToken !== "string" ||
        !/^[a-f0-9]{64}$/.test(submittedToken)
    ) {
        return res.status(403).send(
            "Your form session has expired or is invalid. Please return to the Contact page and try again."
        );
    }

    const expected = Buffer.from(makeToken(nonce), "hex");
    const received = Buffer.from(submittedToken, "hex");

    if (!crypto.timingSafeEqual(expected, received)) {
        return res.status(403).send(
            "Invalid form submission. Please refresh the Contact page."
        );
    }

    // Preserve token if validation fails and form is rendered again.
    res.locals.csrfToken = submittedToken;
    next();
}

module.exports = {
    issueCsrfToken,
    verifyCsrfToken
};
