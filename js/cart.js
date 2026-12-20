// ========================================
// SMART STATIONERY - CART
// ========================================


// ========================================
// GET CART
// ========================================

function getCart() {

    return JSON.parse(
        localStorage.getItem("cart")
    ) || [];

}


// ========================================
// SAVE CART
// ========================================

function saveCart(cart) {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}


// ========================================
// DISPLAY CART
// ========================================

function displayCart() {

    const cart = getCart();

    const cartItems =
        document.getElementById(
            "cart-items"
        );

    const emptyCart =
        document.getElementById(
            "empty-cart"
        );

    const clearButton =
        document.getElementById(
            "clear-cart-btn"
        );


    // Empty cart

    if (cart.length === 0) {

        cartItems.innerHTML = "";

        emptyCart.style.display =
            "block";

        clearButton.style.display =
            "none";

        updateSummary();

        return;

    }


    emptyCart.style.display =
        "none";

    clearButton.style.display =
        "block";


    // Generate cart items

    cartItems.innerHTML = "";


    cart.forEach(function(item) {

        const cartItem =
            document.createElement("div");

        cartItem.className =
            "cart-item";


        cartItem.innerHTML = `

            <div class="cart-item-image">
                ${item.icon || "📦"}
            </div>


            <div>

                <div class="cart-item-name">
                    ${item.name}
                </div>

                <div class="cart-item-category">
                    Stationery
                </div>

            </div>


            <div class="cart-item-price">
                ₹${item.price}
            </div>


            <div class="quantity-control">

                <button
                    class="quantity-btn"
                    onclick="changeQuantity(
                        ${item.id},
                        -1
                    )">

                    −

                </button>


                <span class="quantity-value">
                    ${item.quantity}
                </span>


                <button
                    class="quantity-btn"
                    onclick="changeQuantity(
                        ${item.id},
                        1
                    )">

                    +

                </button>

            </div>


            <div class="cart-item-total">

                ₹${item.price * item.quantity}

            </div>


            <button
                class="remove-btn"
                onclick="removeFromCart(
                    ${item.id}
                )"
                title="Remove">

                🗑️

            </button>

        `;


        cartItems.appendChild(cartItem);

    });


    updateSummary();

}


// ========================================
// CHANGE QUANTITY
// ========================================

function changeQuantity(
    productId,
    change
) {

    let cart = getCart();


    const item =
        cart.find(function(item) {

            return item.id === productId;

        });


    if (!item) {

        return;

    }


    item.quantity += change;


    // Remove when quantity reaches zero

    if (item.quantity <= 0) {

        cart =
            cart.filter(function(item) {

                return item.id !== productId;

            });

    }


    saveCart(cart);

    displayCart();

    updateCartCount();

}


// ========================================
// REMOVE PRODUCT
// ========================================

function removeFromCart(productId) {

    let cart = getCart();


    const item =
        cart.find(function(item) {

            return item.id === productId;

        });


    if (!item) {

        return;

    }


    const confirmRemove =
        confirm(
            `Remove ${item.name} from your cart?`
        );


    if (!confirmRemove) {

        return;

    }


    cart =
        cart.filter(function(item) {

            return item.id !== productId;

        });


    saveCart(cart);

    displayCart();

    updateCartCount();

}


// ========================================
// CLEAR CART
// ========================================

function clearCart() {

    const cart = getCart();


    if (cart.length === 0) {

        return;

    }


    const confirmed =
        confirm(
            "Are you sure you want to clear your cart?"
        );


    if (!confirmed) {

        return;

    }


    localStorage.removeItem("cart");


    displayCart();

    updateCartCount();

}


// ========================================
// ORDER SUMMARY
// ========================================

function updateSummary() {

    const cart = getCart();


    let subtotal = 0;


    cart.forEach(function(item) {

        subtotal +=
            item.price * item.quantity;

    });


    // Delivery rule:
    // Free delivery for orders ₹500+
    // Otherwise ₹30

    let delivery = 0;


    if (subtotal > 0 && subtotal < 500) {

        delivery = 30;

    }


    const total =
        subtotal + delivery;


    document.getElementById(
        "subtotal"
    ).textContent =
        `₹${subtotal}`;


    document.getElementById(
        "delivery"
    ).textContent =
        delivery === 0 && subtotal > 0
            ? "FREE"
            : `₹${delivery}`;


    document.getElementById(
        "total"
    ).textContent =
        `₹${total}`;


    // Disable checkout if empty

    const checkoutButton =
        document.getElementById(
            "checkout-btn"
        );


    if (checkoutButton) {

        checkoutButton.disabled =
            cart.length === 0;

    }

}


// ========================================
// CART COUNT
// ========================================

function updateCartCount() {

    const cart = getCart();


    let totalItems = 0;


    cart.forEach(function(item) {

        totalItems += item.quantity;

    });


    const cartCount =
        document.getElementById(
            "cart-count"
        );


    if (cartCount) {

        cartCount.textContent =
            totalItems;

    }

}


// ========================================
// CHECKOUT
// ========================================

function goToCheckout() {

    const cart = getCart();


    if (cart.length === 0) {

        alert(
            "Your cart is empty."
        );

        return;

    }


    window.location.href =
        "checkout.html";

}


// ========================================
// BUTTON EVENTS
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        displayCart();

        updateCartCount();


        const clearButton =
            document.getElementById(
                "clear-cart-btn"
            );


        if (clearButton) {

            clearButton.addEventListener(
                "click",
                clearCart
            );

        }


        const checkoutButton =
            document.getElementById(
                "checkout-btn"
            );


        if (checkoutButton) {

            checkoutButton.addEventListener(
                "click",
                goToCheckout
            );

        }

    }
);