
const { body } = require("express-validator");

// ==========================================
// PSSL CAREERS APPLICATION VALIDATION
// ==========================================

const careersValidator = [

    // ======================================
    // FULL NAME
    // ======================================

    body("full_name")
        .isString()
        .withMessage("Please enter a valid full name.")
        .bail()
        .trim()
        .isLength({ min: 2, max: 150 })
        .withMessage(
            "Full name must be between 2 and 150 characters."
        ),

    // ======================================
    // EMAIL ADDRESS
    // ======================================

    body("email")
        .isString()
        .withMessage("Please enter a valid email address.")
        .bail()
        .trim()
        .isEmail()
        .withMessage("Please enter a valid email address.")
        .bail()
        .isLength({ max: 254 })
        .withMessage("Email address is too long."),

    // ======================================
    // PHONE NUMBER
    // ======================================

    body("phone")
        .isString()
        .withMessage("Please enter a valid phone number.")
        .bail()
        .trim()
        .matches(/^[+()\d\s-]{7,30}$/)
        .withMessage(
            "Please enter a valid phone number."
        ),

    // ======================================
    // POSITION OF INTEREST
    // ======================================

    body("position")
        .isString()
        .withMessage(
            "Please enter a valid position of interest."
        )
        .bail()
        .trim()
        .isLength({ min: 2, max: 150 })
        .withMessage(
            "Position of interest must be between 2 and 150 characters."
        ),

    // ======================================
    // COVER NOTE (OPTIONAL)
    // ======================================

    body("cover_note")
        .optional({ values: "falsy" })
        .isString()
        .withMessage("Please enter a valid cover note.")
        .bail()
        .trim()
        .isLength({ max: 5000 })
        .withMessage(
            "Cover note must not exceed 5,000 characters."
        ),

    // ======================================
    // PRIVACY ACKNOWLEDGEMENT
    // ======================================

    body("privacy_acknowledged")
        .equals("yes")
        .withMessage(
            "You must acknowledge the Privacy Notice before submitting."
        ),

    // ======================================
    // SPAM PROTECTION — HONEYPOT
    // ======================================

    body("company_website")
        .optional({ values: "falsy" })
        .isEmpty()
        .withMessage("Invalid submission.")

];

module.exports = careersValidator;
