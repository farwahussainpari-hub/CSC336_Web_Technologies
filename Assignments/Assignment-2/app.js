const CART_STORAGE_KEY = "shopOnlineCart";
let cartItems = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
let productsCatalog = [];

if (!Array.isArray(cartItems)) {
    console.error("Saved cart data is invalid.");
    cartItems = [];
}

function saveCart() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    updateCartCount();
}

function updateCartCount() {
    const count = cartItems.reduce((total, item) => total + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach((element) => {
        element.textContent = count;
    });
}

function formatPrice(price) {
    return `Rs. ${price.toLocaleString("en-IN")}`;
}

function addToCart(productId, quantity) {
    const existingItem = cartItems.find((item) => item.id === productId);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cartItems.push({ id: productId, quantity });
    }

    saveCart();
}

function createProductCard(product) {
    const column = document.createElement("div");
    column.className = "col-12 col-sm-6 col-lg-3";

    const card = document.createElement("article");
    card.className = "product-card h-100";

    const imageLink = document.createElement("a");
    imageLink.className = "product-image-link";
    imageLink.href = `product.html?id=${encodeURIComponent(product.id)}`;

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.imageAlt;
    image.className = "product-image";
    imageLink.append(image);

    const info = document.createElement("div");
    info.className = "product-info";

    const title = document.createElement("h3");
    const titleLink = document.createElement("a");
    titleLink.href = imageLink.href;
    titleLink.textContent = product.name;
    title.append(titleLink);

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = formatPrice(product.price);

    const viewLink = document.createElement("a");
    viewLink.className = "btn shop-button w-100 mb-2";
    viewLink.href = imageLink.href;
    viewLink.textContent = "View Product";

    const addButton = document.createElement("button");
    addButton.type = "button";
    addButton.className = "btn shop-button w-100";
    addButton.dataset.addToCart = product.id;
    addButton.textContent = "Add to Cart";

    info.append(title, description, price, viewLink, addButton);
    card.append(imageLink, info);
    column.append(card);
    return column;
}

function renderProducts(products) {
    const grid = document.getElementById("product-grid");
    if (!grid) return;

    products.map(createProductCard).forEach((card) => grid.append(card));
    document.getElementById("products-status").textContent = "";
}

function renderProductDetail(products) {
    const image = document.getElementById("detail-image");
    if (!image) return;

    const productId = new URLSearchParams(window.location.search).get("id") || "headphones";
    const product = products.find((item) => item.id === productId);
    const status = document.getElementById("detail-status");

    if (!product) {
        document.getElementById("detail-title").textContent = "Product not found";
        status.textContent = "This product is not available.";
        return;
    }

    document.title = `ShopOnline | ${product.name}`;
    document.getElementById("product-breadcrumb").textContent = product.name;
    document.getElementById("detail-title").textContent = product.name;
    document.getElementById("detail-price").textContent = formatPrice(product.price);
    document.getElementById("detail-description").textContent = product.description;
    image.src = product.image;
    image.alt = product.imageAlt;

    const addButton = document.getElementById("detail-add");
    addButton.disabled = false;
    addButton.addEventListener("click", () => {
        const quantity = Number(document.getElementById("quantity").value);
        if (!Number.isInteger(quantity) || quantity < 1) {
            status.textContent = "Please enter a quantity of at least 1.";
            return;
        }

        addToCart(product.id, quantity);
        status.textContent = `${quantity} ${product.name} added to your cart.`;
    });
}

