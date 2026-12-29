
/* ==========================================
   ZENITH MOBILES
   PREMIUM WISHLIST MANAGEMENT
   IMAGE PATHS FIXED
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    // 01. ELEMENTS

    const wishlistGrid = document.querySelector("#wishlistGrid");
    const wishlistCount = document.querySelector("#wishlistCount");
    const clearWishlistButton = document.querySelector("#clearWishlist");
    const emptyWishlist = document.querySelector("#emptyWishlist");
    const wishlistHeading = document.querySelector("#wishlistHeading");

    const WISHLIST_KEY = "zenithWishlist";

    const FALLBACK_IMAGE =
        "https://placehold.co/600x700/f5f5f7/333333?text=Phone+Image";

    // 02. PRODUCT IMAGE DATABASE
    // Same URLs used in products.js and product-details.js.

    const productImages = {
        "iphone-16-pro":
            "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700&h=800&fit=contain",

        "samsung-s25-ultra":
            "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700&h=800&fit=contain",

        "iphone-16":
            "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700&h=800&fit=contain",

        "oneplus-13":
            "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700&h=800&fit=contain",

        "google-pixel-9-pro":
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&h=800&fit=contain",

        "samsung-s24":
            "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700&h=800&fit=contain",

        "oneplus-12":
            "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700&h=800&fit=contain",

        "pixel-8":
            "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&h=800&fit=contain"
    };

    // 03. PRODUCT DATABASE

    const products = [
        {
            id: "iphone-16-pro",
            name: "iPhone 16 Pro",
            brand: "Apple",
            price: 119900,
            originalPrice: 129900,
            rating: 4.9,
            reviews: 245,
            storage: "256GB",
            image: productImages["iphone-16-pro"],
            badge: "Bestseller"
        },
        {
            id: "samsung-s25-ultra",
            name: "Samsung Galaxy S25 Ultra",
            brand: "Samsung",
            price: 129999,
            originalPrice: 139999,
            rating: 4.9,
            reviews: 198,
            storage: "256GB",
            image: productImages["samsung-s25-ultra"],
            badge: "Premium"
        },
        {
            id: "iphone-16",
            name: "iPhone 16",
            brand: "Apple",
            price: 79900,
            originalPrice: 84900,
            rating: 4.8,
            reviews: 176,
            storage: "128GB",
            image: productImages["iphone-16"],
            badge: "Popular"
        },
        {
            id: "oneplus-13",
            name: "OnePlus 13",
            brand: "OnePlus",
            price: 69999,
            originalPrice: 74999,
            rating: 4.7,
            reviews: 154,
            storage: "256GB",
            image: productImages["oneplus-13"],
            badge: "New Arrival"
        },
        {
            id: "google-pixel-9-pro",
            name: "Google Pixel 9 Pro",
            brand: "Google",
            price: 109999,
            originalPrice: 114999,
            rating: 4.8,
            reviews: 132,
            storage: "256GB",
            image: productImages["google-pixel-9-pro"],
            badge: "Editor's Pick"
        },
        {
            id: "samsung-s24",
            name: "Samsung Galaxy S24",
            brand: "Samsung",
            price: 59999,
            originalPrice: 64999,
            rating: 4.6,
            reviews: 118,
            storage: "256GB",
            image: productImages["samsung-s24"],
            badge: "Special Offer"
        },
        {
            id: "oneplus-12",
            name: "OnePlus 12",
            brand: "OnePlus",
            price: 54999,
            originalPrice: 59999,
            rating: 4.7,
            reviews: 96,
            storage: "256GB",
            image: productImages["oneplus-12"],
            badge: ""
        },
        {
            id: "pixel-8",
            name: "Google Pixel 8",
            brand: "Google",
            price: 45999,
            originalPrice: 49999,
            rating: 4.5,
            reviews: 87,
            storage: "128GB",
            image: productImages["pixel-8"],
            badge: ""
        }
    ];

    // 04. STORAGE

    function loadWishlist() {
        try {
            const saved = JSON.parse(
                localStorage.getItem(WISHLIST_KEY) || "[]"
            );

            return Array.isArray(saved)
                ? [...new Set(
                    saved.filter(id => typeof id === "string")
                )]
                : [];

        } catch (error) {
            console.error("Wishlist loading error:", error);
            return [];
        }
    }

    let wishlist = loadWishlist();

    function saveWishlist() {
        try {
            localStorage.setItem(
                WISHLIST_KEY,
                JSON.stringify(wishlist)
            );

            window.dispatchEvent(
                new CustomEvent("zenith:wishlist-updated", {
                    detail: {
                        count: wishlist.length,
                        items: [...wishlist]
                    }
                })
            );

        } catch (error) {
            console.error("Wishlist saving error:", error);
        }
    }

    // 05. HELPER FUNCTIONS

    function formatPrice(price) {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(price);
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    function getImagePath(image) {
        return image || FALLBACK_IMAGE;
    }

    function getWishlistProducts() {
        return wishlist
            .map(id => products.find(product => product.id === id))
            .filter(Boolean);
    }

    // 06. CREATE WISHLIST CARD

    function createWishlistCard(product) {

        const discount = product.originalPrice > 0
            ? Math.round(
                ((product.originalPrice - product.price) /
                    product.originalPrice) * 100
            )
            : 0;

        const productLink =
            `product-details.html?id=${encodeURIComponent(product.id)}`;

        const imagePath = escapeHTML(
            getImagePath(product.image)
        );

        return `
            <article class="product-card wishlist-card"
                data-product-id="${escapeHTML(product.id)}">

                <div class="product-image">

                    ${product.badge ? `
                        <span class="product-badge">
                            ${escapeHTML(product.badge)}
                        </span>
                    ` : ""}

                    <button
                        type="button"
                        class="wishlist-btn active"
                        data-remove-wishlist="${escapeHTML(product.id)}"
                        aria-label="Remove ${escapeHTML(product.name)} from wishlist"
                        aria-pressed="true"
                    >
                        <i class="fa-solid fa-heart"></i>
                    </button>

                    <a href="${productLink}">
                        <img
                            src="${imagePath}"
                            alt="${escapeHTML(product.name)}"
                            loading="lazy"
                            decoding="async"
                            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
                        >
                    </a>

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

                    <div class="product-rating">
                        <i class="fa-solid fa-star"></i>
                        <strong>${product.rating}</strong>
                        <span>(${product.reviews} reviews)</span>
                    </div>

                    <p class="product-storage">
                        ${escapeHTML(product.storage)}
                    </p>

                    <div class="product-price">
                        <strong>${formatPrice(product.price)}</strong>
                        <del>${formatPrice(product.originalPrice)}</del>

                        ${discount > 0 ? `
                            <span class="discount-badge">
                                ${discount}% OFF
                            </span>
                        ` : ""}
                    </div>

                    <div class="wishlist-card-actions">

                        <button
                            type="button"
                            class="wishlist-add-cart"
                            data-wishlist-add="${escapeHTML(product.id)}"
                        >
                            <i class="fa-solid fa-cart-shopping"></i>
                            Add to Cart
                        </button>

                        <button
                            type="button"
                            class="wishlist-remove"
                            data-remove-wishlist="${escapeHTML(product.id)}"
                            aria-label="Remove ${escapeHTML(product.name)}"
                        >
                            <i class="fa-regular fa-trash-can"></i>
                        </button>

                    </div>

                </div>

            </article>
        `;
    }

    // 07. UPDATE COUNT

    function updateWishlistCount() {

        if (wishlistCount) {
            wishlistCount.textContent = wishlist.length;
        }

        if (wishlistHeading) {
            wishlistHeading.textContent =
                `My Wishlist (${wishlist.length})`;
        }

        document.querySelectorAll(
            "[data-wishlist-count]"
        ).forEach(element => {
            element.textContent = wishlist.length;
        });
    }

    // 08. EMPTY STATE

    function showEmptyWishlist() {

        if (wishlistGrid) {
            wishlistGrid.innerHTML = "";
            wishlistGrid.hidden = true;
        }

        if (emptyWishlist) {
            emptyWishlist.hidden = false;
        }

        if (clearWishlistButton) {
            clearWishlistButton.disabled = true;
        }
    }

    // 09. RENDER WISHLIST

    function renderWishlist() {

        const savedProducts = getWishlistProducts();

        updateWishlistCount();

        if (savedProducts.length === 0) {
            showEmptyWishlist();
            return;
        }

        if (emptyWishlist) {
            emptyWishlist.hidden = true;
        }

        if (wishlistGrid) {
            wishlistGrid.hidden = false;

            wishlistGrid.innerHTML = savedProducts
                .map(createWishlistCard)
                .join("");
        }

        if (clearWishlistButton) {
            clearWishlistButton.disabled = false;
        }
    }

    // 10. REMOVE PRODUCT

    function removeFromWishlist(productId) {

        wishlist = wishlist.filter(
            id => id !== productId
        );

        saveWishlist();
        renderWishlist();
    }

    // 11. ADD TO CART

    function addToCart(productId, button) {

        const product = products.find(
            item => item.id === productId
        );

        if (!product) return;

        if (
            !window.ZenithCart ||
            typeof window.ZenithCart.addItem !== "function"
        ) {
            console.warn("Cart module is unavailable.");
            return;
        }

        const added = window.ZenithCart.addItem({
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            originalPrice: product.originalPrice,
            image: product.image,
            variant: product.storage
        });

        if (added && button) {

            const previousText = button.innerHTML;

            button.innerHTML =
                '<i class="fa-solid fa-check"></i> Added';

            button.disabled = true;

            setTimeout(() => {
                button.innerHTML = previousText;
                button.disabled = false;
            }, 1200);

        } else if (button) {

            button.innerHTML =
                '<i class="fa-solid fa-circle-exclamation"></i> Unable to Add';

            setTimeout(() => {
                button.innerHTML =
                    '<i class="fa-solid fa-cart-shopping"></i> Add to Cart';
            }, 1500);
        }
    }

    // 12. WISHLIST ACTIONS

    if (wishlistGrid) {

        wishlistGrid.addEventListener("click", event => {

            const removeButton = event.target.closest(
                "[data-remove-wishlist]"
            );

            const addButton = event.target.closest(
                "[data-wishlist-add]"
            );

            if (removeButton) {

                removeFromWishlist(
                    removeButton.dataset.removeWishlist
                );

                return;
            }

            if (addButton) {

                addToCart(
                    addButton.dataset.wishlistAdd,
                    addButton
                );
            }
        });
    }

    // 13. CLEAR WISHLIST

    if (clearWishlistButton) {

        clearWishlistButton.addEventListener("click", () => {

            if (wishlist.length === 0) return;

            if (!confirm(
                "Are you sure you want to clear your wishlist?"
            )) return;

            wishlist = [];

            saveWishlist();
            renderWishlist();
        });
    }

    // 14. CROSS-TAB SYNC

    window.addEventListener("storage", event => {

        if (event.key === WISHLIST_KEY) {
            wishlist = loadWishlist();
            renderWishlist();
        }
    });

    // 15. PUBLIC WISHLIST API

    window.ZenithWishlist = {

        getItems: () => [...wishlist],

        add: productId => {

            if (!products.some(
                item => item.id === productId
            )) {
                return false;
            }

            if (!wishlist.includes(productId)) {
                wishlist.push(productId);
                saveWishlist();
                renderWishlist();
            }

            return true;
        },

        remove: productId => {
            removeFromWishlist(productId);
        },

        clear: () => {
            wishlist = [];
            saveWishlist();
            renderWishlist();
        }

    };

    // 16. INITIALIZE

    renderWishlist();

});
