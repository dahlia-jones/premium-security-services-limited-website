document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".site-header");

    if (!header) return;

    /* ===== HEADER BACKGROUND ON SCROLL ===== */

    function updateHeader() {
        header.classList.toggle("is-scrolled", window.scrollY > 30);
    }

    updateHeader();

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    /* ===== SEARCH BUTTON ===== */

    const searchButton = header.querySelector(".search-button");
    const searchForm = header.querySelector("#search-form");
    const searchInput = header.querySelector("#site-search");

    if (searchButton && searchForm) {
        function closeSearch() {
            searchForm.hidden = true;
            searchButton.setAttribute("aria-expanded", "false");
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
            if (event.key === "Escape" && !searchForm.hidden) {
                closeSearch();
                searchButton.focus();
            }
        });
    }
});