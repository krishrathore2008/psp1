function scrollToServices() {

    document.getElementById("services").scrollIntoView({
        behavior: "smooth"
    });

}


function sendMessage(event) {

    event.preventDefault();

    alert("Thank you! Your message has been submitted.");

}

// Product Inventory

const products = [

    {
        id: 1,
        name: "Groundnuts",
        description: "Premium quality groundnuts for agricultural trading.",
        image: "images/i-5.png",
        availableStock: 500,
        unit: "kg",
        nextRestock: "2026-11-25"
    },

    {
        id: 2,
        name: "Mustard Seeds",
        description: "Quality mustard seeds sourced for our customers.",
        image: "images/i-6.png",
        availableStock: 20,
        unit: "kg",
        nextRestock: "2026-11-22"
    },

    {
        id: 3,
        name: "Sesame Seeds",
        description: "High-grade sesame seeds for agricultural buyers.",
        image: "images/i-7.png",
        availableStock: 120,
        unit: "kg",
        nextRestock: "2026-11-28"
    },

    {
        id: 4,
        name: "Black Urad Dal",
        description: "Quality black gram for agricultural trading.",
        image: "images/i-8.png",
        availableStock: 0,
        unit: "kg",
        nextRestock: "2026-11-30"
    }

];


// Calculate Product Stock Status

function getStockStatus(stock) {

    if (stock === 0) {
        return {
            text: "Out of Stock",
            className: "out-of-stock"
        };
    }

    if (stock <= 50) {
        return {
            text: "Low Stock",
            className: "low-stock"
        };
    }

    return {
        text: "In Stock",
        className: "in-stock"
    };

}


// Display Products

function displayProducts() {

    const container = document.getElementById("product-container");

    const productCount = document.getElementById("product-count");

    container.innerHTML = "";

    productCount.textContent = products.length + " Products Listed";

    products.forEach(function(product) {

        const status = getStockStatus(product.availableStock);

        const dateParts = product.nextRestock.split("-");

        const restockDate = new Date(
            Number(dateParts[0]),
            Number(dateParts[1]) - 1,
            Number(dateParts[2])
        );

        const formattedDate = restockDate.toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short",
                year: "numeric"
            }
        );

        const actionButton = product.availableStock > 0
    ? `<button
           class="product-action request-btn"
           data-product-id="${product.id}">
           Place Order
       </button>`
    : `<button class="product-action disabled" disabled>
           Currently Unavailable
       </button>`;

        const productCard = `
            <article class="product-card">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                >

                <div class="product-info">

                    <h3>${product.name}</h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <div class="stock-details">

                        <span class="stock-status ${status.className}">
                            ${status.text}
                        </span>

                        <p class="stock-quantity">
                            Available: ${product.availableStock} ${product.unit}
                        </p>

                        <p class="restock-date">
                            Expected Restock: ${formattedDate}
                        </p>

                        ${actionButton}

                    </div>

                </div>

            </article>
        `;

        container.innerHTML += productCard;

    });

}


// Run Product Display

displayProducts();

// Order Request System

const orderDialog = document.getElementById("order-dialog");

const orderForm = document.getElementById("order-form");

const quantityInput = document.getElementById("order-quantity");

const priceInput = document.getElementById("order-price");

const totalDisplay = document.getElementById("estimated-total");

const errorDisplay = document.getElementById("order-error");

const closeOrderButton = document.getElementById("close-order");


// Open Order Popup

function openOrderPopup(productId) {

    const product = products.find(function(item) {
        return item.id === productId;
    });

    if (!product || product.availableStock <= 0) {
        return;
    }

    orderForm.reset();

    errorDisplay.textContent = "";

    totalDisplay.textContent = "₹0.00";

    document.getElementById("order-product-id").value = product.id;

    document.getElementById("selected-product-name").textContent =
        product.name;

    document.getElementById("selected-product-stock").textContent =
        "Available Stock: " + product.availableStock + " kg";

    quantityInput.max = product.availableStock;

    orderDialog.showModal();

}


// Handle Product Button Clicks

document.getElementById("product-container").addEventListener(
    "click",
    function(event) {

        const button = event.target.closest(".request-btn");

        if (!button) {
            return;
        }

        const productId = Number(button.dataset.productId);

        openOrderPopup(productId);

    }
);


// Close Popup

closeOrderButton.addEventListener("click", function() {

    orderDialog.close();

});


// Close When Clicking Outside Popup

orderDialog.addEventListener("click", function(event) {

    if (event.target === orderDialog) {
        orderDialog.close();
    }

});


// Calculate Proposed Total Amount

function calculateTotal() {

    const quantity = Number(quantityInput.value);

    const price = Number(priceInput.value);

    if (quantity > 0 && price > 0) {

        const total = quantity * price;

        totalDisplay.textContent =
            "₹" + total.toLocaleString("en-IN", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            });

    } else {

        totalDisplay.textContent = "₹0.00";

    }

}

quantityInput.addEventListener("input", calculateTotal);

priceInput.addEventListener("input", calculateTotal);


// Submit Purchase Request

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    errorDisplay.textContent = "";

    const productId = Number(
        document.getElementById("order-product-id").value
    );

    const product = products.find(function(item) {
        return item.id === productId;
    });

    const quantity = Number(quantityInput.value);

    const price = Number(priceInput.value);

    const customerName =
        document.getElementById("customer-name").value.trim();

    const customerPhone =
        document.getElementById("customer-phone").value.trim();

    if (!product || product.availableStock <= 0) {

        errorDisplay.textContent =
            "This product is currently unavailable.";

        return;

    }

    if (
        !Number.isInteger(quantity) ||
        quantity <= 0 ||
        quantity > product.availableStock
    ) {

        errorDisplay.textContent =
            "Please enter a valid quantity within available stock.";

        return;

    }

    if (!Number.isFinite(price) || price <= 0) {

        errorDisplay.textContent =
            "Please enter a valid offered price.";

        return;

    }

    if (!customerName || !/^[0-9]{10}$/.test(customerPhone)) {

        errorDisplay.textContent =
            "Please enter your name and a valid 10-digit phone number.";

        return;

    }


    const purchaseRequest = {

        requestId: Date.now(),

        productId: product.id,

        productName: product.name,

        quantity: quantity,

        offeredPrice: price,

        proposedTotal: quantity * price,

        customerName: customerName,

        customerPhone: customerPhone,

        requestDate: new Date().toLocaleString("en-IN"),

        status: "Pending"

    };


    try {

        const savedRequests = JSON.parse(
            localStorage.getItem("purchaseRequests") || "[]"
        );

        if (!Array.isArray(savedRequests)) {
            throw new Error("Invalid saved request data");
        }

        savedRequests.push(purchaseRequest);

        localStorage.setItem(
            "purchaseRequests",
            JSON.stringify(savedRequests)
        );

        alert(
            "Purchase request submitted successfully! " +
            "Your request has been saved."
        );

        orderDialog.close();

        orderForm.reset();

        totalDisplay.textContent = "₹0.00";

    } catch (error) {

        errorDisplay.textContent =
            "Unable to save your request. Please try again.";

    }

});

// Contact Form

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();

    const feedback = document.getElementById("contact-feedback");

    if (name === "") {

        feedback.textContent = "Please enter your name.";

        return;

    }

    feedback.textContent =
        "Thank you, " + name + "! Your message has been submitted successfully.";

    contactForm.reset();

});

