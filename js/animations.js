
/* =====================================================
   ZENITH MOBILES
   PREMIUM WEBSITE ANIMATIONS
   OPTIMIZED & RESPONSIVE VERSION
   FILE: animations.js
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* ==========================================
       01. CONFIGURATION
    ========================================== */

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    const prefersReducedMotion = reduceMotion.matches;

    let scrollTicking = false;
    let refreshTimer = null;
    let destroyed = false;

    /* ==========================================
       02. SCROLL PROGRESS BAR
    ========================================== */

    let progressBar = document.querySelector(".scroll-progress");

    if (!progressBar) {

        progressBar = document.createElement("div");

        progressBar.className = "scroll-progress";

        Object.assign(progressBar.style, {
            position: "fixed",
            top: "0",
            left: "0",
            width: "0%",
            height: "3px",
            zIndex: "9999",
            pointerEvents: "none",
            background: "var(--primary, #635bff)",
            transition: "width 0.1s linear"
        });

        document.body.appendChild(progressBar);
    }

    function updateScrollProgress() {

        const documentHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress = documentHeight > 0
            ? (window.scrollY / documentHeight) * 100
            : 0;

        progressBar.style.width =
            `${Math.min(100, Math.max(0, progress))}%`;
    }


    /* ==========================================
       03. SCROLL REVEAL ANIMATION
    ========================================== */

    let revealObserver = null;

    function revealImmediately(element) {

        element.classList.add("revealed");
    }

    if (
        "IntersectionObserver" in window &&
        !prefersReducedMotion
    ) {

        revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    revealImmediately(entry.target);

                    revealObserver.unobserve(entry.target);

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );
    }

    function observeReveal(element) {

        if (
            element.classList.contains("revealed") ||
            element.dataset.zenithReveal === "true"
        ) {
            return;
        }

        element.dataset.zenithReveal = "true";

        if (revealObserver) {

            revealObserver.observe(element);

        } else {

            revealImmediately(element);

        }
    }

    function refreshReveal() {

        const elements = document.querySelectorAll(
            ".reveal, " +
            ".reveal-up, " +
            ".reveal-left, " +
            ".reveal-right"
        );

        elements.forEach(observeReveal);
    }

    refreshReveal();


    /* ==========================================
       04. STAGGERED CARD ANIMATIONS
    ========================================== */

    function refreshCardAnimations() {

        const cardGroups = document.querySelectorAll(
            ".product-grid, " +
            ".features-grid, " +
            ".service-grid, " +
            ".category-grid"
        );

        cardGroups.forEach(group => {

            Array.from(group.children).forEach((card, index) => {

                if (
                    card.dataset.zenithStagger === "true"
                ) {
                    return;
                }

                card.dataset.zenithStagger = "true";

                if (prefersReducedMotion) {

                    card.classList.add("revealed");

                    return;
                }

                card.style.transitionDelay =
                    `${Math.min(index * 70, 350)}ms`;

                if (!card.classList.contains("reveal")) {

                    card.classList.add("reveal");

                }

                observeReveal(card);

            });

        });
    }

    refreshCardAnimations();


    /* ==========================================
       05. BACK TO TOP BUTTON
    ========================================== */

    let backToTop = document.querySelector(
        "#backToTop, #zenithBackToTop, .back-to-top"
    );

    if (!backToTop) {

        backToTop = document.createElement("button");

        backToTop.type = "button";

        backToTop.id = "zenithBackToTop";

        backToTop.className = "back-to-top";

        backToTop.textContent = "↑";

        backToTop.setAttribute(
            "aria-label",
            "Back to top"
        );

        document.body.appendChild(backToTop);
    }

    function updateBackToTop() {

        const shouldShow = window.scrollY > 450;

        backToTop.classList.toggle(
            "visible",
            shouldShow
        );

        backToTop.setAttribute(
            "aria-hidden",
            String(!shouldShow)
        );

    }

    if (
        backToTop.dataset.zenithAnimation !== "true"
    ) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion
                    ? "auto"
                    : "smooth"
            });

        });

        backToTop.dataset.zenithAnimation = "true";
    }


    /* ==========================================
       06. NAVBAR SCROLL EFFECT
    ========================================== */

    const navbar = document.querySelector(
        ".navbar, .main-navbar, .site-header, header"
    );

    function updateNavbar() {

        if (!navbar) return;

        navbar.classList.toggle(
            "navbar-scrolled",
            window.scrollY > 60
        );
    }


    /* ==========================================
       07. IMAGE REVEAL ANIMATION
    ========================================== */

    let imageObserver = null;

    if (
        "IntersectionObserver" in window &&
        !prefersReducedMotion
    ) {

        imageObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (!entry.isIntersecting) return;

                    entry.target.classList.add(
                        "image-visible"
                    );

                    imageObserver.unobserve(entry.target);

                });

            },
            {
                threshold: 0.1
            }
        );
    }

    function refreshImages() {

        const images = document.querySelectorAll(
            ".product-card img, " +
            ".category-card img, " +
            ".hero-image"
        );

        images.forEach(image => {

            if (
                image.classList.contains("image-visible") ||
                image.dataset.zenithImage === "true"
            ) {
                return;
            }

            image.dataset.zenithImage = "true";

            if (imageObserver) {

                imageObserver.observe(image);

            } else {

                image.classList.add("image-visible");

            }

        });
    }

    refreshImages();


    /* ==========================================
       08. SMOOTH ANCHOR SCROLL
    ========================================== */

    function handleAnchorClick(event) {

        const link = event.currentTarget;

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") {
            return;
        }

        let target;

        try {

            target = document.querySelector(targetId);

        } catch {

            return;
        }

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: prefersReducedMotion
                ? "auto"
                : "smooth",
            block: "start"
        });

    }

    function refreshAnchors() {

        document.querySelectorAll(
            'a[href^="#"]'
        ).forEach(link => {

            if (
                link.dataset.zenithAnchor === "true"
            ) {
                return;
            }

            link.addEventListener(
                "click",
                handleAnchorClick
            );

            link.dataset.zenithAnchor = "true";

        });
    }

    refreshAnchors();


    /* ==========================================
       09. SAFE PAGE TRANSITIONS
    ========================================== */

    function handlePageTransition(event) {

        const link = event.currentTarget;

        const href = link.getAttribute("href");

        if (
            !href ||
            href.startsWith("#") ||
            href.startsWith("mailto:") ||
            href.startsWith("tel:") ||
            href.startsWith("javascript:") ||
            link.target === "_blank" ||
            link.hasAttribute("download") ||
            event.defaultPrevented ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            event.button !== 0 ||
            prefersReducedMotion
        ) {
            return;
        }

        if (
            link.hasAttribute("data-no-transition") ||
            link.closest("[data-no-transition]")
        ) {
            return;
        }

        let destination;

        try {

            destination = new URL(
                href,
                window.location.href
            );

        } catch {

            return;
        }

        if (
            destination.origin !== window.location.origin
        ) {
            return;
        }

        if (
            destination.pathname === window.location.pathname &&
            destination.search === window.location.search &&
            destination.hash
        ) {
            return;
        }

        event.preventDefault();

        document.body.classList.add("page-leaving");

        window.setTimeout(() => {

            window.location.assign(destination.href);

        }, 220);

    }

    function refreshPageTransitions() {

        document.querySelectorAll(
            "a[href]"
        ).forEach(link => {

            if (
                link.dataset.zenithTransition === "true"
            ) {
                return;
            }

            link.addEventListener(
                "click",
                handlePageTransition
            );

            link.dataset.zenithTransition = "true";

        });
    }

    refreshPageTransitions();


    /* ==========================================
       10. PAGE LOAD ANIMATION
    ========================================== */

    document.body.classList.add("page-loaded");

    window.addEventListener("pageshow", () => {

        document.body.classList.remove("page-leaving");

        document.body.classList.add("page-loaded");

        updateScrollProgress();

        updateBackToTop();

        updateNavbar();

    });


    /* ==========================================
       11. OPTIMIZED SCROLL EVENTS
    ========================================== */

    function handleScroll() {

        if (scrollTicking || destroyed) {
            return;
        }

        scrollTicking = true;

        window.requestAnimationFrame(() => {

            updateScrollProgress();

            updateBackToTop();

            updateNavbar();

            scrollTicking = false;

        });

    }

    window.addEventListener(
        "scroll",
        handleScroll,
        {
            passive: true
        }
    );

    window.addEventListener(
        "resize",
        handleScroll,
        {
            passive: true
        }
    );

    updateScrollProgress();

    updateBackToTop();

    updateNavbar();


    /* ==========================================
       12. DYNAMIC CONTENT SUPPORT
    ========================================== */

    const contentObserver = new MutationObserver(
        mutations => {

            const hasNewElements = mutations.some(
                mutation => {

                    return Array.from(
                        mutation.addedNodes
                    ).some(node => {

                        return (
                            node.nodeType === Node.ELEMENT_NODE &&
                            node !== progressBar &&
                            node !== backToTop
                        );

                    });

                }
            );

            if (!hasNewElements) return;

            window.clearTimeout(refreshTimer);

            refreshTimer = window.setTimeout(() => {

                refreshReveal();

                refreshCardAnimations();

                refreshImages();

                refreshAnchors();

                refreshPageTransitions();

            }, 100);

        }
    );

    contentObserver.observe(
        document.body,
        {
            childList: true,
            subtree: true
        }
    );


    /* ==========================================
       13. REDUCED MOTION CHANGE SUPPORT
    ========================================== */

    function handleMotionChange(event) {

        if (!event.matches) return;

        document
            .querySelectorAll(
                ".reveal, .reveal-up, .reveal-left, .reveal-right"
            )
            .forEach(element => {

                element.classList.add("revealed");

            });

        document
            .querySelectorAll(
                ".product-card img, .category-card img, .hero-image"
            )
            .forEach(image => {

                image.classList.add("image-visible");

            });

        if (revealObserver) {
            revealObserver.disconnect();
        }

        if (imageObserver) {
            imageObserver.disconnect();
        }

    }

    if (typeof reduceMotion.addEventListener === "function") {

        reduceMotion.addEventListener(
            "change",
            handleMotionChange
        );

    }


    /* ==========================================
       14. PUBLIC ANIMATION API
    ========================================== */

    window.ZenithAnimations = {

        updateProgress: updateScrollProgress,

        updateBackToTop,

        updateNavbar,

        refreshReveal,

        refreshImages,

        refreshCardAnimations,

        refreshAnchors,

        refreshPageTransitions,

        scrollToTop: () => {

            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion
                    ? "auto"
                    : "smooth"
            });

        },

        destroy: () => {

            destroyed = true;

            window.removeEventListener(
                "scroll",
                handleScroll
            );

            window.removeEventListener(
                "resize",
                handleScroll
            );

            if (revealObserver) {
                revealObserver.disconnect();
            }

            if (imageObserver) {
                imageObserver.disconnect();
            }

            contentObserver.disconnect();

            if (typeof reduceMotion.removeEventListener === "function") {

                reduceMotion.removeEventListener(
                    "change",
                    handleMotionChange
                );

            }

            window.clearTimeout(refreshTimer);

        }

    };

});
