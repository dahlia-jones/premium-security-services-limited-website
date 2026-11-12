
const { rateLimit } = require("express-rate-limit");

const contactRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,

    standardHeaders: "draft-8",
    legacyHeaders: false,

    message:
        "Too many enquiry submissions. Please try again in 15 minutes."
});

module.exports = {
    contactRateLimiter
};
