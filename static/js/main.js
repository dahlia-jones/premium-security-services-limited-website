
document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       1. HEADER BACKGROUND ON SCROLL
    ===================================== */

    const header = document.querySelector(".site-header");

    if (header) {
        function updateHeader() {
            header.classList.toggle(
                "is-scrolled",
                window.scrollY > 30
            );
        }

        updateHeader();

        window.addEventListener("scroll", updateHeader, {
            passive: true
        });
    }


    /* =====================================
       2. HEADER SEARCH
    ===================================== */

    const searchButton = document.querySelector(".search-button");
    const searchForm = document.querySelector("#search-form");
    const searchInput = document.querySelector("#site-search");

    if (searchButton && searchForm) {

        function closeSearch() {
            searchForm.hidden = true;

            searchButton.setAttribute(
                "aria-expanded",
                "false"
            );
        }

        searchButton.addEventListener("click", () => {
            const shouldOpen = searchForm.hidden;

            searchForm.hidden = !shouldOpen;

            searchButton.setAttribute(
                "aria-expanded",
                String(shouldOpen)
            );

            if (shouldOpen) {
                searchInput?.focus();
            }
        });

        document.addEventListener("click", (event) => {
            if (!event.target.closest(".header-search")) {
                closeSearch();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (
                event.key === "Escape" &&
                !searchForm.hidden
            ) {
                closeSearch();
                searchButton.focus();
            }
        });
    }


    /* =====================================
       3. MOBILE NAVIGATION
    ===================================== */

    const mobileMenuButton = document.querySelector(
        ".mobile-menu-button"
    );

    const mobileNavigation = document.querySelector(
        "#main-navigation"
    );

    if (mobileMenuButton && mobileNavigation) {

        function closeMobileMenu() {
            mobileNavigation.classList.remove("is-open");

            mobileMenuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            mobileMenuButton.setAttribute(
                "aria-label",
                "Open navigation menu"
            );
        }

        mobileMenuButton.addEventListener("click", () => {

            const isOpen = mobileNavigation.classList.toggle(
                "is-open"
            );

            mobileMenuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            mobileMenuButton.setAttribute(
                "aria-label",
                isOpen
                    ? "Close navigation menu"
                    : "Open navigation menu"
            );
        });

        mobileNavigation.addEventListener("click", (event) => {
            if (event.target.closest("a")) {
                closeMobileMenu();
            }
        });

        document.addEventListener("click", (event) => {
            if (
                !mobileNavigation.contains(event.target) &&
                !mobileMenuButton.contains(event.target)
            ) {
                closeMobileMenu();
            }
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                closeMobileMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 850) {
                closeMobileMenu();
            }
        });

        console.log("PSSL mobile navigation loaded successfully!");
    }

   
    /* =====================================
    4. ABOUT US DROPDOWN MENU
    ===================================== */

    const aboutDropdown = document.querySelector(
        ".main-navigation .dropdown"
    );

    const dropdownButton = aboutDropdown?.querySelector(
        ".dropdown-toggle"
    );

    const dropdownMenu = aboutDropdown?.querySelector(
        ".dropdown-menu"
    );

    if (aboutDropdown && dropdownButton && dropdownMenu) {

        function closeAboutDropdown() {
            aboutDropdown.classList.remove("is-open");

            dropdownButton.setAttribute(
                "aria-expanded",
                "false"
            );
        }

        dropdownButton.addEventListener("click", () => {
            const isOpen = aboutDropdown.classList.toggle(
                "is-open"
            );

            dropdownButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        // Close when clicking outside the dropdown
        document.addEventListener("click", (event) => {
            if (!aboutDropdown.contains(event.target)) {
                closeAboutDropdown();
            }
        });

        // Close when Escape is pressed
        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape") {
                if (aboutDropdown.classList.contains("is-open")) {
                    closeAboutDropdown();
                    dropdownButton.focus();
                }
            }
        });

        // Close when a dropdown link is selected
        dropdownMenu.addEventListener("click", (event) => {
            if (event.target.closest("a")) {
                closeAboutDropdown();
            }
        });
    }
 


    /* =====================================
    5. HOMEPAGE SCROLL ANIMATIONS
    ===================================== */

    /* =====================================
    PSSL - ALL PAGE SCROLL ANIMATIONS
    REPEAT WHEN SCROLLING
    ===================================== */

    const revealElements = document.querySelectorAll(

        /* ===== HOMEPAGE ===== */
        ".homepage .trust-item, " +
        ".homepage .home-about-content, " +
        ".homepage .home-about-image, " +
        ".homepage .home-services-content, " +
        ".homepage .home-services-cards .services-card, " +
        ".homepage .home-faq-content, " +
        ".homepage .home-faq-list, " +

        /* ===== ABOUT US PAGE ===== */
        ".about-page .about-navigation-svg, " +
        ".about-page .about-our-story-content, " +
        ".about-page .about-our-story-media, " +
        ".about-page .about-mission-vision-content, " +
        ".about-page .mission-vision-card, " +
        ".about-page .about-mission-vision-quote, " +
        ".about-page .about-journey-content, " +
        ".about-page .about-journey-timeline-wrapper, " +
        ".about-page .about-executive-team-content, " +
        ".about-page .about-executive-carousel, " +
        ".about-page .about-different-content, " +
        ".about-page .about-different-card, " +

        /* ===== SERVICES PAGE ===== */
        ".services-page .services-heading, " +
        ".services-page .services-section .service-card, " +
        ".services-page .statistic-strip .service-statistics, " +
        ".services-page .services-process-heading, " +
        ".services-page .our-process .process-step, " +
        ".services-page .protection-heading, " +
        ".services-page .pssl-protection .industry-cards, " +

        /* ===== CONTACT US PAGE ===== */
        ".contact-us-page .contact-enquiry-container, " +
        ".contact-us-page .contact-icon-card, " +
        ".contact-us-page .contact-faq-heading, " +
        ".contact-us-page .contact-faq-list, " +
        ".contact-us-page .contact-location-content, " +
        ".contact-us-page .contact-location-map, " +

        /* ===== CAREERS PAGE ===== */
        ".career-page .position-type-heading, " +
        ".career-page .position-type-card, " +
        ".career-page .upcoming-roles-heading, " +
        ".career-page .upcoming-roles-card, " +
        ".career-page .careers-application-introduction, " +
        ".career-page .careers-application-content"
    );

    const scrollReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    if (
        revealElements.length &&
        "IntersectionObserver" in window &&
        !scrollReducedMotion.matches
    ) {

        const revealObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        /* Element enters the screen */
                        entry.target.classList.add(
                            "is-visible"
                        );

                    } else {

                        /* Reset when element leaves */
                        entry.target.classList.remove(
                            "is-visible"
                        );
                    }

                });

            },
            {
                threshold: 0.08,
                rootMargin: "0px 0px -20px 0px"
            }
        );

        revealElements.forEach((element) => {

            element.classList.add("js-reveal");

            revealObserver.observe(element);

        });
    }


    /* =====================================
    6. HOMEPAGE FAQ ACCORDION
    ===================================== */

    const homeFaqItems = document.querySelectorAll(
        ".homepage .home-faq-item"
    );

    homeFaqItems.forEach((currentItem) => {

        currentItem.addEventListener("toggle", () => {

            if (currentItem.open) {

                homeFaqItems.forEach((otherItem) => {

                    if (otherItem !== currentItem) {
                        otherItem.open = false;
                    }
                });
            }
        });
    });



    /* =====================================
       7. CONTACT US FORM VALIDATION
    ===================================== */

    const contactForm = document.querySelector(
        "#contact-enquiry-form"
    );

    if (contactForm) {

        const fields = Array.from(
            contactForm.querySelectorAll(
                "input, select, textarea"
            )
        ).filter(
            field => field.name !== "csrfmiddlewaretoken"
        );

        const submitButton = contactForm.querySelector(
            ".contact-submit-button"
        );

        const formStatus = contactForm.querySelector(
            "#contact-form-status"
        );

        /* =====================================
           CHECK FIELD VALIDITY
        ===================================== */

        function getErrorMessage(field) {

            const value = field.value.trim();

            if (field.required && !value) {

                if (field.tagName === "SELECT") {
                    return "Please select a service.";
                }

                return `Please enter your ${
                    field.labels?.[0]?.textContent.trim().toLowerCase()
                    || "information"
                }.`;
            }

            if (
                field.type === "email" &&
                value &&
                field.validity.typeMismatch
            ) {
                return "Please enter a valid email address.";
            }

            if (field.validity.tooLong) {
                return "This entry is too long.";
            }

            /* Match Django's minimum message length */

            if (
                field.name === "message" &&
                value.length > 0 &&
                value.length < 10
            ) {
                return "Please enter a message of at least 10 characters.";
            }

            return "";
        }

        /* =====================================
           DISPLAY FIELD ERRORS
        ===================================== */

        function validateField(field) {

            const wrapper = field.closest(
                ".contact-form-field"
            );

            if (!wrapper) return true;

            const errorMessage = getErrorMessage(field);

            let errorElement = wrapper.querySelector(
                ".contact-field-error"
            );

            if (errorMessage) {

                if (!errorElement) {

                    errorElement = document.createElement("p");

                    errorElement.className =
                        "contact-field-error";

                    errorElement.id = `${field.id}-error`;

                    wrapper.appendChild(errorElement);
                }

                errorElement.textContent = errorMessage;

                field.classList.add("is-invalid");

                field.setAttribute(
                    "aria-invalid",
                    "true"
                );

                field.setAttribute(
                    "aria-describedby",
                    errorElement.id
                );

                return false;
            }

            /* Remove errors when the field is valid */

            field.classList.remove("is-invalid");

            field.removeAttribute("aria-invalid");

            if (errorElement) {
                errorElement.remove();
            }

            field.removeAttribute("aria-describedby");

            return true;
        }

        /* =====================================
           VALIDATE FIELDS DURING INPUT
        ===================================== */

        fields.forEach(field => {

            field.addEventListener("blur", () => {
                validateField(field);
            });

            field.addEventListener("input", () => {

                if (field.classList.contains("is-invalid")) {
                    validateField(field);
                }

            });

            field.addEventListener("change", () => {
                validateField(field);
            });

        });

        /* =====================================
           VALIDATE FORM ON SUBMISSION
        ===================================== */

        contactForm.addEventListener("submit", event => {

            let firstInvalidField = null;

            fields.forEach(field => {

                const valid = validateField(field);

                if (!valid && !firstInvalidField) {
                    firstInvalidField = field;
                }

            });

            /* Prevent invalid submissions */

            if (firstInvalidField) {

                event.preventDefault();

                if (formStatus) {

                    formStatus.textContent =
                        "Please correct the highlighted fields before submitting.";

                    formStatus.classList.add("is-error");
                }

                firstInvalidField.focus();

                return;
            }

            /* Allow valid submissions to reach Django */

            if (formStatus) {

                formStatus.textContent =
                    "Submitting your enquiry...";

                formStatus.classList.remove("is-error");
            }

            if (submitButton) {
                submitButton.disabled = true;
            }

        });

        /* =====================================
           RESTORE BUTTON ON PAGE RETURN
        ===================================== */

        window.addEventListener("pageshow", () => {

            if (submitButton) {
                submitButton.disabled = false;
            }

        });

    } // End of Contact Us validation


    /* =====================================
    8. CAREERS APPLICATION VALIDATION
    ===================================== */

    {
        const careersForm = document.querySelector(
            "#careers-application-form"
        );

        if (careersForm) {

            const fields = Array.from(
                careersForm.querySelectorAll(
                    "input, textarea, select"
                )
            ).filter(field => field.name !== "csrfmiddlewaretoken");

            const resumeInput = careersForm.querySelector(
                "#careers-resume"
            );

            const selectedFile = careersForm.querySelector(
                "#careers-selected-file"
            );

            const formStatus = careersForm.querySelector(
                "#careers-form-status"
            );

            const maxFileSize = 5 * 1024 * 1024;

            const allowedExtensions = [".pdf", ".docx"];

            /* Determine the error for each field */

            function getCareersError(field) {

                if (field.type === "checkbox") {
                    return field.required && !field.checked
                        ? "Please acknowledge the Privacy Notice."
                        : "";
                }

                if (field.type === "file") {

                    const file = field.files[0];

                    if (!file) {
                        return "Please upload your résumé.";
                    }

                    const fileName = file.name.toLowerCase();

                    const validExtension = allowedExtensions.some(
                        extension => fileName.endsWith(extension)
                    );

                    if (!validExtension) {
                        return "Please upload a PDF or DOCX file.";
                    }

                    if (file.size > maxFileSize) {
                        return "Your résumé must be 5 MB or smaller.";
                    }

                    if (file.size === 0) {
                        return "The selected file is empty.";
                    }

                    return "";
                }

                const value = field.value.trim();

                if (field.required && !value) {
                    const label = field.labels?.[0]
                        ?.textContent.replace("*", "").trim()
                        .toLowerCase() || "information";

                    return `Please enter your ${label}.`;
                }
                

                /* Match Django's minimum field lengths */

                if (
                    ["full_name", "position"].includes(field.name) &&
                    value.length > 0 &&
                    value.length < 2
                ) {
                    return "Please enter at least 2 characters.";
                }

                if (
                    field.name === "phone" &&
                    value.length > 0 &&
                    value.length < 7
                ) {
                    return "Please enter a valid phone number.";
                }


                if (
                    field.type === "email" &&
                    value &&
                    field.validity.typeMismatch
                ) {
                    return "Please enter a valid email address.";
                }

                if (
                    field.type === "tel" &&
                    value &&
                    !/^[+()\d\s-]{7,30}$/.test(value)
                ) {
                    return "Please enter a valid phone number.";
                }

                if (
                    field.maxLength > 0 &&
                    value.length > field.maxLength
                ) {
                    return "This entry is too long.";
                }

                return "";
            }

            /* Display or remove field errors */

            function validateCareersField(field) {

                const wrapper = field.closest(
                    ".careers-form-field, .careers-privacy-field"
                );

                if (!wrapper) return true;

                const error = getCareersError(field);
                const errorId = `${field.id}-error`;

                let errorElement = wrapper.querySelector(
                    `#${errorId}`
                );

                if (error) {

                    if (!errorElement) {
                        errorElement = document.createElement("p");
                        errorElement.id = errorId;
                        errorElement.className =
                            "careers-field-error";

                        wrapper.appendChild(errorElement);
                    }

                    errorElement.textContent = error;

                    field.classList.add("is-invalid");
                    field.setAttribute("aria-invalid", "true");

                    /* Preserve the existing résumé help text */

                    const descriptionIds = [
                        field.type === "file"
                            ? "careers-resume-help"
                            : null,
                        errorId
                    ].filter(Boolean);

                    field.setAttribute(
                        "aria-describedby",
                        descriptionIds.join(" ")
                    );

                    return false;
                }

                field.classList.remove("is-invalid");
                field.removeAttribute("aria-invalid");

                if (errorElement) {
                    errorElement.remove();
                }

                if (field.type === "file") {
                    field.setAttribute(
                        "aria-describedby",
                        "careers-resume-help"
                    );
                } else {
                    field.removeAttribute("aria-describedby");
                }

                return true;
            }

            /* Show the selected résumé filename */

            resumeInput.addEventListener("change", () => {

                const file = resumeInput.files[0];

                if (selectedFile) {
                    selectedFile.textContent = file
                        ? `Selected file: ${file.name}`
                        : "";
                }

                const valid = validateCareersField(resumeInput);

                const uploadArea = resumeInput.closest(
                    ".careers-upload-area"
                );

                if (uploadArea) {
                    uploadArea.classList.toggle(
                        "has-valid-file",
                        Boolean(file && valid)
                    );
                }
            });

            /* Validate fields during interaction */

            fields.forEach(field => {

                if (field === resumeInput) return;

                const eventName = field.type === "checkbox"
                    ? "change"
                    : "input";

                field.addEventListener(eventName, () => {
                    if (
                        field.classList.contains("is-invalid")
                    ) {
                        validateCareersField(field);
                    }
                });

                field.addEventListener("blur", () => {
                    validateCareersField(field);
                });
            });

            /* Check everything when submitting */

             /* =====================================
               VALIDATE CAREERS FORM ON SUBMISSION
            ===================================== */

            careersForm.addEventListener("submit", event => {

                let firstInvalidField = null;

                /* Check all fields before submission */

                fields.forEach(field => {

                    const valid = validateCareersField(field);

                    if (!valid && !firstInvalidField) {
                        firstInvalidField = field;
                    }

                });

                /* Stop the form if validation fails */

                if (firstInvalidField) {

                    event.preventDefault();

                    if (formStatus) {
                        formStatus.textContent =
                            "Please correct the highlighted fields.";

                        formStatus.classList.add("is-error");
                        formStatus.classList.remove("is-valid");
                    }

                    firstInvalidField.focus();

                    return;
                }

                /* Valid application: allow Django submission */

                if (formStatus) {
                    formStatus.textContent =
                        "Submitting your application...";

                    formStatus.classList.remove("is-error");
                    formStatus.classList.remove("is-valid");
                }

                const submitButton = careersForm.querySelector(
                    ".careers-submit-button"
                );

                if (submitButton) {
                    submitButton.disabled = true;
                }

            });

            /* Restore the button when returning to the page */

            window.addEventListener("pageshow", () => {

                const submitButton = careersForm.querySelector(
                    ".careers-submit-button"
                );

                if (submitButton) {
                    submitButton.disabled = false;
                }

            });
        }
    }



    /* =====================================
    ABOUT US - EXECUTIVE TEAM CAROUSEL
    ===================================== */

    const executiveCarousel = document.querySelector(
        ".about-executive-team-cards"
    );

    if (executiveCarousel) {

        const executiveCards = Array.from(
            executiveCarousel.querySelectorAll(
                ".about-executive-team-card"
            )
        );

        const previousButton = document.querySelector(
            ".about-executive-arrow-previous"
        );

        const nextButton = document.querySelector(
            ".about-executive-arrow-next"
        );

        const executiveDots = Array.from(
            document.querySelectorAll(
                ".about-executive-pagination .about-executive-dot"
            )
        );

        let currentExecutive = 0;

        /* Scroll to a specific executive */

        function showExecutive(index) {

            if (!executiveCards.length) return;

            currentExecutive = Math.max(
                0,
                Math.min(index, executiveCards.length - 1)
            );

            const targetCard = executiveCards[currentExecutive];

            executiveCarousel.scrollTo({
                left: targetCard.offsetLeft - executiveCards[0].offsetLeft,
                behavior: "smooth"
            });

            /* Highlight the active dot */

            executiveDots.forEach((dot, dotIndex) => {

                if (dotIndex === currentExecutive) {
                    dot.setAttribute("aria-current", "true");
                } else {
                    dot.removeAttribute("aria-current");
                }
            });
        }

        /* Previous arrow */

        previousButton?.addEventListener("click", () => {
            showExecutive(currentExecutive - 1);
        });

        /* Next arrow */

        nextButton?.addEventListener("click", () => {
            showExecutive(currentExecutive + 1);
        });

        /* Clickable pagination dots */

        executiveDots.forEach((dot, index) => {

            dot.addEventListener("click", () => {
                showExecutive(index);
            });
        });

        /* Keep dots updated during manual scrolling */

        let scrollTimer;

        executiveCarousel.addEventListener("scroll", () => {

            clearTimeout(scrollTimer);

            scrollTimer = setTimeout(() => {

                let closestIndex = 0;
                let closestDistance = Infinity;

                executiveCards.forEach((card, index) => {

                    const distance = Math.abs(
                        card.offsetLeft -
                        executiveCards[0].offsetLeft -
                        executiveCarousel.scrollLeft
                    );

                    if (distance < closestDistance) {
                        closestDistance = distance;
                        closestIndex = index;
                    }
                });

                currentExecutive = closestIndex;

                executiveDots.forEach((dot, index) => {

                    if (index === currentExecutive) {
                        dot.setAttribute("aria-current", "true");
                    } else {
                        dot.removeAttribute("aria-current");
                    }
                });

            }, 100);
        });

        /* Set initial active dot */

        showExecutive(0);
    }


    /* =========================================
    HEADER SEARCH TOGGLE
    ========================================= */

    document.addEventListener("DOMContentLoaded", () => {

        const searchContainer = document.querySelector(".header-search");
        const searchButton = document.querySelector(".search-button");
        const searchForm = document.querySelector(".search-form");
        const searchInput = document.querySelector("#header-search-input");

        if (!searchContainer || !searchButton || !searchForm || !searchInput) {
            return;
        }

        // Keep search closed when the page initially loads
        searchForm.hidden = true;
        searchButton.setAttribute("aria-expanded", "false");

        function closeSearch() {
            searchForm.hidden = true;
            searchButton.setAttribute("aria-expanded", "false");
            searchButton.setAttribute("aria-label", "Open search");
        }

        function openSearch() {
            searchForm.hidden = false;
            searchButton.setAttribute("aria-expanded", "true");
            searchButton.setAttribute("aria-label", "Close search");
            searchInput.focus();
        }

        // Open and close when magnifying glass is clicked
        searchButton.addEventListener("click", () => {

            if (searchForm.hidden) {
                openSearch();
            } else {
                closeSearch();
            }

        });

        // Close when clicking outside search area
        document.addEventListener("click", (event) => {

            if (!searchContainer.contains(event.target)) {
                closeSearch();
            }

        });

        // Close when Escape is pressed
        document.addEventListener("keydown", (event) => {

            if (event.key === "Escape" && !searchForm.hidden) {
                closeSearch();
                searchButton.focus();
            }

        });

    });



});
