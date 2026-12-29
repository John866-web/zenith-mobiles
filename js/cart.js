
/* =========================================================
   ZENITH MOBILES
   PREMIUM SHOPPING CART
   GLOBAL CART + CART PAGE FUNCTIONALITY
   FILE: js/cart.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. CONFIGURATION
    ===================================================== */

    const CART_KEY = "zenithMobilesCart";
    const COUPON_KEY = "zenithMobilesCoupon";
    const MAX_QUANTITY = 10;

    const FALLBACK_IMAGE =
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=80";

    const $ = selector => document.querySelector(selector);

    const cartItemsContainer = $("#cartItems");
    const subtotalElement = $("#cartSubtotal");
    const discountElement = $("#cartDiscount");
    const totalElement = $("#cartTotal");

    const couponInput = $("#couponInput");
    const couponButton = $("#applyCoupon");
    const couponMessage = $("#couponMessage");
    const clearCartButton = $("#clearCart");

    const coupons = {
        ZENITH10: 10,
        WELCOME15: 15,
        MOBILE5: 5
    };

    let appliedCoupon = loadCoupon();


    /* =====================================================
       02. STORAGE HELPERS
    ===================================================== */

    function normalizeItem(item) {

        if (
            !item ||
            item.id === undefined ||
            item.id === null ||
            !item.name ||
            !Number.isFinite(Number(item.price)) ||
            Number(item.price) < 0
        ) {
            return null;
        }

        return {
            ...item,
            id: String(item.id),
            name: String(item.name),
            price: Number(item.price),
            originalPrice: Math.max(
                0,
                Number(item.originalPrice) || 0
            ),
            quantity: Math.max(
                1,
                Math.min(
                    MAX_QUANTITY,
                    Math.floor(Number(item.quantity) || 1)
                )
            )
        };
    }

    function loadCart() {

        try {

            const saved = JSON.parse(
                localStorage.getItem(CART_KEY) || "[]"
            );

            if (!Array.isArray(saved)) {
                return [];
            }

            return saved
                .map(normalizeItem)
                .filter(Boolean);

        } catch (error) {

            console.error("Cart loading error:", error);
            return [];

        }
    }

    function loadCoupon() {

        try {

            const savedCoupon = localStorage.getItem(COUPON_KEY);

            return savedCoupon && coupons[savedCoupon]
                ? savedCoupon
                : null;

        } catch (error) {

            console.error("Coupon loading error:", error);
            return null;

        }
    }

    let cart = loadCart();


    /* =====================================================
       03. SAVE CART
    ===================================================== */

    function saveCart() {

        try {

            localStorage.setItem(
                CART_KEY,
                JSON.stringify(cart)
            );

            updateCartCounters();

            window.dispatchEvent(
                new CustomEvent("zenith:cart-updated", {
                    detail: {
                        count: getCount(),
                        subtotal: calculateSubtotal(),
                        items: getItems()
                    }
                })
            );

            return true;

        } catch (error) {

            console.error("Cart saving error:", error);
            return false;

        }
    }

    function saveCoupon() {

        try {

            if (appliedCoupon) {
                localStorage.setItem(
                    COUPON_KEY,
                    appliedCoupon
                );
            } else {
                localStorage.removeItem(COUPON_KEY);
            }

        } catch (error) {

            console.error("Coupon saving error:", error);

        }
    }


    /* =====================================================
       04. GENERAL HELPERS
    ===================================================== */

    function formatPrice(amount) {

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(Number(amount) || 0);

    }

    function escapeHTML(value) {

        return String(value ?? "").replace(
            /[&<>"']/g,
            character => ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            })[character]
        );

    }

    /* External image URL support */

    function safeImagePath(path) {

        const value = String(path || "").trim();

        if (
            /^(https?:\/\/|data:image\/|blob:)/i.test(value)
        ) {
            return escapeHTML(value);
        }

        return FALLBACK_IMAGE;

    }

    function calculateSubtotal() {

        return cart.reduce(
            (total, item) =>
                total + item.price * item.quantity,
            0
        );

    }

    function calculateDiscount() {

        if (!appliedCoupon || !coupons[appliedCoupon]) {
            return 0;
        }

        return Math.round(
            calculateSubtotal() *
            coupons[appliedCoupon] / 100
        );

    }

    function calculateTotal() {

        return Math.max(
            0,
            calculateSubtotal() - calculateDiscount()
        );

    }

    function getCount() {

        return cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

    }

    function getItems() {

        return cart.map(item => ({ ...item }));

    }


    /* =====================================================
       05. CART COUNTERS
    ===================================================== */

    function updateCartCounters() {

        const count = getCount();

        document.querySelectorAll(
            "#cartCount, .cart-count, [data-cart-count]"
        ).forEach(element => {

            element.textContent = count;

        });

    }


    /* =====================================================
       06. ORDER SUMMARY
    ===================================================== */

    function updateSummary() {

        const subtotal = calculateSubtotal();
        const discount = calculateDiscount();
        const total = calculateTotal();

        if (subtotalElement) {
            subtotalElement.textContent = formatPrice(subtotal);
        }

        if (discountElement) {
            discountElement.textContent = `-${formatPrice(discount)}`;
        }

        if (totalElement) {
            totalElement.textContent = formatPrice(total);
        }

    }


    /* =====================================================
       07. COUPON MESSAGES
    ===================================================== */

    function showCouponMessage(message, type = "") {

        if (!couponMessage) return;

        couponMessage.textContent = message;
        couponMessage.className = "coupon-message";

        if (type) {
            couponMessage.classList.add(type);
        }

    }


    /* =====================================================
       08. EMPTY CART
    ===================================================== */

    function renderEmptyCart() {

        if (!cartItemsContainer) return;

        cartItemsContainer.innerHTML = `
            <div class="empty-cart">

                <div class="empty-cart-icon">
                    <i class="fa-solid fa-cart-shopping"
                       aria-hidden="true"></i>
                </div>

                <h2>Your cart is empty</h2>

                <p>
                    Looks like you haven't added anything yet.
                    Explore our latest smartphones and find
                    something you love.
                </p>

                <a href="products.html" class="empty-cart-btn">
                    Explore Products
                </a>

            </div>
        `;

    }


    /* =====================================================
       09. RENDER CART ITEMS
    ===================================================== */

    function renderCart() {

        updateCartCounters();

        if (!cartItemsContainer) {
            updateSummary();
            return;
        }

        if (cart.length === 0) {

            renderEmptyCart();
            updateSummary();

            return;

        }

        cartItemsContainer.innerHTML = cart.map(item => {

            const id = escapeHTML(item.id);
            const name = escapeHTML(item.name);

            const brand = escapeHTML(
                item.brand || "ZENITH MOBILES"
            );

            const variant = escapeHTML(
                item.variant || "Standard Edition"
            );

            const image = safeImagePath(item.image);

            const itemTotal = item.price * item.quantity;
            const originalPrice = item.originalPrice * item.quantity;

            return `
                <article class="cart-item" data-id="${id}">

                    <div class="cart-item-image">

                        <img
                            src="${image}"
                            alt="${name}"
                            loading="lazy"
                            onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
                        >

                    </div>

                    <div class="cart-item-details">

                        <span class="cart-item-brand">
                            ${brand}
                        </span>

                        <h3>${name}</h3>

                        <p class="cart-item-variant">
                            ${variant}
                        </p>

                        <span class="cart-item-stock">
                            In Stock
                        </span>

                        <div class="cart-item-actions">

                            <div class="quantity-control">

                                <button
                                    type="button"
                                    class="quantity-btn"
                                    data-action="decrease"
                                    data-id="${id}"
                                    aria-label="Decrease quantity"
                                    ${item.quantity <= 1 ? "disabled" : ""}
                                >−</button>

                                <span class="quantity-value">
                                    ${item.quantity}
                                </span>

                                <button
                                    type="button"
                                    class="quantity-btn"
                                    data-action="increase"
                                    data-id="${id}"
                                    aria-label="Increase quantity"
                                    ${item.quantity >= MAX_QUANTITY ? "disabled" : ""}
                                >+</button>

                            </div>

                            <button
                                type="button"
                                class="remove-item-btn"
                                data-action="remove"
                                data-id="${id}"
                            >
                                <i class="fa-regular fa-trash-can"
                                   aria-hidden="true"></i>
                                Remove
                            </button>

                        </div>

                    </div>

                    <div class="cart-item-price">

                        <strong>
                            ${formatPrice(itemTotal)}
                        </strong>

                        ${
                            item.originalPrice > item.price
                                ? `<del>${formatPrice(originalPrice)}</del>`
                                : ""
                        }

                    </div>

                </article>
            `;

        }).join("");

        updateSummary();

    }


    /* =====================================================
       10. CART ITEM ACTIONS
    ===================================================== */

    if (cartItemsContainer) {

        cartItemsContainer.addEventListener("click", event => {

            const button = event.target.closest("[data-action]");

            if (!button) return;

            const id = button.dataset.id;
            const action = button.dataset.action;

            const item = cart.find(
                product => String(product.id) === String(id)
            );

            if (!item) return;

            if (action === "increase") {

                if (item.quantity >= MAX_QUANTITY) return;
                item.quantity++;

            } else if (action === "decrease") {

                if (item.quantity <= 1) return;
                item.quantity--;

            } else if (action === "remove") {

                cart = cart.filter(
                    product => String(product.id) !== String(id)
                );

            } else {
                return;
            }

            if (cart.length === 0) {
                appliedCoupon = null;
                saveCoupon();
            }

            saveCart();
            renderCart();

            if (cart.length === 0) {
                showCouponMessage("", "");
            }

        });

    }


    /* =====================================================
       11. CLEAR CART
    ===================================================== */

    if (clearCartButton) {

        clearCartButton.addEventListener("click", () => {

            if (cart.length === 0) return;

            const confirmed = window.confirm(
                "Are you sure you want to clear your cart?"
            );

            if (!confirmed) return;

            cart = [];
            appliedCoupon = null;

            if (couponInput) {
                couponInput.value = "";
            }

            saveCoupon();
            saveCart();
            renderCart();

            showCouponMessage("", "");

        });

    }


    /* =====================================================
       12. APPLY COUPON
    ===================================================== */

    function applyCoupon() {

        const code = couponInput
            ? couponInput.value.trim().toUpperCase()
            : "";

        if (!code) {

            showCouponMessage(
                "Please enter a coupon code.",
                "error"
            );

            return;

        }

        if (cart.length === 0) {

            showCouponMessage(
                "Add a product before applying a coupon.",
                "error"
            );

            return;

        }

        if (!Object.prototype.hasOwnProperty.call(coupons, code)) {

            showCouponMessage(
                "Invalid coupon code. Please try again.",
                "error"
            );

            return;

        }

        appliedCoupon = code;
        saveCoupon();

        showCouponMessage(
            `${code} applied successfully! You saved ${coupons[code]}%.`,
            "success"
        );

        updateSummary();

    }

    if (couponButton) {
        couponButton.addEventListener("click", applyCoupon);
    }

    if (couponInput) {

        couponInput.addEventListener("keydown", event => {

            if (event.key === "Enter") {
                event.preventDefault();
                applyCoupon();
            }

        });

    }


    /* =====================================================
       13. GLOBAL CART API
    ===================================================== */

    window.ZenithCart = {

        addItem(product) {

            const normalized = normalizeItem({
                ...product,
                quantity: 1
            });

            if (!normalized) {
                console.error("Invalid product supplied to cart.");
                return false;
            }

            const existingItem = cart.find(
                item => String(item.id) === normalized.id
            );

            if (existingItem) {

                if (existingItem.quantity >= MAX_QUANTITY) {
                    return false;
                }

                existingItem.quantity++;

            } else {

                cart.push(normalized);

            }

            if (!saveCart()) {
                cart = loadCart();
                return false;
            }

            renderCart();

            return true;

        },

        getItems() {
            return getItems();
        },

        getCount() {
            return getCount();
        },

        getSubtotal() {
            return calculateSubtotal();
        },

        getDiscount() {
            return calculateDiscount();
        },

        getTotal() {
            return calculateTotal();
        },

        clear() {

            cart = [];
            appliedCoupon = null;

            saveCoupon();
            saveCart();
            renderCart();

            return true;

        }

    };


    /* =====================================================
       14. CROSS-TAB SYNCHRONIZATION
    ===================================================== */

    window.addEventListener("storage", event => {

        if (event.key === CART_KEY) {

            cart = loadCart();

            if (cart.length === 0) {
                appliedCoupon = null;
                saveCoupon();
            }

            renderCart();

        }

        if (event.key === COUPON_KEY) {

            appliedCoupon = loadCoupon();
            updateSummary();

        }

    });


    /* =====================================================
       15. INITIALIZATION
    ===================================================== */

    if (cart.length === 0 && appliedCoupon) {
        appliedCoupon = null;
        saveCoupon();
    }

    if (couponInput && appliedCoupon) {
        couponInput.value = appliedCoupon;
    }

    renderCart();

});
