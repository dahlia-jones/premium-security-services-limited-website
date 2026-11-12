
const express = require("express");
const router = express.Router();

const contactValidator = require(
    "../validators/contactValidator"
);

const { submitContact } = require(
    "../controllers/contactController"
);

const {
    issueCsrfToken,
    verifyCsrfToken
} = require("../middleware/csrfProtection");

const {
    contactRateLimiter
} = require("../middleware/formRateLimiter");

// ==========================================
// DISPLAY CONTACT PAGE
// ==========================================

router.get("/", issueCsrfToken, (req, res) => {
    res.render("pages/contact", {
        formData: {},
        errors: [],
        messages: []
    });
});

// ==========================================
// PROCESS CONTACT FORM
// ==========================================

router.post(
    "/",
    contactRateLimiter,
    verifyCsrfToken,
    contactValidator,
    submitContact
);

module.exports = router;
