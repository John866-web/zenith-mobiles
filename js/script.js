
/* =====================================================
   ZENITH MOBILES
   PREMIUM MAIN WEBSITE CONTROLLER
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* ==========================================
       01. GLOBAL ELEMENTS
    ========================================== */

    const body = document.body;

    const header = document.querySelector(
        ".navbar, .main-navbar, .site-header, header"
    );

    const menuToggle = document.querySelector(
        "#menuToggle, .menu-toggle, .hamburger"
    );

    const navigation = document.querySelector(
        "#mainNavigation, .nav-links, .navbar-nav, .navigation"
    );

    const overlay = document.querySelector("#menuOverlay");

    /* ==========================================
       02. MOBILE NAVIGATION
    ========================================== */

    function openMenu() {

        if (!navigation) return;

        navigation.classList.add("menu-open");

        menuToggle?.classList.add("active");

        overlay?.classList.add("active");

        body.classList.add("menu-active");

        menuToggle?.setAttribute("aria-expanded", "true");

    }

    function closeMenu() {

        if (!navigation) return;

        navigation.classList.remove("menu-open");

        menuToggle?.classList.remove("active");

        overlay?.classList.remove("active");

        body.classList.remove("menu-active");

        menuToggle?.setAttribute("aria-expanded", "false");

    }

    if (menuToggle && navigation) {

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", () => {

            const isOpen =
                navigation.classList.contains("menu-open");

            isOpen ? closeMenu() : openMenu();

        });

    }

    overlay?.addEventListener("click", closeMenu);

    navigation?.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    /* ==========================================
       03. HEADER SCROLL STATE
    ========================================== */

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "is-scrolled",
            window.scrollY > 40
        );

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

    /* ==========================================
       04. ACTIVE NAVIGATION LINK
    ========================================== */

    const currentPage = (
        window.location.pathname.split("/").pop() || "index.html"
    ).toLowerCase();

    document.querySelectorAll(
        ".nav-links a, .navbar-nav a, .navigation a, #mainNavigation a"
    ).forEach(link => {

        const href = link.getAttribute("href");

        if (
            !href ||
            href.startsWith("#") ||
            href.startsWith("javascript:")
        ) {
            return;
        }

        try {

            const linkURL = new URL(href, window.location.href);

            const linkPage = (
                linkURL.pathname.split("/").pop() || "index.html"
            ).toLowerCase();

            if (linkPage === currentPage) {

                link.classList.add("active");

                link.setAttribute("aria-current", "page");

            }

        } catch (error) {

            console.warn("Invalid navigation link:", href);

        }

    });

    /* ==========================================
       05. CART STORAGE
    ========================================== */

    function getCartItems() {

        if (
            window.ZenithCart &&
            typeof window.ZenithCart.getItems === "function"
        ) {

            const items = window.ZenithCart.getItems();

            return Array.isArray(items) ? items : [];

        }

        try {

            const items = JSON.parse(
                localStorage.getItem("zenithMobilesCart") || "[]"
            );

            return Array.isArray(items) ? items : [];

        } catch (error) {

            console.error("Cart storage error:", error);

            return [];

        }

    }

    function getCartCount() {

        return getCartItems().reduce((total, item) => {

            return total + Math.max(
                0,
                Number(item.quantity) || 1
            );

        }, 0);

    }

    /* ==========================================
       06. WISHLIST STORAGE
    ========================================== */

    function getWishlistItems() {

        if (
            window.ZenithWishlist &&
            typeof window.ZenithWishlist.getItems === "function"
        ) {

            const items = window.ZenithWishlist.getItems();

            return Array.isArray(items) ? items : [];

        }

        try {

            const items = JSON.parse(
                localStorage.getItem("zenithWishlist") || "[]"
            );

            return Array.isArray(items) ? items : [];

        } catch (error) {

            console.error("Wishlist storage error:", error);

            return [];

        }

    }

    function getWishlistCount() {

        return getWishlistItems().length;

    }

    /* ==========================================
       07. UPDATE CART COUNTER
    ========================================== */

    function updateCartCounter() {

        const count = getCartCount();

        document.querySelectorAll(
            "#cartCount, .cart-count, [data-cart-count]"
        ).forEach(element => {

            element.textContent = count;

            element.classList.toggle(
                "has-items",
                count > 0
            );

            element.setAttribute(
                "aria-label",
                `${count} items in cart`
            );

        });

    }

    /* ==========================================
       08. UPDATE WISHLIST COUNTER
    ========================================== */

    function updateWishlistCounter() {

        const count = getWishlistCount();

        document.querySelectorAll(
            "#wishlistCount, .wishlist-count, [data-wishlist-count]"
        ).forEach(element => {

            element.textContent = count;

            element.classList.toggle(
                "has-items",
                count > 0
            );

            element.setAttribute(
                "aria-label",
                `${count} wishlist items`
            );

        });

    }

    /* ==========================================
       09. UPDATE ALL COUNTERS
    ========================================== */

    function updateGlobalCounters() {

        updateCartCounter();

        updateWishlistCounter();

    }

    updateGlobalCounters();

    window.addEventListener("storage", event => {

        if (
            event.key === "zenithMobilesCart" ||
            event.key === "zenithWishlist" ||
            event.key === null
        ) {

            updateGlobalCounters();

        }

    });

    document.addEventListener(
        "zenith:cart-updated",
        updateCartCounter
    );

    document.addEventListener(
        "zenith:wishlist-updated",
        updateWishlistCounter
    );

    /* ==========================================
       10. SEARCH CLEAR BUTTON
    ========================================== */

    document.querySelectorAll(
        ".search-box input, #productSearch"
    ).forEach(input => {

        const wrapper = input.closest(".search-box");

        if (!wrapper) return;

        const clearButton = wrapper.querySelector(
            ".search-clear"
        );

        if (!clearButton) return;

        function updateClearButton() {

            clearButton.hidden = !input.value.trim();

        }

        input.addEventListener("input", updateClearButton);

        clearButton.addEventListener("click", () => {

            input.value = "";

            input.dispatchEvent(
                new Event("input", { bubbles: true })
            );

            input.focus();

            updateClearButton();

        });

        updateClearButton();

    });

    /* ==========================================
       11. NEWSLETTER VALIDATION
    ========================================== */

    document.querySelectorAll(".newsletter-form").forEach(form => {

        form.addEventListener("submit", event => {

            event.preventDefault();

            const emailInput = form.querySelector(
                'input[type="email"]'
            );

            const email = emailInput?.value.trim();

            if (!emailInput || !email) return;

            if (!emailInput.checkValidity()) {

                emailInput.reportValidity();

                return;

            }

            const message = form.querySelector(
                ".newsletter-message"
            );

            if (message) {

                message.textContent =
                    "Thanks for your interest! Newsletter signup requires backend integration.";

                message.classList.add("visible");

                message.setAttribute("role", "status");

            }

            emailInput.value = "";

        });

    });

    /* ==========================================
       12. FAQ ACCORDION
    ========================================== */

    document.querySelectorAll(".faq-item").forEach(item => {

        const question = item.querySelector(".faq-question");

        if (!question) return;

        question.addEventListener("click", () => {

            const isOpen = item.classList.contains("active");

            document.querySelectorAll(".faq-item").forEach(other => {

                other.classList.remove("active");

                other.querySelector(".faq-question")
                    ?.setAttribute("aria-expanded", "false");

            });

            if (!isOpen) {

                item.classList.add("active");

                question.setAttribute("aria-expanded", "true");

            }

        });

    });

    /* ==========================================
       13. PRODUCT QUICK NAVIGATION
    ========================================== */

    document.addEventListener("click", event => {

        const productLink = event.target.closest(
            "[data-product-link]"
        );

        if (!productLink) return;

        if (
            productLink.tagName === "A" &&
            productLink.getAttribute("href")
        ) {
            return;
        }

        const productId = productLink.dataset.productLink;

        if (!productId) return;

        const isInsidePages =
            window.location.pathname.includes("/pages/");

        const productURL = isInsidePages
            ? `product-details.html?id=${encodeURIComponent(productId)}`
            : `pages/product-details.html?id=${encodeURIComponent(productId)}`;

        window.location.href = productURL;

    });

    /* ==========================================
       14. FOOTER CURRENT YEAR
    ========================================== */

    document.querySelectorAll(
        "#currentYear, .current-year"
    ).forEach(element => {

        element.textContent = new Date().getFullYear();

    });

    /* ==========================================
       15. BACK TO TOP
    ========================================== */

    const backToTop = document.querySelector(
        "#backToTop, .back-to-top"
    );

    function updateBackToTop() {

        if (!backToTop) return;

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 450
        );

    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    updateBackToTop();

    backToTop?.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    /* ==========================================
       16. IMAGE ERROR HANDLING
    ========================================== */

    document.querySelectorAll("img").forEach(image => {

        image.addEventListener("error", () => {

            image.classList.add("image-error");

            image.setAttribute(
                "aria-label",
                "Image unavailable"
            );

        });

    });

    /* ==========================================
       17. PREVENT DOUBLE FORM SUBMISSIONS
    ========================================== */

    document.querySelectorAll(
        "form[data-prevent-double-submit]"
    ).forEach(form => {

        form.addEventListener("submit", () => {

            const submitButton = form.querySelector(
                '[type="submit"]'
            );

            if (!submitButton) return;

            if (form.dataset.submitting === "true") return;

            form.dataset.submitting = "true";

            submitButton.disabled = true;

            window.setTimeout(() => {

                form.dataset.submitting = "false";

                submitButton.disabled = false;

            }, 3000);

        });

    });

    /* ==========================================
       18. GLOBAL PUBLIC API
    ========================================== */

    window.ZenithApp = {

        updateCartCounter,

        updateWishlistCounter,

        updateCounters: updateGlobalCounters,

        openMenu,

        closeMenu,

        getCartCount,

        getWishlistCount

    };

    /* ==========================================
       19. INITIALIZED
    ========================================== */

    console.log(
        "%c ZENITH MOBILES ",
        "background:#111827;color:#ffffff;padding:8px 14px;font-weight:bold;border-radius:5px;"
    );

    console.log(
        "Premium shopping experience initialized."
    );

});
