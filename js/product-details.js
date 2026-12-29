/* =========================================================
   ZENITH MOBILES
   PRODUCT DETAILS SYSTEM
   FILE: js/product-details.js
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    /* =====================================================
       01. PRODUCT DATABASE
    ===================================================== */

    const products = {

        "iphone-16-pro": {
            id: "iphone-16-pro",
            name: "iPhone 16 Pro",
            brand: "Apple",
            price: 119900,
            originalPrice: 129900,
            rating: 4.9,
            reviews: 245,
            description: "Experience powerful performance with the Apple iPhone 16 Pro.",
            image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=700&h=800&fit=contain",
            colors: ["Natural Titanium", "Desert Titanium", "Black Titanium"],
            storage: [
                { name: "128GB", price: 119900 },
                { name: "256GB", price: 129900 },
                { name: "512GB", price: 149900 }
            ],
            specifications: {
                "Display": "6.3-inch Super Retina XDR",
                "Processor": "Apple A18 Pro",
                "Camera": "48MP Main Camera",
                "Battery": "Built-in rechargeable battery",
                "Operating System": "iOS",
                "Connectivity": "5G, Wi-Fi, Bluetooth"
            }
        },

        "samsung-s25-ultra": {
            id: "samsung-s25-ultra",
            name: "Samsung Galaxy S25 Ultra",
            brand: "Samsung",
            price: 129999,
            originalPrice: 139999,
            rating: 4.9,
            reviews: 198,
            description: "Discover premium Galaxy performance with advanced AI features.",
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700&h=800&fit=contain",
            colors: ["Titanium Black", "Titanium Silver", "Titanium Gray"],
            storage: [
                { name: "256GB", price: 129999 },
                { name: "512GB", price: 139999 },
                { name: "1TB", price: 159999 }
            ],
            specifications: {
                "Display": "6.9-inch Dynamic AMOLED",
                "Processor": "Snapdragon 8 Elite",
                "Camera": "200MP Main Camera",
                "Battery": "5000mAh",
                "Operating System": "Android",
                "Connectivity": "5G, Wi-Fi, Bluetooth"
            }
        },

        "iphone-16": {
            id: "iphone-16",
            name: "iPhone 16",
            brand: "Apple",
            price: 79900,
            originalPrice: 89900,
            rating: 4.8,
            reviews: 176,
            description: "Enjoy smooth performance and an excellent everyday smartphone experience.",
            image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=700&h=800&fit=contain",
            colors: ["Black", "White", "Pink", "Teal"],
            storage: [
                { name: "128GB", price: 79900 },
                { name: "256GB", price: 89900 },
                { name: "512GB", price: 109900 }
            ],
            specifications: {
                "Display": "6.1-inch Super Retina XDR",
                "Processor": "Apple A18",
                "Camera": "48MP Main Camera",
                "Battery": "Built-in rechargeable battery",
                "Operating System": "iOS",
                "Connectivity": "5G, Wi-Fi, Bluetooth"
            }
        },

        "oneplus-13": {
            id: "oneplus-13",
            name: "OnePlus 13",
            brand: "OnePlus",
            price: 69999,
            originalPrice: 74999,
            rating: 4.8,
            reviews: 154,
            description: "Experience flagship speed with powerful performance and premium design.",
            image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700&h=800&fit=contain",
            colors: ["Black Eclipse", "Arctic Dawn", "Midnight Ocean"],
            storage: [
                { name: "256GB", price: 69999 },
                { name: "512GB", price: 76999 }
            ],
            specifications: {
                "Display": "6.82-inch AMOLED",
                "Processor": "Snapdragon 8 Elite",
                "Camera": "50MP Triple Camera",
                "Battery": "6000mAh",
                "Operating System": "OxygenOS",
                "Connectivity": "5G, Wi-Fi, Bluetooth"
            }
        },

        "google-pixel-9-pro": {
            id: "google-pixel-9-pro",
            name: "Google Pixel 9 Pro",
            brand: "Google",
            price: 109999,
            originalPrice: 119999,
            rating: 4.7,
            reviews: 121,
            description: "Capture beautiful photos and enjoy Google's intelligent smartphone features.",
            image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&h=800&fit=contain",
            colors: ["Obsidian", "Porcelain", "Hazel"],
            storage: [
                { name: "128GB", price: 109999 },
                { name: "256GB", price: 119999 },
                { name: "512GB", price: 129999 }
            ],
            specifications: {
                "Display": "6.3-inch LTPO OLED",
                "Processor": "Google Tensor G4",
                "Camera": "50MP Triple Camera",
                "Battery": "4700mAh",
                "Operating System": "Android",
                "Connectivity": "5G, Wi-Fi, Bluetooth"
            }
        },

        "samsung-s24": {
            id: "samsung-s24",
            name: "Samsung Galaxy S24",
            brand: "Samsung",
            price: 64999,
            originalPrice: 74999,
            rating: 4.7,
            reviews: 143,
            description: "Enjoy a premium Galaxy experience in a compact and powerful design.",
            image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=700&h=800&fit=contain",
            colors: ["Onyx Black", "Marble Gray", "Cobalt Violet"],
            storage: [
                { name: "128GB", price: 64999 },
                { name: "256GB", price: 69999 }
            ],
            specifications: {
                "Display": "6.2-inch Dynamic AMOLED",
                "Processor": "Exynos 2400",
                "Camera": "50MP Triple Camera",
                "Battery": "4000mAh",
                "Operating System": "Android",
                "Connectivity": "5G, Wi-Fi, Bluetooth"
            }
        },

        "oneplus-12": {
            id: "oneplus-12",
            name: "OnePlus 12",
            brand: "OnePlus",
            price: 59999,
            originalPrice: 64999,
            rating: 4.7,
            reviews: 112,
            description: "Get fast performance, immersive visuals and reliable everyday usability.",
            image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=700&h=800&fit=contain",
            colors: ["Silky Black", "Flowy Emerald"],
            storage: [
                { name: "256GB", price: 59999 },
                { name: "512GB", price: 64999 }
            ],
            specifications: {
                "Display": "6.82-inch AMOLED",
                "Processor": "Snapdragon 8 Gen 3",
                "Camera": "50MP Triple Camera",
                "Battery": "5400mAh",
                "Operating System": "OxygenOS",
                "Connectivity": "5G, Wi-Fi, Bluetooth"
            }
        },

        "pixel-8": {
            id: "pixel-8",
            name: "Google Pixel 8",
            brand: "Google",
            price: 49999,
            originalPrice: 55999,
            rating: 4.6,
            reviews: 98,
            description: "Enjoy Google's smart features and excellent everyday photography.",
            image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=700&h=800&fit=contain",
            colors: ["Obsidian", "Hazel", "Rose"],
            storage: [
                { name: "128GB", price: 49999 },
                { name: "256GB", price: 55999 }
            ],
            specifications: {
                "Display": "6.2-inch OLED",
                "Processor": "Google Tensor G3",
                "Camera": "50MP Main Camera",
                "Battery": "4575mAh",
                "Operating System": "Android",
                "Connectivity": "5G, Wi-Fi, Bluetooth"
            }
        }

    };


    /* =====================================================
       02. DOM ELEMENTS
    ===================================================== */

    const elements = {
        title: document.getElementById("detailProductTitle"),
        brand: document.getElementById("detailProductBrand"),
        price: document.getElementById("detailProductPrice"),
        originalPrice: document.getElementById("detailOriginalPrice"),
        description: document.getElementById("detailDescription"),
        rating: document.getElementById("detailRating"),
        reviews: document.getElementById("detailReviews"),
        mainImage: document.getElementById("mainProductImage"),
        thumbnails: document.getElementById("productThumbnails"),
        colors: document.getElementById("productColors"),
        storage: document.getElementById("productStorage"),
        quantity: document.getElementById("productQuantity"),
        addToCart: document.getElementById("detailAddToCart"),
        buyNow: document.getElementById("buyNowButton"),
        wishlist: document.getElementById("detailWishlist"),
        specifications: document.getElementById("productSpecifications"),
        selectedColorName: document.getElementById("selectedColorName")
    };


    /* =====================================================
       03. GET PRODUCT FROM URL
    ===================================================== */

    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");

    const product = products[productId];

    if (!product) {
        const container = document.querySelector(".product-details-container");

        if (container) {
            container.innerHTML = `
                <div class="product-not-found">
                    <h2>Product Not Found</h2>
                    <p>The requested product is unavailable.</p>
                    <a href="products.html">Back to Products</a>
                </div>
            `;
        }

        return;
    }


    /* =====================================================
       04. SELECTED OPTIONS
    ===================================================== */

    let selectedColor = product.colors[0];
    let selectedStorage = product.storage[0];
    let quantity = 1;


    /* =====================================================
       05. PRICE FORMATTER
    ===================================================== */

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(price);
    };


    /* =====================================================
       06. PRODUCT INFORMATION
    ===================================================== */

    function renderProductInformation() {

        if (elements.title) {
            elements.title.textContent = product.name;
        }

        if (elements.brand) {
            elements.brand.textContent = product.brand;
        }

        if (elements.description) {
            elements.description.textContent = product.description;
        }

        if (elements.rating) {
            elements.rating.textContent = product.rating;
        }

        if (elements.reviews) {
            elements.reviews.textContent = `(${product.reviews} Reviews)`;
        }

        updatePrice();
    }


    /* =====================================================
       07. UPDATE PRICE
    ===================================================== */

    function updatePrice() {

        const currentPrice = selectedStorage.price;

        const originalPrice = Math.round(
            currentPrice * (product.originalPrice / product.price)
        );

        if (elements.price) {
            elements.price.textContent = formatPrice(currentPrice);
        }

        if (elements.originalPrice) {
            elements.originalPrice.textContent = formatPrice(originalPrice);
        }
    }


    /* =====================================================
       08. PRODUCT IMAGE GALLERY
    ===================================================== */

    function renderGallery() {

        if (elements.mainImage) {
            elements.mainImage.src = product.image;
            elements.mainImage.alt = product.name;

            elements.mainImage.onerror = function () {
                this.onerror = null;
                this.src = "https://placehold.co/600x700/f5f5f7/333333?text=Phone+Image";
            };
        }

        if (elements.thumbnails) {

            elements.thumbnails.innerHTML = "";

            const thumbnail = document.createElement("button");

            thumbnail.type = "button";
            thumbnail.className = "product-thumbnail active";
            thumbnail.setAttribute("aria-label", "View product image");

            const image = document.createElement("img");

            image.src = product.image;
            image.alt = product.name;

            image.onerror = function () {
                this.onerror = null;
                this.src = "https://placehold.co/100x100/f5f5f7/333333?text=Phone";
            };

            thumbnail.appendChild(image);

            thumbnail.addEventListener("click", () => {

                if (elements.mainImage) {
                    elements.mainImage.src = product.image;
                }

                elements.thumbnails
                    .querySelectorAll(".product-thumbnail")
                    .forEach(item => item.classList.remove("active"));

                thumbnail.classList.add("active");
            });

            elements.thumbnails.appendChild(thumbnail);
        }
    }


    /* =====================================================
       09. COLOR OPTIONS
    ===================================================== */

    function renderColors() {

        if (!elements.colors) return;

        elements.colors.classList.add("details-color-options");
        elements.colors.innerHTML = "";

        product.colors.forEach((color, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "details-color-option";

            button.textContent = color;
            button.setAttribute("aria-label", color);
            button.setAttribute("aria-pressed", index === 0 ? "true" : "false");

            if (index === 0) {
                button.classList.add("active");
            }

            button.addEventListener("click", () => {

                selectedColor = color;

                elements.colors
                    .querySelectorAll(".details-color-option")
                    .forEach(option => {
                        option.classList.remove("active");
                        option.setAttribute("aria-pressed", "false");
                    });

                button.classList.add("active");
                button.setAttribute("aria-pressed", "true");

                if (elements.selectedColorName) {
                    elements.selectedColorName.textContent = color;
                }
            });

            elements.colors.appendChild(button);
        });

        if (elements.selectedColorName) {
            elements.selectedColorName.textContent = selectedColor;
        }
    }


    /* =====================================================
       10. STORAGE OPTIONS
    ===================================================== */

    function renderStorage() {

        if (!elements.storage) return;

        elements.storage.innerHTML = "";

        product.storage.forEach((storage, index) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "storage-option";

            if (index === 0) {
                button.classList.add("active");
            }

            const name = document.createElement("strong");
            name.textContent = storage.name;

            const price = document.createElement("small");
            price.textContent = formatPrice(storage.price);

            button.appendChild(name);
            button.appendChild(price);

            button.addEventListener("click", () => {

                selectedStorage = storage;

                elements.storage
                    .querySelectorAll(".storage-option")
                    .forEach(option => option.classList.remove("active"));

                button.classList.add("active");

                updatePrice();
            });

            elements.storage.appendChild(button);
        });
    }


    /* =====================================================
       11. QUANTITY CONTROLS
    ===================================================== */

    function updateQuantity() {

        quantity = Math.max(1, Math.min(10, quantity));

        if (elements.quantity) {
            elements.quantity.value = quantity;
            elements.quantity.textContent = quantity;
        }
    }

    const decreaseButton = document.getElementById("decreaseQuantity");
    const increaseButton = document.getElementById("increaseQuantity");

    if (decreaseButton) {
        decreaseButton.addEventListener("click", () => {
            quantity--;
            updateQuantity();
        });
    }

    if (increaseButton) {
        increaseButton.addEventListener("click", () => {
            quantity++;
            updateQuantity();
        });
    }

    if (elements.quantity && elements.quantity.tagName === "INPUT") {

        elements.quantity.addEventListener("change", () => {

            const enteredQuantity = parseInt(elements.quantity.value, 10);

            quantity = Number.isNaN(enteredQuantity)
                ? 1
                : enteredQuantity;

            updateQuantity();
        });
    }


    /* =====================================================
       12. PRODUCT SPECIFICATIONS
    ===================================================== */

    function renderSpecifications() {

        if (!elements.specifications) return;

        elements.specifications.innerHTML = "";

        const wrapper = document.createElement("div");
        wrapper.className = "specifications-table-wrapper";

        const table = document.createElement("table");
        table.className = "specifications-table";

        const tbody = document.createElement("tbody");

        Object.entries(product.specifications).forEach(([key, value]) => {

            const row = document.createElement("tr");

            const heading = document.createElement("th");
            heading.textContent = key;

            const data = document.createElement("td");
            data.textContent = value;

            row.appendChild(heading);
            row.appendChild(data);

            tbody.appendChild(row);
        });

        table.appendChild(tbody);
        wrapper.appendChild(table);

        elements.specifications.appendChild(wrapper);
    }


    /* =====================================================
       13. WISHLIST
    ===================================================== */

    const WISHLIST_KEY = "zenithWishlist";

    function getWishlist() {

        try {
            const wishlist = JSON.parse(
                localStorage.getItem(WISHLIST_KEY) || "[]"
            );

            return Array.isArray(wishlist) ? wishlist : [];

        } catch (error) {
            console.error("Wishlist loading error:", error);
            return [];
        }
    }

    function updateWishlistButton() {

        if (!elements.wishlist) return;

        const wishlist = getWishlist();

        const isAdded = wishlist.some(item => {
            return typeof item === "string"
                ? item === product.id
                : item.id === product.id;
        });

        elements.wishlist.classList.toggle("active", isAdded);
        elements.wishlist.setAttribute("aria-pressed", String(isAdded));
    }

    if (elements.wishlist) {

        updateWishlistButton();

        elements.wishlist.addEventListener("click", () => {

            const wishlist = getWishlist();

            const index = wishlist.findIndex(item => {
                return typeof item === "string"
                    ? item === product.id
                    : item.id === product.id;
            });

            if (index === -1) {
                wishlist.push(product);
            } else {
                wishlist.splice(index, 1);
            }

            localStorage.setItem(
                WISHLIST_KEY,
                JSON.stringify(wishlist)
            );

            updateWishlistButton();
        });
    }


    /* =====================================================
       14. ADD TO CART
    ===================================================== */

    function addProductToCart() {

        const cart = window.ZenithCart;

        if (!cart || typeof cart.addItem !== "function") {
            alert("Cart system is unavailable. Please check cart.js.");
            return false;
        }

        const cartProduct = {
            ...product,
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: selectedStorage.price,
            image: product.image,
            quantity: quantity,
            color: selectedColor,
            storage: selectedStorage.name
        };

        try {

            cart.addItem(cartProduct, quantity);

            return true;

        } catch (error) {

            console.error("Add to cart error:", error);

            alert("Unable to add this product to cart.");

            return false;
        }
    }

    if (elements.addToCart) {

        elements.addToCart.addEventListener("click", () => {

            if (addProductToCart()) {
                alert("Product added to cart successfully!");
            }
        });
    }


    /* =====================================================
       15. BUY NOW
    ===================================================== */

    if (elements.buyNow) {

        elements.buyNow.addEventListener("click", () => {

            if (addProductToCart()) {
                window.location.href = "cart.html";
            }
        });
    }


    /* =====================================================
       16. INITIALIZE PRODUCT PAGE
    ===================================================== */

    renderProductInformation();
    renderGallery();
    renderColors();
    renderStorage();
    renderSpecifications();
    updateQuantity();
    updateWishlistButton();

});