// ========================================
// SMART STATIONERY - GENERAL JAVASCRIPT
// ========================================


// ========================================
// OLD HOME PAGE ADD TO CART
// ========================================

function addToCart(productName, price) {

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    // Create simple product

    const existingProduct =
        cart.find(
            function(item) {
                return item.name === productName;
            }
        );


    if (existingProduct) {

        existingProduct.quantity++;

    }

    else {

        cart.push({

            id: Date.now(),

            name: productName,

            price: price,

            quantity: 1

        });

    }


    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    updateCartCountGeneral();


    alert(
        productName +
        " has been added to your cart!"
    );

}


// ========================================
// UPDATE CART COUNT
// ========================================

function updateCartCountGeneral() {

    const cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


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


// Run when page loads

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateCartCountGeneral();

    }
);