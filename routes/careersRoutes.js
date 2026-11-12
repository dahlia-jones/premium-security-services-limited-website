
const express = require("express");
const { rateLimit } = require("express-rate-limit");

const router = express.Router();

// ==========================================
// IMPORT CAREERS BACKEND COMPONENTS
// ==========================================

const {
    issueCsrfToken,
    verifyCsrfToken
} = require("../middleware/csrfProtection");

const {
    uploadResume
} = require("../middleware/resumeUpload");

const careersValidator = require(
    "../validators/careersValidator"
);

const {
    submitCareersApplication
} = require("../controllers/careersController");

// ==========================================
// CAREERS SUBMISSION RATE LIMITER
// ==========================================

const careersRateLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message:
        "Too many application attempts. Please try again later."
});

// ==========================================
// DISPLAY CAREERS PAGE
// GET /careers
// ==========================================

router.get("/", issueCsrfToken, (req, res) => {

    res.render("pages/careers", {
        formData: {},
        errors: [],
        messages: []
    });

});

// ==========================================
// PROCESS CAREERS APPLICATION
// POST /careers
// ==========================================

router.post(
    "/",
    careersRateLimiter,
    issueCsrfToken,
    uploadResume,
    verifyCsrfToken,
    careersValidator,
    submitCareersApplication
);

module.exports = router;
