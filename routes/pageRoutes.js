const express = require("express");


const router = express.Router();

const { searchWebsite } = require("../services/searchService");

 // ========== HOME ==========
router.get("/", (req, res) => {
    res.render("pages/home", {
        title: "Home | Premium Security Services Ltd.",
        bodyClass: "homepage",
        activePage: "home"
    });
});

 // ========== ABOUT US ==========

router.get("/about", (req, res) => {
    res.render("pages/about", {
        title: "About Us | Premium Security Services Limited",
        bodyClass: "about-page",
        activePage: "about"
    });
});

// ========== SERVICES ==========

router.get("/services", (req, res) => {
    res.render("pages/services", {
        title: "Services | Premium Security Services Limited",
        bodyClass: "services-page",
        activePage: "services"
    });
});

// ========== CONTACT ==========

router.get("/contact", (req, res) => {
    res.render("pages/contact", {
        title: "Contact Us | Premium Security Services Limited",
        bodyClass: "contact-us-page",
        activePage: "contact"
    });
});

// ========== PRIVACY ==========
router.get("/privacy", (req, res) => {
    res.render("pages/privacy",{
        title: "Privacy| Premium Security Services Limited",
        bodyClass: "privacy-page",
        activePage: "privacy"
    });
});


 // ==========================================
 // WEBSITE SEARCH
 // ==========================================

router.get("/search", (req, res) => {

    const query = typeof req.query.q === "string"
        ? req.query.q.trim().slice(0, 100)
        : "";

    const results = searchWebsite(query);

    res.render("pages/search-results", {
        title: "Search Results | Premium Security Services Limited",
        description: "Search the PSSL website for services, careers, company information and contact details.",
        bodyClass: "search-page",
        activePage: "search",
        query,
        results
    });

});

module.exports = router;