
/* =====================================================
   ZENITH MOBILES
   PREMIUM CHECKOUT SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const checkoutForm = document.querySelector("#checkoutForm");

    if (!checkoutForm) return;

    const cart = window.ZenithCart;

    const orderItems = document.querySelector("#checkoutItems");
    const subtotalElement = document.querySelector("#checkoutSubtotal");
    const discountElement = document.querySelector("#checkoutDiscount");
    const totalElement = document.querySelector("#checkoutTotal");
    const deliveryElement = document.querySelector("#checkoutDelivery");
    const placeOrderButton = document.querySelector("#placeOrderButton");
    const paymentMethods = document.querySelectorAll(
        'input[name="paymentMethod"]'
    );
    const paymentInfo = document.querySelector("#paymentInformation");

    const CART_KEY = "zenithMobilesCart";
    const STORAGE_KEY = "zenithLastOrder";

    let selectedPayment = "cod";
    let isSubmitting = false;

    /* ==========================================
       SAFE HTML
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

    /* ==========================================
       IMAGE PATH
    ========================================== */

    function getImagePath(image) {

        if (!image) {
            return "../assets/images/placeholder.png";
        }

        if (
            /^(https?:\/\/|data:|blob:)/i.test(image) ||
            image.startsWith("../") ||
            image.startsWith("/")
        ) {
            return image;
        }

        return image.replace(/^assets\//, "../assets/");

    }

    /* ==========================================
       PRICE FORMATTER
    ========================================== */

    function formatPrice(price) {

        return "₹" + Number(price || 0).toLocaleString("en-IN");

    }

    /* ==========================================
       GET CART ITEMS
    ========================================== */

    function getCartItems() {

        if (cart && typeof cart.getItems === "function") {

            const items = cart.getItems();

            return Array.isArray(items) ? items : [];

        }

        try {

            const storedItems = JSON.parse(
                localStorage.getItem(CART_KEY) || "[]"
            );

            return Array.isArray(storedItems) ? storedItems : [];

        } catch (error) {

            console.error("Unable to read cart:", error);

            return [];

        }

    }

    /* ==========================================
       CALCULATE ORDER
    ========================================== */

    function calculateOrder() {

        const items = getCartItems();

        const subtotal = items.reduce((total, item) => {

            const price = Number(item.price) || 0;
            const quantity = Math.max(1, Number(item.quantity) || 1);

            return total + (price * quantity);

        }, 0);

        const discount = 0;
        const delivery = subtotal >= 50000 ? 0 : 99;
        const total = subtotal - discount + delivery;

        return {
            items,
            subtotal,
            discount,
            delivery,
            total
        };

    }

    /* ==========================================
       RENDER ORDER ITEMS
    ========================================== */

    function renderOrderItems() {

        if (!orderItems) return;

        const order = calculateOrder();

        if (!order.items.length) {

            orderItems.innerHTML = `
                <div class="checkout-empty">
                    <span>🛒</span>
                    <h3>Your cart is empty</h3>
                    <p>Add a product before proceeding.</p>
                    <a href="products.html">Explore Products</a>
                </div>
            `;

            if (placeOrderButton) {
                placeOrderButton.disabled = true;
            }

            if (subtotalElement) {
                subtotalElement.textContent = formatPrice(0);
            }

            if (discountElement) {
                discountElement.textContent = formatPrice(0);
            }

            if (deliveryElement) {
                deliveryElement.textContent = formatPrice(0);
            }

            if (totalElement) {
                totalElement.textContent = formatPrice(0);
            }

            return;

        }

        orderItems.innerHTML = order.items.map(item => {

            const name = escapeHTML(item.name || "Mobile Phone");
            const image = escapeHTML(getImagePath(item.image));
            const quantity = Math.max(1, Number(item.quantity) || 1);
            const price = Number(item.price) || 0;

            return `
                <div class="checkout-product">

                    <img
                        src="${image}"
                        alt="${name}"
                        loading="lazy"
                        onerror="this.onerror=null;this.src='../assets/images/placeholder.png';"
                    >

                    <div class="checkout-product-info">

                        <h4>${name}</h4>

                        <p>Quantity: ${quantity}</p>

                        <strong>
                            ${formatPrice(price * quantity)}
                        </strong>

                    </div>

                </div>
            `;

        }).join("");

        if (subtotalElement) {
            subtotalElement.textContent = formatPrice(order.subtotal);
        }

        if (discountElement) {
            discountElement.textContent = formatPrice(order.discount);
        }

        if (deliveryElement) {

            deliveryElement.textContent =
                order.delivery === 0
                    ? "FREE"
                    : formatPrice(order.delivery);

        }

        if (totalElement) {
            totalElement.textContent = formatPrice(order.total);
        }

        if (placeOrderButton) {
            placeOrderButton.disabled = false;
        }

    }

    /* ==========================================
       PAYMENT METHOD
    ========================================== */

    function updatePaymentMethod(method) {

        if (!method) return;

        selectedPayment = method.value;

        document.querySelectorAll(".payment-option").forEach(option => {
            option.classList.remove("selected");
        });

        method.closest(".payment-option")?.classList.add("selected");

        if (paymentInfo) {

            paymentInfo.textContent =
                selectedPayment === "cod"
                    ? "Pay when your order is delivered."
                    : "Online payment is currently a demo option. No payment will be collected.";

        }

    }

    paymentMethods.forEach(method => {

        method.addEventListener("change", () => {

            if (method.checked) {
                updatePaymentMethod(method);
            }

        });

    });

    const initiallySelected = Array.from(paymentMethods)
        .find(method => method.checked);

    if (initiallySelected) {

        updatePaymentMethod(initiallySelected);

    } else if (paymentMethods.length) {

        paymentMethods[0].checked = true;
        updatePaymentMethod(paymentMethods[0]);

    }

    /* ==========================================
       FORM VALIDATION
    ========================================== */

    function validateField(field) {

        const value = field.value.trim();

        let valid = true;

        if (field.required && !value) {
            valid = false;
        }

        if (
            field.type === "email" &&
            value &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
        ) {
            valid = false;
        }

        if (
            field.name === "phone" &&
            value &&
            !/^[6-9]\d{9}$/.test(value)
        ) {
            valid = false;
        }

        if (
            field.name === "pincode" &&
            value &&
            !/^\d{6}$/.test(value)
        ) {
            valid = false;
        }

        if (
            field.name === "fullName" &&
            value &&
            value.length < 3
        ) {
            valid = false;
        }

        field.classList.toggle("invalid", !valid);

        field.setAttribute(
            "aria-invalid",
            valid ? "false" : "true"
        );

        return valid;

    }

    const formFields = checkoutForm.querySelectorAll(
        "input[required], textarea[required], select[required]"
    );

    formFields.forEach(field => {

        field.addEventListener("blur", () => {
            validateField(field);
        });

        field.addEventListener("input", () => {

            if (field.classList.contains("invalid")) {
                validateField(field);
            }

        });

        field.addEventListener("change", () => {

            if (field.classList.contains("invalid")) {
                validateField(field);
            }

        });

    });

    /* ==========================================
       ORDER ID GENERATOR
    ========================================== */

    function generateOrderId() {

        const random = Math.floor(
            100000 + Math.random() * 900000
        );

        return "ZNM-" + random;

    }

    /* ==========================================
       NOTIFICATION
    ========================================== */

    function showMessage(message, type = "success") {

        let notification = document.querySelector(
            "#checkoutNotification"
        );

        if (!notification) {

            notification = document.createElement("div");

            notification.id = "checkoutNotification";
            notification.className = "checkout-notification";

            document.body.appendChild(notification);

        }

        notification.textContent = message;

        notification.className =
            `checkout-notification ${type} show`;

        notification.setAttribute("role", "alert");

        window.setTimeout(() => {
            notification.classList.remove("show");
        }, 3500);

    }

    /* ==========================================
       PLACE ORDER
    ========================================== */

    checkoutForm.addEventListener("submit", event => {

        event.preventDefault();

        if (isSubmitting) return;

        const items = getCartItems();

        if (!items.length) {

            showMessage("Your cart is empty.", "error");

            renderOrderItems();

            return;

        }

        let isValid = true;

        formFields.forEach(field => {

            if (!validateField(field)) {
                isValid = false;
            }

        });

        if (!isValid) {

            showMessage(
                "Please check your delivery details.",
                "error"
            );

            checkoutForm.querySelector(".invalid")?.focus();

            return;

        }

        const selectedMethod = Array.from(paymentMethods)
            .find(method => method.checked);

        if (!selectedMethod) {

            showMessage(
                "Please select a payment method.",
                "error"
            );

            return;

        }

        selectedPayment = selectedMethod.value;

        const order = calculateOrder();

        const formData = new FormData(checkoutForm);

        const customer = Object.fromEntries(formData.entries());

        const orderDetails = {

            orderId: generateOrderId(),

            customer,

            items: order.items,

            subtotal: order.subtotal,

            discount: order.discount,

            delivery: order.delivery,

            total: order.total,

            paymentMethod: selectedPayment,

            orderDate: new Date().toISOString(),

            status: "Order placed"

        };

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(orderDetails)
            );

            if (cart && typeof cart.clear === "function") {

                cart.clear();

            } else {

                localStorage.removeItem(CART_KEY);

            }

        } catch (error) {

            console.error("Order saving failed:", error);

            showMessage(
                "Unable to save your order. Please try again.",
                "error"
            );

            return;

        }

        isSubmitting = true;

        if (placeOrderButton) {

            placeOrderButton.disabled = true;
            placeOrderButton.textContent = "Processing Order...";

        }

        showMessage("Order details saved successfully!");

        window.setTimeout(() => {

            window.location.href =
                `order-success.html?id=${encodeURIComponent(orderDetails.orderId)}`;

        }, 1000);

    });

    /* ==========================================
       INITIALIZE CHECKOUT
    ========================================== */

    renderOrderItems();

    window.ZenithCheckout = {

        getOrder: calculateOrder,

        refresh: renderOrderItems,

        getSelectedPayment: () => selectedPayment

    };

});
