
const { body } = require("express-validator");

const allowedServices = [
    "armed-estate-constables",
    "unarmed-security-officers",
    "land-surveillance",
    "mobile-patrols",
    "risk-assessments",
    "rapid-response",
    "general-enquiry",
    "quotation"
];

const contactValidator = [

    // Full Name
    body("full_name")
        .isString()
        .withMessage("Please enter a valid name.")
        .bail()
        .trim()
        .isLength({ min: 2, max: 150 })
        .withMessage("Name must be between 2 and 150 characters."),

    // Email Address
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

    // Phone Number (optional)
    body("phone")
        .optional({ values: "falsy" })
        .isString()
        .withMessage("Please enter a valid phone number.")
        .bail()
        .trim()
        .matches(/^[+()\d\s-]{7,30}$/)
        .withMessage("Please enter a valid phone number."),

    // Service Required
    body("service")
        .isString()
        .withMessage("Please select a valid service.")
        .bail()
        .isIn(allowedServices)
        .withMessage("Please select a valid service."),

    // Message
    body("message")
        .isString()
        .withMessage("Please enter a valid message.")
        .bail()
        .trim()
        .isLength({ min: 10, max: 5000 })
        .withMessage(
            "Message must be between 10 and 5,000 characters."
        ),

    // Hidden honeypot field
    body("company_website")
        .optional({ values: "falsy" })
        .isEmpty()
        .withMessage("Invalid submission.")

];

module.exports = contactValidator;
