
/* =====================================================
   ZENITH MOBILES
   PREMIUM LIVE SEARCH SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.querySelector("#productSearch");
    const searchResults = document.querySelector("#searchSuggestions");
    const recentSearches = document.querySelector("#recentSearches");
    const clearRecent = document.querySelector("#clearRecentSearches");

    const STORAGE_KEY = "zenithRecentSearches";

    /* ==========================================
       01. PRODUCT DATABASE
    ========================================== */

    const products = [
        {
            id: "iphone-16-pro",
            name: "iPhone 16 Pro",
            brand: "Apple",
            price: 119900,
            image: "assets/images/iphone-16-pro.png"
        },
        {
            id: "samsung-s25-ultra",
            name: "Samsung Galaxy S25 Ultra",
            brand: "Samsung",
            price: 129999,
            image: "assets/images/samsung-s25-ultra.png"
        },
        {
            id: "iphone-16",
            name: "iPhone 16",
            brand: "Apple",
            price: 79900,
            image: "assets/images/iphone-16.png"
        },
        {
            id: "oneplus-13",
            name: "OnePlus 13",
            brand: "OnePlus",
            price: 69999,
            image: "assets/images/oneplus-13.png"
        },
        {
            id: "google-pixel-9-pro",
            name: "Google Pixel 9 Pro",
            brand: "Google",
            price: 109999,
            image: "assets/images/pixel-9-pro.png"
        },
        {
            id: "samsung-s24",
            name: "Samsung Galaxy S24",
            brand: "Samsung",
            price: 59999,
            image: "assets/images/samsung-s24.png"
        },
        {
            id: "oneplus-12",
            name: "OnePlus 12",
            brand: "OnePlus",
            price: 54999,
            image: "assets/images/oneplus-12.png"
        },
        {
            id: "pixel-8",
            name: "Google Pixel 8",
            brand: "Google",
            price: 45999,
            image: "assets/images/pixel-8.png"
        }
    ];

    if (!searchInput || !searchResults) return;

    let activeIndex = -1;

    /* ==========================================
       02. HELPER FUNCTIONS
    ========================================== */

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function formatPrice(price) {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(price);
    }

    function getImagePath(image) {

        if (/^(https?:|data:|blob:)/i.test(image)) {
            return image;
        }

        return image.replace(/^\/+/, "").replace(
            /^assets\//,
            "../assets/"
        );
    }

    function getProductLink(id) {
        return `product-details.html?id=${encodeURIComponent(id)}`;
    }

    /* ==========================================
       03. RECENT SEARCH STORAGE
    ========================================== */

    function getRecentSearches() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            return Array.isArray(saved)
                ? saved.filter(
                    item => typeof item === "string"
                ).slice(0, 5)
                : [];

        } catch (error) {

            console.warn("Unable to read recent searches.", error);
            return [];

        }

    }

    function saveRecentSearch(query) {

        const cleanQuery = String(query || "").trim();

        if (!cleanQuery) return;

        try {

            const searches = getRecentSearches();

            const updated = [
                cleanQuery,
                ...searches.filter(item =>
                    item.toLowerCase() !== cleanQuery.toLowerCase()
                )
            ].slice(0, 5);

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(updated)
            );

            renderRecentSearches();

        } catch (error) {

            console.error("Unable to save recent search.", error);

        }

    }

    /* ==========================================
       04. RENDER RECENT SEARCHES
    ========================================== */

    function renderRecentSearches() {

        if (!recentSearches) return;

        const searches = getRecentSearches();

        recentSearches.innerHTML = searches.length
            ? searches.map(item => `
                <button
                    class="recent-search-item"
                    type="button"
                    data-search="${escapeHTML(item)}"
                >
                    <span>◷</span>
                    ${escapeHTML(item)}
                </button>
            `).join("")
            : `
                <p class="recent-empty">
                    No recent searches
                </p>
            `;

    }

    if (recentSearches) {

        recentSearches.addEventListener("click", event => {

            const button = event.target.closest("[data-search]");

            if (!button) return;

            const query = button.dataset.search;

            searchInput.value = query;

            performSearch(query);

            searchInput.focus();

        });

    }

    /* ==========================================
       05. SEARCH PRODUCTS
    ========================================== */

    function performSearch(query) {

        const value = String(query || "")
            .trim()
            .toLowerCase();

        activeIndex = -1;

        if (!value) {

            searchResults.innerHTML = "";
            searchResults.classList.remove("active");

            return [];

        }

        const filtered = products.filter(product => {

            const searchableText = `
                ${product.name}
                ${product.brand}
                ${product.id}
            `.toLowerCase();

            return searchableText.includes(value);

        });

        renderSuggestions(filtered);

        return filtered;

    }

    /* ==========================================
       06. RENDER SEARCH SUGGESTIONS
    ========================================== */

    function renderSuggestions(results) {

        activeIndex = -1;

        searchResults.classList.add("active");

        if (!results.length) {

            searchResults.innerHTML = `
                <div class="search-empty">
                    <span>⌕</span>
                    <h4>No products found</h4>
                    <p>Try searching with another keyword.</p>
                </div>
            `;

            return;

        }

        searchResults.innerHTML = `
            <div class="search-results-heading">
                <span>Suggested Products</span>
                <small>${results.length} Results</small>
            </div>

            ${results.map(product => `
                <a
                    href="${getProductLink(product.id)}"
                    class="search-suggestion"
                    data-product-id="${escapeHTML(product.id)}"
                >

                    <img
                        src="${escapeHTML(getImagePath(product.image))}"
                        alt="${escapeHTML(product.name)}"
                        loading="lazy"
                        onerror="this.style.display='none'"
                    >

                    <div class="suggestion-info">
                        <h4>${escapeHTML(product.name)}</h4>
                        <span>${escapeHTML(product.brand)}</span>
                    </div>

                    <strong>${formatPrice(product.price)}</strong>

                    <span class="suggestion-arrow">↗</span>

                </a>
            `).join("")}

            <a href="products.html" class="view-all-results">
                Explore all products
                <span>→</span>
            </a>
        `;

    }

    /* ==========================================
       07. LIVE SEARCH EVENT
    ========================================== */

    searchInput.addEventListener("input", () => {

        performSearch(searchInput.value);

    });

    /* ==========================================
       08. SAVE SEARCH ON ENTER
    ========================================== */

    searchInput.addEventListener("change", () => {

        const query = searchInput.value.trim();

        if (query) {
            saveRecentSearch(query);
        }

    });

    /* ==========================================
       09. KEYBOARD NAVIGATION
    ========================================== */

    searchInput.addEventListener("keydown", event => {

        const items = searchResults.querySelectorAll(
            ".search-suggestion"
        );

        if (event.key === "Escape") {

            searchResults.classList.remove("active");
            activeIndex = -1;

            return;

        }

        if (!items.length) {

            if (event.key === "Enter") {

                const query = searchInput.value.trim();

                if (query) {
                    saveRecentSearch(query);
                }

            }

            return;

        }

        if (event.key === "ArrowDown") {

            event.preventDefault();

            activeIndex = (activeIndex + 1) % items.length;

        } else if (event.key === "ArrowUp") {

            event.preventDefault();

            activeIndex = activeIndex <= 0
                ? items.length - 1
                : activeIndex - 1;

        } else if (event.key === "Enter") {

            event.preventDefault();

            const selectedIndex = activeIndex >= 0
                ? activeIndex
                : 0;

            const selectedItem = items[selectedIndex];

            if (selectedItem) {

                saveRecentSearch(searchInput.value.trim());

                window.location.href = selectedItem.href;

            }

            return;

        } else {
            return;
        }

        items.forEach((item, index) => {

            const isActive = index === activeIndex;

            item.classList.toggle("active", isActive);

            if (isActive) {
                item.scrollIntoView({
                    block: "nearest"
                });
            }

        });

    });

    /* ==========================================
       10. CLOSE SEARCH OUTSIDE CLICK
    ========================================== */

    document.addEventListener("click", event => {

        if (
            !searchInput.contains(event.target) &&
            !searchResults.contains(event.target)
        ) {

            searchResults.classList.remove("active");

            activeIndex = -1;

        }

    });

    /* ==========================================
       11. SEARCH FOCUS
    ========================================== */

    searchInput.addEventListener("focus", () => {

        if (searchInput.value.trim()) {
            performSearch(searchInput.value);
        }

    });

    /* ==========================================
       12. CLEAR RECENT SEARCHES
    ========================================== */

    function clearRecentSearches() {

        try {

            localStorage.removeItem(STORAGE_KEY);

            renderRecentSearches();

        } catch (error) {

            console.error("Unable to clear recent searches.", error);

        }

    }

    if (clearRecent) {

        clearRecent.addEventListener(
            "click",
            clearRecentSearches
        );

    }

    /* ==========================================
       13. CROSS-TAB STORAGE SYNC
    ========================================== */

    window.addEventListener("storage", event => {

        if (event.key === STORAGE_KEY) {
            renderRecentSearches();
        }

    });

    /* ==========================================
       14. PUBLIC SEARCH API
    ========================================== */

    window.ZenithSearch = {

        search: performSearch,

        getRecentSearches,

        saveRecentSearch,

        clearRecent: clearRecentSearches,

        getProducts: () => products.map(
            product => ({ ...product })
        )

    };

    /* ==========================================
       15. INITIALIZE
    ========================================== */

    renderRecentSearches();

});
