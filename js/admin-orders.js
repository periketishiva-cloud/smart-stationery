const API_URL = "http://localhost:8080/api/admin/orders";

let orders = [];


// -----------------------------------------
// LOAD ORDERS
// -----------------------------------------

async function loadOrders() {

    const container = document.getElementById("ordersContainer");

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load orders");
        }

        const data = await response.json();

        orders = groupOrders(data);

        displayOrders();

    } catch (error) {

        console.error(error);

        container.innerHTML = `
            <div class="no-orders">
                <p>Unable to load orders.</p>
                <p>Make sure the Spring Boot backend is running.</p>
            </div>
        `;
    }
}


// -----------------------------------------
// GROUP ORDER ITEMS
// -----------------------------------------

function groupOrders(data) {

    const grouped = {};

    data.forEach(row => {

        const orderId = row.order_id;

        if (!grouped[orderId]) {

            grouped[orderId] = {
                orderId: orderId,
                customerName: row.customer_name,
                mobile: row.mobile,
                address: row.address,
                totalAmount: row.total_amount,
                orderDate: row.order_date,
                status: row.order_status,
                items: []
            };
        }

        if (row.product_id !== null) {

            grouped[orderId].items.push({
                productId: row.product_id,
                productName: row.product_name,
                quantity: row.quantity,
                price: row.price,
                subtotal: row.subtotal
            });
        }
    });

    return Object.values(grouped);
}


// -----------------------------------------
// DISPLAY ORDERS
// -----------------------------------------

function displayOrders() {

    const container = document.getElementById("ordersContainer");

    if (orders.length === 0) {

        container.innerHTML = `
            <div class="no-orders">
                <h3>No orders found</h3>
                <p>There are currently no customer orders.</p>
            </div>
        `;

        return;
    }

    container.innerHTML = orders.map(order => {

        const itemsHTML = order.items.map(item => `
            <tr>
                <td>${item.productName}</td>
                <td>${item.quantity}</td>
                <td>₹${item.price}</td>
                <td>₹${item.subtotal}</td>
            </tr>
        `).join("");

        return `
            <div class="order-card">

                <div class="order-header">

                    <h3>
                        Order #${order.orderId}
                    </h3>

                    <strong>
                        ${order.status}
                    </strong>

                </div>


                <div class="customer-info">

                    <p>
                        <strong>Customer:</strong>
                        ${order.customerName}
                    </p>

                    <p>
                        <strong>Mobile:</strong>
                        ${order.mobile}
                    </p>

                    <p>
                        <strong>Address:</strong>
                        ${order.address}
                    </p>

                    <p>
                        <strong>Order Date:</strong>
                        ${order.orderDate}
                    </p>

                </div>


                <h4>Ordered Products</h4>

                <table class="order-items">

                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Quantity</th>
                            <th>Price</th>
                            <th>Subtotal</th>
                        </tr>
                    </thead>

                    <tbody>
                        ${itemsHTML}
                    </tbody>

                </table>


                <div class="order-total">

                    Total:
                    ₹${order.totalAmount}

                </div>


                <div class="status-section">

                    <label>
                        Update Status:
                    </label>

                    <select
                        class="status-select"
                        id="status-${order.orderId}"
                    >

                        <option value="PLACED"
                            ${order.status === "PLACED" ? "selected" : ""}>
                            PLACED
                        </option>

                        <option value="PACKED"
                            ${order.status === "PACKED" ? "selected" : ""}>
                            PACKED
                        </option>

                        <option value="OUT FOR DELIVERY"
                            ${order.status === "OUT FOR DELIVERY" ? "selected" : ""}>
                            OUT FOR DELIVERY
                        </option>

                        <option value="DELIVERED"
                            ${order.status === "DELIVERED" ? "selected" : ""}>
                            DELIVERED
                        </option>

                    </select>


                    <button
                        class="update-button"
                        onclick="updateStatus(${order.orderId})"
                    >
                        Update
                    </button>

                </div>

            </div>
        `;

    }).join("");
}


// -----------------------------------------
// UPDATE STATUS
// -----------------------------------------

async function updateStatus(orderId) {

    const select = document.getElementById(
        `status-${orderId}`
    );

    const newStatus = select.value;

    try {

        const response = await fetch(
            `${API_URL}/${orderId}/status`,
            {
                method: "PUT",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    status: newStatus
                })
            }
        );


        if (!response.ok) {

            throw new Error(
                "Failed to update order status"
            );
        }


        alert("Order status updated successfully!");


        // Reload orders
        loadOrders();

    } catch (error) {

        console.error(error);

        alert(
            "Unable to update order status."
        );
    }
}


// -----------------------------------------
// START
// -----------------------------------------

loadOrders();