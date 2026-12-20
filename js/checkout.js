// Get cart from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
}


// Update cart count
function updateCartCount() {

    const cart = getCart();

    let count = 0;

    cart.forEach(item => {
        count += item.quantity;
    });

    const cartCount = document.getElementById("cartCount");

    if (cartCount) {
        cartCount.textContent = count;
    }
}


// Calculate subtotal
function calculateSubtotal() {

    const cart = getCart();

    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    return subtotal;
}


// Calculate delivery charge
function calculateDelivery(subtotal) {

    if (subtotal === 0) {
        return 0;
    }

    if (subtotal >= 500) {
        return 0;
    }

    return 30;
}


// Display order items
function displayCheckoutItems() {

    const cart = getCart();

    const checkoutItems =
        document.getElementById("checkoutItems");

    checkoutItems.innerHTML = "";


    cart.forEach(item => {

        const itemElement = document.createElement("div");

        itemElement.className = "checkout-item";

        itemElement.innerHTML = `
            <div class="checkout-item-info">

                <div class="checkout-item-icon">
                    ${item.icon}
                </div>

                <div>
                    <div class="checkout-item-name">
                        ${item.name}
                    </div>

                    <div class="checkout-item-quantity">
                        Quantity: ${item.quantity}
                    </div>
                </div>

            </div>

            <div class="checkout-item-price">
                ₹${item.price * item.quantity}
            </div>
        `;

        checkoutItems.appendChild(itemElement);
    });
}


// Display price summary
function displaySummary() {

    const subtotal = calculateSubtotal();

    const delivery = calculateDelivery(subtotal);

    const total = subtotal + delivery;


    document.getElementById("subtotal").textContent =
        `₹${subtotal}`;

    document.getElementById("delivery").textContent =
        delivery === 0 && subtotal > 0
            ? "FREE"
            : `₹${delivery}`;

    document.getElementById("total").textContent =
        `₹${total}`;
}


// Validate customer details
function validateForm() {

    let valid = true;


    const name =
        document.getElementById("customerName").value.trim();

    const mobile =
        document.getElementById("mobile").value.trim();

    const address =
        document.getElementById("address").value.trim();


    // Clear old errors

    document.getElementById("nameError").textContent = "";

    document.getElementById("mobileError").textContent = "";

    document.getElementById("addressError").textContent = "";


    // Name validation

    if (name === "") {

        document.getElementById("nameError").textContent =
            "Please enter your name.";

        valid = false;
    }


    // Mobile validation

    if (!/^[6-9][0-9]{9}$/.test(mobile)) {

        document.getElementById("mobileError").textContent =
            "Please enter a valid 10-digit mobile number.";

        valid = false;
    }


    // Address validation

    if (address.length < 10) {

        document.getElementById("addressError").textContent =
            "Please enter your complete delivery address.";

        valid = false;
    }


    return valid;
}


// Place order
// Place order
async function placeOrder() {

    const cart = getCart();

    if (cart.length === 0) {
        alert("Your cart is empty.");
        window.location.href = "products.html";
        return;
    }

    if (!validateForm()) {
        return;
    }

    const customerName =
        document.getElementById("customerName").value.trim();

    const mobile =
        document.getElementById("mobile").value.trim();

    const address =
        document.getElementById("address").value.trim();

    const paymentMethod =
        document.querySelector(
            'input[name="payment"]:checked'
        ).value;

    const subtotal = calculateSubtotal();

    const delivery = calculateDelivery(subtotal);

    const total = subtotal + delivery;

    // Send order to Spring Boot backend
    try {

        const response = await fetch("http://localhost:8080/api/orders", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
    customerName,
    mobile,
    address,
    totalAmount: total,
    items: cart
    })
        });

        if (!response.ok) {
            throw new Error("Failed to place order");
        }

        const result = await response.json();

        // Create order information for success page
        const order = {

            orderId: "SS" + Date.now(),

            customerName: customerName,

            mobile: mobile,

            address: address,

            paymentMethod: paymentMethod,

            items: cart,

            subtotal: subtotal,

            delivery: delivery,

            total: total,

            status: "Order Placed",

            orderDate: new Date().toLocaleString()

        };

        // Save latest order for order-success page
        localStorage.setItem(
            "latestOrder",
            JSON.stringify(order)
        );

        // Clear cart
        localStorage.removeItem("cart");

        // Show confirmation
        alert(
            `Order placed successfully!\n\n` +
            `Total: ₹${total}`
        );

        // Go to order confirmation
        window.location.href = "order-success.html";

    } catch (error) {

        console.error("Order error:", error);

        alert(
            "Unable to place the order.\n" +
            "Please make sure the backend is running."
        );
    }
}


// Form submit
document
    .getElementById("checkoutForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        placeOrder();

    });


// Load checkout page
document.addEventListener("DOMContentLoaded", function() {

    const cart = getCart();

    updateCartCount();

    displayCheckoutItems();

    displaySummary();


    // If cart is empty
    if (cart.length === 0) {

        alert("Your cart is empty.");

        window.location.href = "products.html";
    }

});