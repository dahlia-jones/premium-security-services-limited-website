
require("dotenv").config();

const express = require("express");
const path = require("path");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");

const app = express();
// ==========================================
// GODADDY REVERSE PROXY CONFIGURATION
// ==========================================

// Trust one reverse proxy hop for client IP detection
app.set("trust proxy", 1);



const PORT = process.env.PORT || 3000;

const cookieParser = require("cookie-parser");

const contactRoutes = require("./routes/contactRoutes");
const careersRoutes = require("./routes/careersRoutes");
const blogRoutes = require("./routes/blogRoutes");


app.use(cookieParser());

// ==========================================
// VIEW ENGINE - EJS
// ==========================================

app.set("view engine", "ejs");

app.set("views", path.join(__dirname, "views"));


 // ========== BASIC SECURITY ==========

app.disable("x-powered-by");

// Check whether the application is running locally
const isDevelopment = app.get("env") === "development";


// Configure Helmet
app.use(
    helmet({
        contentSecurityPolicy: {
            directives: {

                // Allow the embedded Google Map.
                "frame-src": [
                    "'self'",
                    "https://www.google.com"
                ],

                "upgrade-insecure-requests":
                    isDevelopment ? null : []
            }
        },

        strictTransportSecurity:
            isDevelopment ? false : undefined
    })
);

// ==========================================
// REQUEST PARSING
// ==========================================

app.use(express.urlencoded({
    extended: false,
    limit: "20kb"
}));

app.use(express.json({
    limit: "20kb"
}));


 // ==========================================
 // RATE LIMITING
 // ==========================================

const requestLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 300,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: "Too many requests. Please try again later."
});

// ==========================================
 // STATIC ASSETS
 // ==========================================

// Serve CSS, JavaScript, images and SVGs first
app.use(express.static(
    path.join(__dirname, "public")
));

// ==========================================
 // APPLY RATE LIMIT TO PAGE ROUTES
 // ==========================================

app.use(requestLimiter);



// ==========================================
// WEBSITE ROUTES
// ==========================================

const pageRoutes = require("./routes/pageRoutes");

// Contact form and page
app.use("/contact", contactRoutes);

// Careers application and page
app.use("/careers", careersRoutes);

// General website pages
app.use("/", pageRoutes);

app.use("/", blogRoutes);


// ==========================================
// 404 - PAGE NOT FOUND
// ==========================================

app.use((req, res) => {
    res.status(404).send("Page not found.");
});

// ==========================================
// ERROR HANDLER
// ==========================================

app.use((err, req, res, next) => {

    if (res.headersSent) {
        return next(err);
    }

    console.error("Application error:", {
        message: err.message,
        method: req.method,
        path: req.path
    });

    res.status(500).send(
        "An unexpected error occurred."
    );
});

// ==========================================
// START SERVER
// ==========================================

app.listen(PORT, () => {
    console.log(
        `PSSL server running at http://localhost:${PORT}`
    );
});
