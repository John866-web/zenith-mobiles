/* =====================================================
   ZENITH MOBILES
   PREMIUM PRODUCT MANAGEMENT
   PRODUCT LISTING & FILTERING
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. DOM ELEMENTS
    ===================================================== */

    const productGrid = document.querySelector("#productGrid");
    const searchInput = document.querySelector("#productSearch");
    const categoryButtons = document.querySelectorAll("[data-category]");
    const sortSelect = document.querySelector("#sortProducts");
    const resultCount = document.querySelector("#resultCount");
    const noResults = document.querySelector("#noProductsFound");

    if (!productGrid) return;

    /* =====================================================
       02. PRODUCT DATABASE
    ===================================================== */

    const products = [
        {
            id: "iphone-16-pro",
            name: "iPhone 16 Pro",
            brand: "Apple",
            category: "apple",
            price: 119900,
            originalPrice: 129900,
            rating: 4.9,
            reviews: 245,
            image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700&h=800&fit=contain",
            badge: "Bestseller",
            storage: "256GB",
            description: "Titanium design with advanced camera technology."
        },
        {
            id: "samsung-s25-ultra",
            name: "Samsung Galaxy S25 Ultra",
            brand: "Samsung",
            category: "samsung",
            price: 129999,
            originalPrice: 139999,
            rating: 4.9,
            reviews: 198,
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700&h=800&fit=contain",
            badge: "Premium",
            storage: "256GB",
            description: "Powerful performance with an immersive display."
        },
        {
            id: "iphone-16",
            name: "iPhone 16",
            brand: "Apple",
            category: "apple",
            price: 79900,
            originalPrice: 84900,
            rating: 4.8,
            reviews: 176,
            image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700&h=800&fit=contain",
            badge: "Popular",
            storage: "128GB",
            description: "A powerful everyday smartphone experience."
        },
        {
            id: "oneplus-13",
            name: "OnePlus 13",
            brand: "OnePlus",
            category: "oneplus",
            price: 69999,
            originalPrice: 74999,
            rating: 4.7,
            reviews: 154,
            image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700&h=800&fit=contain",
            badge: "New Arrival",
            storage: "256GB",
            description: "Flagship performance with smooth everyday usability."
        },
        {
            id: "google-pixel-9-pro",
            name: "Google Pixel 9 Pro",
            brand: "Google",
            category: "google",
            price: 109999,
            originalPrice: 114999,
            rating: 4.8,
            reviews: 132,
            image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&h=800&fit=contain",
            badge: "Editor's Pick",
            storage: "256GB",
            description: "Smart photography and a clean software experience."
        },
        {
            id: "samsung-s24",
            name: "Samsung Galaxy S24",
            brand: "Samsung",
            category: "samsung",
            price: 59999,
            originalPrice: 64999,
            rating: 4.6,
            reviews: 118,
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700&h=800&fit=contain",
            badge: "Special Offer",
            storage: "256GB",
            description: "A compact flagship with versatile features."
        },
        {
            id: "oneplus-12",
            name: "OnePlus 12",
            brand: "OnePlus",
            category: "oneplus",
            price: 54999,
            originalPrice: 59999,
            rating: 4.7,
            reviews: 96,
            image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700&h=800&fit=contain",
            badge: "",
            storage: "256GB",
            description: "Fast performance and an excellent viewing experience."
        },
        {
            id: "pixel-8",
            name: "Google Pixel 8",
            brand: "Google",
            category: "google",
            price: 45999,
            originalPrice: 49999,
            rating: 4.5,
            reviews: 87,
            image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&h=800&fit=contain",
            badge: "",
            storage: "128GB",
            description: "A smart and capable smartphone for daily use."
        }
    ];

    /* =====================================================
       03. STATE
    ===================================================== */

    let activeCategory = "all";
    let searchTerm = "";
    let sortType = "featured";

    /* =====================================================
       04. WISHLIST STORAGE
    ===================================================== */

    function readWishlist() {

        try {

            const saved = JSON.parse(
                localStorage.getItem("zenithWishlist") || "[]"
            );

            if (!Array.isArray(saved)) {
                return new Set();
            }

            return new Set(
                saved.map(item => {
                    return typeof item === "string" ? item : item?.id;
                }).filter(Boolean)
            );

        } catch (error) {

            console.warn("Wishlist could not be loaded:", error);
            return new Set();
        }
    }

    const wishlist = readWishlist();

    function saveWishlist() {

        try {

            localStorage.setItem(
                "zenithWishlist",
                JSON.stringify([...wishlist])
            );

            window.dispatchEvent(
                new CustomEvent("zenith:wishlist-updated", {
                    detail: {
                        count: wishlist.size,
                        items: [...wishlist]
                    }
                })
            );

        } catch (error) {

            console.error("Wishlist could not be saved:", error);
        }
    }

    /* =====================================================
       05. HELPER FUNCTIONS
    ===================================================== */

    function formatPrice(price) {

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(price);
    }

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, character => {

            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            };

            return entities[character];
        });
    }

    function getProductLink(productId) {

        return `product-details.html?id=${encodeURIComponent(productId)}`;
    }

    function getBadgeClass(badge) {

        const badgeClasses = {
            "Bestseller": "best-seller",
            "Premium": "new",
            "Popular": "new",
            "New Arrival": "new",
            "Editor's Pick": "best-seller",
            "Special Offer": "sale"
        };

        return badgeClasses[badge] || "new";
    }

    /* =====================================================
       06. CREATE PRODUCT CARD
    ===================================================== */

    function createProductCard(product) {

        const discount = product.originalPrice > 0
            ? Math.round(
                ((product.originalPrice - product.price) /
                    product.originalPrice) * 100
            )
            : 0;

        const isWishlisted = wishlist.has(product.id);
        const productLink = getProductLink(product.id);

        return `
            <article class="product-card"
                data-product-id="${escapeHTML(product.id)}">

                <div class="product-image-box">

                    ${product.badge ? `
                        <span class="product-badge ${getBadgeClass(product.badge)}">
                            ${escapeHTML(product.badge)}
                        </span>
                    ` : ""}

                    <button
                        type="button"
                        class="wishlist-btn ${isWishlisted ? "active" : ""}"
                        data-wishlist="${escapeHTML(product.id)}"
                        aria-label="${isWishlisted ? "Remove from wishlist" : "Add to wishlist"}"
                        aria-pressed="${isWishlisted}">

                        <i class="fa-${isWishlisted ? "solid" : "regular"} fa-heart"></i>

                    </button>

                    <a href="${productLink}"
                        aria-label="View ${escapeHTML(product.name)}">

                        <img
                            src="${escapeHTML(product.image)}"
                            alt="${escapeHTML(product.name)}"
                            loading="lazy"
                            decoding="async"
                            onerror="this.onerror=null;this.src='https://placehold.co/600x700/f5f5f7/333333?text=Phone+Image';">

                    </a>

                    <div class="product-quick-actions">

                        <button
                            type="button"
                            class="quick-add-btn"
                            data-add-cart="${escapeHTML(product.id)}">

                            <i class="fa-solid fa-cart-plus"></i>
                            Add to Cart

                        </button>

                    </div>

                </div>

                <div class="product-info">

                    <span class="product-brand">
                        ${escapeHTML(product.brand)}
                    </span>

                    <h3>
                        <a href="${productLink}">
                            ${escapeHTML(product.name)}
                        </a>
                    </h3>

                    <p class="product-description">
                        ${escapeHTML(product.description)}
                    </p>

                    <div class="product-rating">

                        <div class="product-stars">
                            <i class="fa-solid fa-star"></i>
                        </div>

                        <strong>${product.rating}</strong>

                        <span>(${product.reviews} reviews)</span>

                    </div>

                    <p class="product-storage">
                        <i class="fa-solid fa-database"></i>
                        ${escapeHTML(product.storage)}
                    </p>

                    <div class="product-price">

                        <strong>
                            ${formatPrice(product.price)}
                        </strong>

                        <del>
                            ${formatPrice(product.originalPrice)}
                        </del>

                        ${discount > 0 ? `
                            <span class="discount-badge">
                                ${discount}% OFF
                            </span>
                        ` : ""}

                    </div>

                    <a href="${productLink}" class="product-view-btn">
                        View Details
                        <i class="fa-solid fa-arrow-right"></i>
                    </a>

                </div>

            </article>
        `;
    }

    /* =====================================================
       07. FILTER PRODUCTS
    ===================================================== */

    function getFilteredProducts() {

        let filtered = [...products];

        if (activeCategory !== "all") {

            filtered = filtered.filter(
                product => product.category === activeCategory
            );
        }

        if (searchTerm) {

            filtered = filtered.filter(product => {

                const searchableText = `
                    ${product.name}
                    ${product.brand}
                    ${product.category}
                    ${product.storage}
                    ${product.description}
                `.toLowerCase();

                return searchableText.includes(searchTerm);
            });
        }

        switch (sortType) {

            case "price-low":
                filtered.sort((a, b) => a.price - b.price);
                break;

            case "price-high":
                filtered.sort((a, b) => b.price - a.price);
                break;

            case "rating":
                filtered.sort((a, b) => b.rating - a.rating);
                break;

            case "name":
                filtered.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );
                break;

            default:
                break;
        }

        return filtered;
    }

    /* =====================================================
       08. RENDER PRODUCTS
    ===================================================== */

    function renderProducts() {

        const filteredProducts = getFilteredProducts();

        productGrid.innerHTML = filteredProducts
            .map(createProductCard)
            .join("");

        if (resultCount) {

            resultCount.textContent =
                `${filteredProducts.length} products found`;
        }

        if (noResults) {

            noResults.hidden = filteredProducts.length !== 0;
        }

        productGrid.hidden = filteredProducts.length === 0;
    }

    /* =====================================================
       09. CATEGORY FILTER
    ===================================================== */

    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            activeCategory = button.dataset.category || "all";

            categoryButtons.forEach(btn => {

                btn.classList.remove("active");
                btn.setAttribute("aria-pressed", "false");
            });

            button.classList.add("active");
            button.setAttribute("aria-pressed", "true");

            renderProducts();
        });
    });

    /* =====================================================
       10. SEARCH
    ===================================================== */

    if (searchInput) {

        searchInput.addEventListener("input", () => {

            searchTerm = searchInput.value
                .trim()
                .toLowerCase();

            renderProducts();
        });
    }

    /* =====================================================
       11. SORTING
    ===================================================== */

    if (sortSelect) {

        sortSelect.addEventListener("change", () => {

            sortType = sortSelect.value;

            renderProducts();
        });
    }

    /* =====================================================
       12. ADD TO CART
    ===================================================== */

    function addToCart(product, button) {

        const cart = window.ZenithCart;

        if (!cart || typeof cart.addItem !== "function") {

            console.error("ZenithCart is not loaded.");
            return;
        }

        const cartProduct = {
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.image,
            variant: product.storage
        };

        try {

            const result = cart.addItem(cartProduct);

            if (result === false) {

                button.innerHTML = `
                    <i class="fa-solid fa-circle-exclamation"></i>
                    Unable to Add
                `;

                return;
            }

            button.disabled = true;

            button.innerHTML = `
                <i class="fa-solid fa-check"></i>
                Added to Cart
            `;

            setTimeout(() => {

                button.innerHTML = `
                    <i class="fa-solid fa-cart-plus"></i>
                    Add to Cart
                `;

                button.disabled = false;

            }, 1200);

        } catch (error) {

            console.error("Add to cart error:", error);
        }
    }

    /* =====================================================
       13. PRODUCT ACTIONS
    ===================================================== */

    productGrid.addEventListener("click", event => {

        const addButton = event.target.closest("[data-add-cart]");
        const wishlistButton = event.target.closest("[data-wishlist]");

        /* ADD TO CART */

        if (addButton) {

            const product = products.find(
                item => item.id === addButton.dataset.addCart
            );

            if (product) {
                addToCart(product, addButton);
            }

            return;
        }

        /* WISHLIST */

        if (wishlistButton) {

            const productId = wishlistButton.dataset.wishlist;

            if (!products.some(product => product.id === productId)) {
                return;
            }

            if (wishlist.has(productId)) {

                wishlist.delete(productId);

            } else {

                wishlist.add(productId);
            }

            saveWishlist();
            renderProducts();
        }
    });

    /* =====================================================
       14. CROSS-TAB WISHLIST SYNC
    ===================================================== */

    window.addEventListener("storage", event => {

        if (event.key === "zenithWishlist") {

            wishlist.clear();

            readWishlist().forEach(id => wishlist.add(id));

            renderProducts();
        }
    });

    /* =====================================================
       15. PUBLIC PRODUCT API
    ===================================================== */

    window.ZenithProducts = {

        getAll: () => products.map(product => ({ ...product })),

        getById: id => {

            const product = products.find(
                item => item.id === id
            );

            return product ? { ...product } : null;
        },

        getWishlist: () => [...wishlist],

        getFiltered: () => getFilteredProducts().map(
            product => ({ ...product })
        )
    };

    /* =====================================================
       16. INITIALIZE
    ===================================================== */

    renderProducts();

});