function renderCart(products) {
    const list = document.getElementById("cart-items");
    if (!list) return;

    const validProducts = cartItems
        .map((item) => ({
            product: products.find((product) => product.id === item.id),
            quantity: item.quantity
        }))
        .filter((item) => item.product && Number.isInteger(item.quantity) && item.quantity > 0);

    if (validProducts.length !== cartItems.length) {
        cartItems = validProducts.map((item) => ({
            id: item.product.id,
            quantity: item.quantity
        }));
        saveCart();
    }

    list.replaceChildren();

    if (validProducts.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.className = "text-muted";
        emptyMessage.textContent = "Your cart is empty.";
        list.append(emptyMessage);
    } else {
        validProducts.map(({ product, quantity }) => {
            const row = document.createElement("article");
            row.className = "cart-item";
            row.dataset.productId = product.id;

            const image = document.createElement("img");
            image.src = product.image;
            image.alt = product.imageAlt;
            image.className = "cart-item-image";

            const details = document.createElement("div");
            details.className = "cart-item-details";

            const title = document.createElement("h3");
            title.textContent = product.name;

            const price = document.createElement("p");
            price.textContent = `${formatPrice(product.price)} each`;

            const quantityLabel = document.createElement("label");
            quantityLabel.textContent = "Quantity ";
            const quantityInput = document.createElement("input");
            quantityInput.type = "number";
            quantityInput.min = "1";
            quantityInput.step = "1";
            quantityInput.value = quantity;
            quantityInput.className = "form-control cart-quantity";
            quantityInput.setAttribute("aria-label", `${product.name} quantity`);
            quantityLabel.append(quantityInput);

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.className = "btn btn-outline-danger btn-sm";
            removeButton.dataset.removeFromCart = product.id;
            removeButton.textContent = "Remove";

            details.append(title, price, quantityLabel, removeButton);

            const subtotal = document.createElement("strong");
            subtotal.className = "cart-item-subtotal";
            subtotal.textContent = formatPrice(product.price * quantity);

            row.append(image, details, subtotal);
            return row;
        }).forEach((row) => list.append(row));
    }

    const total = validProducts.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );
    document.getElementById("cart-total").textContent = formatPrice(total);
    document.getElementById("checkout-button").disabled = validProducts.length === 0;
}

function showCheckoutErrors(errors) {
    Object.entries(errors).forEach(([fieldName, message]) => {
        const errorElement = document.getElementById(`${fieldName}-error`);
        errorElement.textContent = message;
        document.getElementById(fieldName).setAttribute("aria-invalid", message ? "true" : "false");
    });
}

function setupCheckout() {
    const form = document.getElementById("checkout-form");
    if (!form) return;

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const address = document.getElementById("address").value.trim();
        const phoneDigits = phone.replace(/\D/g, "");
        const errors = {
            name: name ? "" : "Please enter your name.",
            email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)
                ? ""
                : "Enter a valid email address (for example, name@example.com).",
            phone: /^\+?[0-9][0-9\s()-]*$/.test(phone)
                && phoneDigits.length >= 8
                && phoneDigits.length <= 15
                ? ""
                : "Enter a valid phone number with 8 to 15 digits.",
            address: address ? "" : "Please enter your address."
        };

        showCheckoutErrors(errors);
        const firstInvalidField = Object.keys(errors).find((fieldName) => errors[fieldName]);
        const status = document.getElementById("checkout-status");

        if (firstInvalidField) {
            status.textContent = "Please correct the highlighted fields before continuing.";
            document.getElementById(firstInvalidField).focus();
            return;
        }

        status.textContent = "Your details are valid. Checkout is not connected to a payment service.";
    });
}

updateCartCount();
setupCheckout();

fetch("products.json")
    .then((response) => {
        if (!response.ok) {
            throw new Error(`Could not load products (${response.status}).`);
        }
        return response.json();
    })
    .then((products) => {
        if (!Array.isArray(products)) {
            throw new Error("The product catalog must be a JSON array.");
        }

        productsCatalog = products;
        renderProducts(products);
        renderProductDetail(products);
        renderCart(products);
    })
    .catch((error) => {
        console.error("Unable to initialize the shop:", error);
        const productsStatus = document.getElementById("products-status");
        if (productsStatus) productsStatus.textContent = "Products could not be loaded. Please try again.";
        const detailStatus = document.getElementById("detail-status");
        if (detailStatus) detailStatus.textContent = "Product details could not be loaded. Please try again.";
        const cartList = document.getElementById("cart-items");
        if (cartList) cartList.textContent = "Cart items could not be loaded. Please try again.";
    });

document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add-to-cart]");
    if (addButton) {
        addToCart(addButton.dataset.addToCart, 1);
        addButton.textContent = "Added to Cart";
        window.setTimeout(() => {
            addButton.textContent = "Add to Cart";
        }, 1200);
    }

    const removeButton = event.target.closest("[data-remove-from-cart]");
    if (removeButton) {
        cartItems = cartItems.filter((item) => item.id !== removeButton.dataset.removeFromCart);
        saveCart();
        renderCart(productsCatalog);
    }
});

document.addEventListener("change", (event) => {
    if (!event.target.matches(".cart-quantity")) return;

    const row = event.target.closest(".cart-item");
    const quantity = Number(event.target.value);
    if (!Number.isInteger(quantity) || quantity < 1) {
        event.target.value = "1";
        return;
    }

    cartItems = cartItems.map((item) => item.id === row.dataset.productId
        ? { ...item, quantity }
        : item);
    saveCart();
    renderCart(productsCatalog);
});
