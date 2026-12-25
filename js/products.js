// ========================================
// SMART STATIONERY - PRODUCTS
// ========================================


// ========================================
// PRODUCT DATA
// ========================================
function getProductImage(id) {
    const images = {
        1: "notebook.avif",
        2: "pen.jpg",
        3: "pencil.jpg",
        4: "geometry.jpg",
        5: "a4-notebook.jpg",
        6: "drawing-book.jpg",
        7: "office-file.jpg",
        8: "grammar-book.jpg",
        9: "color-pencils.jpg",
        10: "school-bag.jpg",
        11: "sticky-notes.jpg",
        12: "math-book.jpg"
    };

    return images[id] || "notebook.jpg";
}
let products = [

    {
        id: 1,
        name: "Classmate Notebook",
        category: "Notebooks",
        price: 60,
        stock: 25,
        icon: "📓",
        description: "200 pages ruled notebook"
    },

    {
        id: 2,
        name: "Blue Ball Pen",
        category: "Writing",
        price: 10,
        stock: 100,
        icon: "🖊️",
        description: "Smooth writing ball pen"
    },

    {
        id: 3,
        name: "HB Pencil",
        category: "Writing",
        price: 5,
        stock: 150,
        icon: "✏️",
        description: "High quality HB pencil"
    },

    {
        id: 4,
        name: "Geometry Box",
        category: "School",
        price: 80,
        stock: 15,
        icon: "📐",
        description: "Complete geometry set"
    },

    {
        id: 5,
        name: "A4 Notebook",
        category: "Notebooks",
        price: 90,
        stock: 20,
        icon: "📒",
        description: "A4 size ruled notebook"
    },

    {
        id: 6,
        name: "Drawing Book",
        category: "Art",
        price: 70,
        stock: 18,
        icon: "🎨",
        description: "High quality drawing sheets"
    },

    {
        id: 7,
        name: "Office File",
        category: "Office",
        price: 35,
        stock: 40,
        icon: "📁",
        description: "Durable document file"
    },

    {
        id: 8,
        name: "English Grammar Book",
        category: "Books",
        price: 150,
        stock: 10,
        icon: "📚",
        description: "Complete English grammar guide"
    },

    {
        id: 9,
        name: "Color Pencils",
        category: "Art",
        price: 120,
        stock: 12,
        icon: "🖍️",
        description: "12 colour pencil set"
    },

    {
        id: 10,
        name: "School Bag",
        category: "School",
        price: 450,
        stock: 8,
        icon: "🎒",
        description: "Durable school backpack"
    },

    {
        id: 11,
        name: "Sticky Notes",
        category: "Office",
        price: 40,
        stock: 30,
        icon: "📝",
        description: "Colourful sticky note pack"
    },

    {
        id: 12,
        name: "Mathematics Book",
        category: "Books",
        price: 180,
        stock: 7,
        icon: "📖",
        description: "Mathematics reference book"
    }

];
// Get products from Java backend
async function loadProducts() {
    try {
        const response = await fetch("http://localhost:8080/api/products");

        if (!response.ok) {
            throw new Error("Could not get products");
        }

        products = await response.json();

        displayProducts();
        updateCartCount();

    } catch (error) {
        console.error("Backend error:", error);

        productsContainer.innerHTML =
            "<p>Unable to load products. Please start the backend.</p>";
    }
}


// ========================================
// VARIABLES
// ========================================

let selectedCategory = "All";

let searchText = "";


// ========================================
// GET HTML ELEMENTS
// ========================================

const productsContainer =
    document.getElementById(
        "products-container"
    );

const searchInput =
    document.getElementById(
        "search-input"
    );

const productCount =
    document.getElementById(
        "product-count"
    );

const noProducts =
    document.getElementById(
        "no-products"
    );


// ========================================
// DISPLAY PRODUCTS
// ========================================

