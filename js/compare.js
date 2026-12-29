
/* =====================================================
   ZENITH MOBILES
   PREMIUM PRODUCT COMPARISON SYSTEM
   FILE: js/compare.js
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    const STORAGE_KEY = "zenithCompareProducts";
    const MAX_COMPARE = 3;
    const PLACEHOLDER = "../assets/images/placeholder.png";

    const compareContainer = document.querySelector("#compareProducts");
    const compareCount = document.querySelector("#compareCount");
    const clearButton = document.querySelector("#clearCompare");
    const compareMessage = document.querySelector("#compareMessage");

    /* =====================================================
       PRODUCT DATABASE
    ===================================================== */

    const products = [
        {
            id: "iphone-16-pro",
            name: "iPhone 16 Pro",
            brand: "Apple",
            price: 119900,
            image: "assets/images/iphone-16-pro.png",
            processor: "A18 Pro",
            display: "6.3-inch OLED",
            camera: "48MP + 48MP + 12MP",
            battery: "Up to 27 hours video playback",
            storage: "256GB",
            refreshRate: "120Hz",
            operatingSystem: "iOS"
        },
        {
            id: "samsung-s25-ultra",
            name: "Samsung Galaxy S25 Ultra",
            brand: "Samsung",
            price: 129999,
            image: "assets/images/samsung-s25-ultra.png",
            processor: "Snapdragon 8 Elite",
            display: "6.9-inch AMOLED",
            camera: "200MP + 50MP + 50MP + 10MP",
            battery: "5000mAh",
            storage: "256GB",
            refreshRate: "120Hz",
            operatingSystem: "Android"
        },
        {
            id: "iphone-16",
            name: "iPhone 16",
            brand: "Apple",
            price: 79900,
            image: "assets/images/iphone-16.png",
            processor: "A18",
            display: "6.1-inch OLED",
            camera: "48MP + 12MP",
            battery: "Up to 22 hours video playback",
            storage: "128GB",
            refreshRate: "60Hz",
            operatingSystem: "iOS"
        },
        {
            id: "oneplus-13",
            name: "OnePlus 13",
            brand: "OnePlus",
            price: 69999,
            image: "assets/images/oneplus-13.png",
            processor: "Snapdragon 8 Elite",
            display: "6.82-inch AMOLED",
            camera: "50MP + 50MP + 50MP",
            battery: "6000mAh",
            storage: "256GB",
            refreshRate: "120Hz",
            operatingSystem: "Android"
        },
        {
            id: "google-pixel-9-pro",
            name: "Google Pixel 9 Pro",
            brand: "Google",
            price: 109999,
            image: "assets/images/pixel-9-pro.png",
            processor: "Google Tensor G4",
            display: "6.3-inch OLED",
            camera: "50MP + 48MP + 48MP",
            battery: "4700mAh",
            storage: "256GB",
            refreshRate: "120Hz",
            operatingSystem: "Android"
        },
        {
            id: "samsung-s24",
            name: "Samsung Galaxy S24",
            brand: "Samsung",
            price: 64999,
            image: "assets/images/samsung-s24.png",
            processor: "Exynos 2400",
            display: "6.2-inch AMOLED",
            camera: "50MP + 12MP + 10MP",
            battery: "4000mAh",
            storage: "128GB",
            refreshRate: "120Hz",
            operatingSystem: "Android"
        },
        {
            id: "oneplus-12",
            name: "OnePlus 12",
            brand: "OnePlus",
            price: 64999,
            image: "assets/images/oneplus-12.png",
            processor: "Snapdragon 8 Gen 3",
            display: "6.82-inch AMOLED",
            camera: "50MP + 64MP + 48MP",
            battery: "5400mAh",
            storage: "256GB",
            refreshRate: "120Hz",
            operatingSystem: "Android"
        },
        {
            id: "pixel-8",
            name: "Google Pixel 8",
            brand: "Google",
            price: 49999,
            image: "assets/images/pixel-8.png",
            processor: "Google Tensor G3",
            display: "6.2-inch OLED",
            camera: "50MP + 12MP",
            battery: "4575mAh",
            storage: "128GB",
            refreshRate: "120Hz",
            operatingSystem: "Android"
        }
    ];

    /* =====================================================
       SAFE HTML
    ===================================================== */

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    /* =====================================================
       IMAGE PATH
    ===================================================== */

    function getImagePath(image) {

        if (!image) return PLACEHOLDER;

        if (/^(https?:\/\/|data:|blob:)/i.test(image)) {
            return image;
        }

        if (image.startsWith("../") || image.startsWith("/")) {
            return image;
        }

        return image.replace(/^assets\//, "../assets/");
    }

    /* =====================================================
       STORAGE
    ===================================================== */

    function getCompareList() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            if (!Array.isArray(saved)) return [];

            return [...new Set(
                saved.filter(id =>
                    typeof id === "string" &&
                    products.some(product => product.id === id)
                )
            )].slice(0, MAX_COMPARE);

        } catch (error) {

            console.error("Compare storage error:", error);
            return [];

        }
    }

    let compareList = getCompareList();
    let messageTimer = null;

    function saveCompareList() {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(compareList)
            );

            updateCount();

            window.dispatchEvent(
                new CustomEvent("zenith:compare-updated", {
                    detail: {
                        items: [...compareList]
                    }
                })
            );

            return true;

        } catch (error) {

            console.error("Unable to save comparison:", error);

            showMessage(
                "Unable to save comparison. Check browser storage.",
                "error"
            );

            return false;
        }
    }

    /* =====================================================
       PRICE FORMAT
    ===================================================== */

    function formatPrice(price) {

        return "₹" + Number(price || 0).toLocaleString("en-IN");

    }

    /* =====================================================
       NOTIFICATION
    ===================================================== */

    function showMessage(message, type = "success") {

        if (!compareMessage) return;

        if (messageTimer) {
            clearTimeout(messageTimer);
        }

        compareMessage.textContent = message;

        compareMessage.className =
            `compare-message ${type} show`;

        messageTimer = window.setTimeout(() => {

            compareMessage.classList.remove("show");

            messageTimer = null;

        }, 2500);
    }

    /* =====================================================
       UPDATE COUNT
    ===================================================== */

    function updateCount() {

        if (compareCount) {
            compareCount.textContent = compareList.length;
        }

        if (clearButton) {
            clearButton.disabled = compareList.length === 0;
        }
    }

    /* =====================================================
       ADD PRODUCT
    ===================================================== */

    function addProduct(productId) {

        const product = products.find(
            item => item.id === productId
        );

        if (!product) {

            showMessage("Product not found.", "error");
            return false;

        }

        if (compareList.includes(productId)) {

            showMessage("This phone is already in comparison.", "error");
            return false;

        }

        if (compareList.length >= MAX_COMPARE) {

            showMessage(
                "You can compare a maximum of 3 phones.",
                "error"
            );

            return false;

        }

        compareList.push(productId);

        if (!saveCompareList()) {

            compareList.pop();
            updateCount();

            return false;

        }

        renderComparison();

        showMessage(`${product.name} added to comparison.`);

        return true;
    }

    /* =====================================================
       REMOVE PRODUCT
    ===================================================== */

    function removeProduct(productId) {

        if (!compareList.includes(productId)) return false;

        const previousList = [...compareList];

        compareList = compareList.filter(
            id => id !== productId
        );

        if (!saveCompareList()) {

            compareList = previousList;
            updateCount();

            return false;

        }

        renderComparison();

        showMessage("Product removed from comparison.");

        return true;
    }

    /* =====================================================
       CLEAR COMPARISON
    ===================================================== */

    function clearComparison() {

        if (!compareList.length) return;

        const previousList = [...compareList];

        compareList = [];

        if (!saveCompareList()) {

            compareList = previousList;
            updateCount();

            return;

        }

        renderComparison();

        showMessage("All comparison products cleared.");
    }

    /* =====================================================
       SPECIFICATIONS
    ===================================================== */

    const specifications = [
        { label: "Price", key: "price", format: formatPrice },
        { label: "Processor", key: "processor" },
        { label: "Display", key: "display" },
        { label: "Camera", key: "camera" },
        { label: "Battery", key: "battery" },
        { label: "Storage", key: "storage" },
        { label: "Refresh Rate", key: "refreshRate" },
        { label: "Operating System", key: "operatingSystem" }
    ];

    /* =====================================================
       EMPTY STATE
    ===================================================== */

    function renderEmptyState() {

        compareContainer.innerHTML = `
            <div class="compare-empty">

                <div class="compare-empty-icon" aria-hidden="true">
                    ⇄
                </div>

                <h2>Nothing to Compare Yet</h2>

                <p>
                    Add your favourite smartphones to compare
                    their features side by side.
                </p>

                <a href="products.html" class="compare-explore-btn">
                    Explore Smartphones →
                </a>

            </div>
        `;
    }

    /* =====================================================
       RENDER COMPARISON
    ===================================================== */

    function renderComparison() {

        if (!compareContainer) return;

        const selectedProducts = compareList
            .map(id => products.find(product => product.id === id))
            .filter(Boolean);

        if (!selectedProducts.length) {

            renderEmptyState();
            return;

        }

        const lowestPrice = Math.min(
            ...selectedProducts.map(product => product.price)
        );

        /* PRODUCT HEADINGS */

        const productHeadings = selectedProducts.map(product => {

            const name = escapeHTML(product.name);
            const brand = escapeHTML(product.brand);
            const image = escapeHTML(getImagePath(product.image));
            const id = encodeURIComponent(product.id);

            return `
                <th class="compare-product-heading">

                    <button
                        class="remove-compare"
                        type="button"
                        data-remove="${escapeHTML(product.id)}"
                        aria-label="Remove ${name}"
                        title="Remove ${name}"
                    >
                        ×
                    </button>

                    <img
                        src="${image}"
                        alt="${name}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='${PLACEHOLDER}';"
                    >

                    <h3>${name}</h3>

                    <span>${brand}</span>

                    <a href="product-details.html?id=${id}">
                        View Details →
                    </a>

                </th>
            `;

        }).join("");

        /* ADD PHONE COLUMN */

        const addColumn = selectedProducts.length < MAX_COMPARE
            ? `
                <th class="add-compare-column">

                    <a href="products.html">

                        <span aria-hidden="true">+</span>

                        Add Phone

                    </a>

                </th>
            `
            : "";

        /* SPECIFICATION ROWS */

        const tableRows = specifications.map(spec => {

            const cells = selectedProducts.map(product => {

                const value = product[spec.key];

                const formatted = spec.format
                    ? spec.format(value)
                    : escapeHTML(value);

                const isLowestPrice =
                    spec.key === "price" &&
                    value === lowestPrice;

                return `
                    <td class="${isLowestPrice ? "best-value" : ""}">

                        ${formatted}

                        ${isLowestPrice ? `
                            <span class="best-value-label">
                                Lowest Price
                            </span>
                        ` : ""}

                    </td>
                `;

            }).join("");

            const emptyCell = selectedProducts.length < MAX_COMPARE
                ? "<td>—</td>"
                : "";

            return `
                <tr>

                    <th scope="row">
                        ${escapeHTML(spec.label)}
                    </th>

                    ${cells}

                    ${emptyCell}

                </tr>
            `;

        }).join("");

        /* FINAL TABLE */

        compareContainer.innerHTML = `

            <div class="compare-table-wrapper">

                <table class="compare-table">

                    <thead>

                        <tr>

                            <th class="spec-heading">
                                Specifications
                            </th>

                            ${productHeadings}

                            ${addColumn}

                        </tr>

                    </thead>

                    <tbody>

                        ${tableRows}

                    </tbody>

                </table>

            </div>

        `;
    }

    /* =====================================================
       ADD TO COMPARE BUTTONS
    ===================================================== */

    document.addEventListener("click", event => {

        const button = event.target.closest("[data-compare]");

        if (!button) return;

        event.preventDefault();

        const productId = button.dataset.compare;

        const added = addProduct(productId);

        if (added) {

            button.classList.add("compare-added");

            button.textContent = "Added ✓";

            button.setAttribute("aria-pressed", "true");

        }

    });

    /* =====================================================
       REMOVE BUTTONS
    ===================================================== */

    if (compareContainer) {

        compareContainer.addEventListener("click", event => {

            const button = event.target.closest("[data-remove]");

            if (!button) return;

            removeProduct(button.dataset.remove);

        });

    }

    /* =====================================================
       CLEAR BUTTON
    ===================================================== */

    if (clearButton) {

        clearButton.addEventListener("click", clearComparison);

    }

    /* =====================================================
       CROSS TAB SYNC
    ===================================================== */

    window.addEventListener("storage", event => {

        if (event.key === STORAGE_KEY || event.key === null) {

            compareList = getCompareList();

            updateCount();

            renderComparison();

        }

    });

    /* =====================================================
       INITIALIZE
    ===================================================== */

    updateCount();

    renderComparison();

    /* =====================================================
       PUBLIC API
    ===================================================== */

    window.ZenithCompare = {

        add: addProduct,

        remove: removeProduct,

        clear: clearComparison,

        getItems: () => [...compareList],

        getProducts: () => compareList
            .map(id => products.find(product => product.id === id))
            .filter(Boolean),

        render: renderComparison

    };

});
