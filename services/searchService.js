
 // ==========================================
 // PSSL WEBSITE SEARCH SERVICE
 // ==========================================

const searchIndex = [
    {
        title: "Home",
        url: "/",
        description:
            "Premium Security Services Limited provides professional security services throughout Trinidad and Tobago.",
        keywords:
            "home security company protection pssl"
    },
    {
        title: "About Us",
        url: "/about",
        description:
            "Learn about PSSL, our story, mission, vision, core values, leadership and employee benefits.",
        keywords:
            "about company story mission vision executive team leadership values loyalty integrity fraternity efficiency"
    },
    {
        title: "Our Services",
        url: "/services",
        description:
            "Explore PSSL's security officers, armed response, mobile patrols, investigations, surveillance and risk assessments.",
        keywords:
            "services security armed estate constables officers precepted mobile patrols rapid response courier investigations background checks land surveillance risk assessment consultancy personal protection"
    },
    {
        title: "Careers",
        url: "/careers",
        description:
            "Explore career opportunities and submit your résumé for consideration.",
        keywords:
            "careers employment jobs vacancies recruitment apply resume résumé"
    },
    {
        title: "Contact Us",
        url: "/contact",
        description:
            "Contact PSSL for security enquiries and quotation requests.",
        keywords:
            "contact enquiry quote quotation email services"
    },
    {
        title: "News and Insights",
        url: "/blog",
        description:
            "Read PSSL company news, anniversary celebrations and announcements.",
        keywords:
            "news blog articles anniversary church service events"
    },
    {
        title: "Privacy Notice",
        url: "/privacy",
        description:
            "Learn how PSSL collects, uses and protects information submitted through its website.",
        keywords:
            "privacy data protection personal information applications enquiries"
    }
];

// ==========================================
// SEARCH FUNCTION
// ==========================================

function searchWebsite(query) {

    const searchTerm = String(query || "")
        .trim()
        .toLowerCase();

    if (!searchTerm) {
        return [];
    }

    return searchIndex.filter((page) => {

        const searchableText = [
            page.title,
            page.description,
            page.keywords
        ].join(" ").toLowerCase();

        return searchableText.includes(searchTerm);

    });
}

module.exports = {
    searchWebsite
};