function displayProducts() {

    // Clear previous products

    productsContainer.innerHTML = "";


    // Filter products

    const filteredProducts =
        products.filter(function(product) {

            const matchesCategory =
                selectedCategory === "All" ||
                product.category === selectedCategory;


            const matchesSearch =
                product.name
                    .toLowerCase()
                    .includes(
                        searchText.toLowerCase()
                    );


            return (
                matchesCategory &&
                matchesSearch
            );

        });


    // Product count

    productCount.textContent =
        `Showing ${filteredProducts.length} product(s)`;


    // No products found

    if (filteredProducts.length === 0) {

        noProducts.style.display = "block";

        return;

    }


    noProducts.style.display = "none";


    // Create product cards

    filteredProducts.forEach(function(product) {

        const card =
            createProductCard(product);

        productsContainer.appendChild(card);

    });

}


// ========================================
// CREATE REUSABLE PRODUCT CARD
// ========================================

function createProductCard(product) {

    const card =
        document.createElement("div");

    card.className =
        "shop-product-card";


    // Stock status

    let stockText;

    let stockClass;

    if (product.stock === 0) {

        stockText = "Out of Stock";

        stockClass = "stock-out";

    }

    else if (product.stock <= 10) {

        stockText =
            `Only ${product.stock} left`;

        stockClass = "stock-low";

    }

    else {

        stockText = "In Stock";

        stockClass = "stock-available";

    }


    // Card HTML

    card.innerHTML = `

        <div class="shop-product-image">
    <img 
        src="../images/products/${getProductImage(product.id)}"
        alt="${product.name}"
        onerror="this.style.display='none'; this.parentElement.innerHTML='${product.icon || "📦"}';"
    >
    </div>


        <div class="shop-product-info">

            <div class="product-category">
                ${product.category}
            </div>


            <h3>
                ${product.name}
            </h3>


            <p class="shop-product-description">
                ${product.description}
            </p>


            <div class="shop-product-price">
                ₹${product.price}
            </div>


            <div class="product-stock ${stockClass}">
                ${stockText}
            </div>


            <button
                class="add-cart-btn"
                onclick="addProductToCart(${product.id})"
                ${product.stock === 0 ? "disabled" : ""}
            >

                ${
                    product.stock === 0
                    ? "Out of Stock"
                    : "🛒 Add to Cart"
                }

            </button>

        </div>

    `;


    return card;

}


// ========================================
// ADD PRODUCT TO CART
// ========================================

function addProductToCart(productId) {

    const product =
        products.find(
            function(item) {
                return item.id === productId;
            }
        );


    if (!product) {

        return;

    }


    // Get existing cart

    let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];


    // Check if product already exists

    const existingProduct =
        cart.find(
            function(item) {
                return item.id === productId;
            }
        );


    if (existingProduct) {

        if (
            existingProduct.quantity <
            product.stock
        ) {

            existingProduct.quantity++;

        }

        else {

            alert(
                "You cannot add more than the available stock."
            );

            return;

        }

    }

    else {

        cart.push({

            id: product.id,

            name: product.name,

            price: product.price,

            icon: product.icon,

            quantity: 1

        });

    }


    // Save cart

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );


    // Update cart count

    updateCartCount();


    // Show confirmation

    showCartMessage(
        product.name
    );

}


// ========================================
// UPDATE CART COUNT
// ========================================

function updateCartCount() {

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


// ========================================
// CART MESSAGE
// ========================================

function showCartMessage(productName) {

    alert(
        `${productName} has been added to your cart!`
    );

}


// ========================================
// SEARCH
// ========================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        function(event) {

            searchText =
                event.target.value;

            displayProducts();

        }
    );

}


// ========================================
// CATEGORY FILTER
// ========================================

const categoryButtons =
    document.querySelectorAll(
        ".category-btn"
    );


categoryButtons.forEach(
    function(button) {

        button.addEventListener(
            "click",
            function() {

                // Remove active
                // from all buttons

                categoryButtons.forEach(
                    function(btn) {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );


                // Add active to
                // clicked button

                button.classList.add(
                    "active"
                );


                // Get category

                selectedCategory =
                    button.dataset.category;


                // Display filtered products

                displayProducts();

            }
        );

    }
);


// ========================================
// INITIAL LOAD
// ========================================

loadProducts();