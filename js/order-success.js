
/* =====================================================
   ZENITH MOBILES
   PREMIUM ORDER SUCCESS SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const orderIdElement = document.querySelector("#successOrderId");
    const orderDateElement = document.querySelector("#successOrderDate");
    const orderTotalElement = document.querySelector("#successOrderTotal");
    const orderItemsElement = document.querySelector("#successOrderItems");
    const customerNameElement = document.querySelector("#successCustomerName");
    const customerAddressElement = document.querySelector("#successAddress");
    const paymentElement = document.querySelector("#successPayment");

    const printButton = document.querySelector("#printOrder");
    const continueButton = document.querySelector("#continueShopping");
    const successContent = document.querySelector("#orderSuccessContent");

    const STORAGE_KEY = "zenithLastOrder";

    /* ==========================================
       SAFE HTML
    ========================================== */

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);

    }

    /* ==========================================
       GET ORDER DETAILS
    ========================================== */

    function getOrder() {

        try {

            const order = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "null"
            );

            if (
                !order ||
                typeof order !== "object" ||
                !order.orderId ||
                !Array.isArray(order.items)
            ) {
                return null;
            }

            return order;

        } catch (error) {

            console.error("Unable to load order:", error);

            return null;

        }

    }

    const order = getOrder();

    /* ==========================================
       FORMAT PRICE
    ========================================== */

    function formatPrice(price) {

        const amount = Number(price);

        if (!Number.isFinite(amount)) {
            return "₹0";
        }

        return "₹" + amount.toLocaleString("en-IN");

    }

    /* ==========================================
       FORMAT DATE
    ========================================== */

    function formatDate(date) {

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Date unavailable";
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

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
       DISPLAY MISSING ORDER
    ========================================== */

    function showMissingOrder() {

        if (successContent) {

            successContent.innerHTML = `
                <div class="order-missing">

                    <div class="missing-icon">!</div>

                    <h2>Order Details Unavailable</h2>

                    <p>
                        We couldn't find your recent order details
                        in this browser.
                    </p>

                    <a href="products.html">
                        Explore Products →
                    </a>

                </div>
            `;

        }

        if (printButton) {
            printButton.disabled = true;
        }

    }

    if (!order) {

        showMissingOrder();

        return;

    }

    /* ==========================================
       DISPLAY ORDER ID
    ========================================== */

    if (orderIdElement) {

        orderIdElement.textContent = order.orderId;

    }

    /* ==========================================
       DISPLAY ORDER DATE
    ========================================== */

    if (orderDateElement) {

        orderDateElement.textContent = formatDate(order.orderDate);

    }

    /* ==========================================
       DISPLAY ORDER TOTAL
    ========================================== */

    if (orderTotalElement) {

        orderTotalElement.textContent = formatPrice(order.total);

    }

    /* ==========================================
       CUSTOMER DETAILS
    ========================================== */

    const customer = order.customer || {};

    if (customerNameElement) {

        customerNameElement.textContent =
            customer.fullName || "Customer";

    }

    if (customerAddressElement) {

        const address = [
            customer.address,
            customer.city,
            customer.state,
            customer.pincode
        ].filter(value => String(value || "").trim());

        customerAddressElement.textContent =
            address.join(", ") || "Address unavailable";

    }

    /* ==========================================
       PAYMENT METHOD
    ========================================== */

    if (paymentElement) {

        paymentElement.textContent =
            order.paymentMethod === "cod"
                ? "Cash on Delivery"
                : "Online Payment (Demo)";

    }

    /* ==========================================
       DISPLAY ORDER PRODUCTS
    ========================================== */

    if (orderItemsElement) {

        if (!order.items.length) {

            orderItemsElement.innerHTML = `
                <p class="order-empty">
                    No product details available.
                </p>
            `;

        } else {

            orderItemsElement.innerHTML = order.items.map(item => {

                const name = escapeHTML(
                    item.name || "Mobile Phone"
                );

                const image = escapeHTML(
                    getImagePath(item.image)
                );

                const quantity = Math.max(
                    1,
                    Number(item.quantity) || 1
                );

                const price = Number(item.price) || 0;

                return `
                    <div class="success-product">

                        <img
                            src="${image}"
                            alt="${name}"
                            loading="lazy"
                            onerror="this.onerror=null;this.src='../assets/images/placeholder.png';"
                        >

                        <div class="success-product-info">

                            <h4>${name}</h4>

                            <p>Quantity: ${quantity}</p>

                            <strong>
                                ${formatPrice(price * quantity)}
                            </strong>

                        </div>

                    </div>
                `;

            }).join("");

        }

    }

    /* ==========================================
       PRINT ORDER
    ========================================== */

    if (printButton) {

        printButton.addEventListener("click", () => {

            window.print();

        });

    }

    /* ==========================================
       CONTINUE SHOPPING
    ========================================== */

    if (continueButton) {

        continueButton.addEventListener("click", () => {

            window.location.href = "products.html";

        });

    }

    /* ==========================================
       CONFETTI ANIMATION
    ========================================== */

    function createConfetti() {

        const container = document.querySelector(
            "#confettiContainer"
        );

        if (!container) return;

        container.innerHTML = "";

        const symbols = ["✦", "✧", "●", "◆"];

        const fragment = document.createDocumentFragment();

        for (let i = 0; i < 35; i++) {

            const particle = document.createElement("span");

            particle.className = "confetti-particle";

            particle.textContent =
                symbols[Math.floor(Math.random() * symbols.length)];

            particle.style.left =
                Math.random() * 100 + "%";

            particle.style.animationDelay =
                Math.random() * 2 + "s";

            particle.style.animationDuration =
                2 + Math.random() * 3 + "s";

            fragment.appendChild(particle);

        }

        container.appendChild(fragment);

        window.setTimeout(() => {

            container.innerHTML = "";

        }, 6000);

    }

    createConfetti();

    /* ==========================================
       PUBLIC ORDER API
    ========================================== */

    window.ZenithOrderSuccess = {

        getOrder,

        formatPrice,

        formatDate,

        print: () => window.print()

    };

});
