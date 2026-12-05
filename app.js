// Product Array

let products = [
    { id: 1, name: "Classic Burger", category: "Burger", price: 850 },
    { id: 2, name: "Cheese Burger", category: "Burger", price: 1000 },
    { id: 3, name: "Chicken Burger", category: "Burger", price: 950 },
    { id: 4, name: "French Fries", category: "Fries", price: 450 },
    { id: 5, name: "Coca Cola", category: "Drinks", price: 250 }
];

// Customer Array

let customers = [];

// Order Array

let orders = [];

// Cart Array

let cart = [];

// Alert Helpers

function askConfirm(text, yesText) {
    return Swal.fire({
        title: "Are you sure?",
        text: text,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#6c757d",
        confirmButtonText: yesText
    });
}

function showSuccess(title, text) {
    Swal.fire({ title: title, text: text, icon: "success", timer: 1500, showConfirmButton: false });
}

// Navigation

function showPage(page) {

    let pages = document.getElementsByClassName("page");

    for (let i = 0; i < pages.length; i++) {
        pages[i].classList.add("d-none");
    }

    document.getElementById(page).classList.remove("d-none");

    document.getElementById("pageTitle").innerText = page.toUpperCase();

    displayProducts();
    displayCustomers();
    displayOrders();
    displayPOS();
    updateDashboard();
    updateCustomerSelect();

}

// Display Products

function displayProducts() {

    let table = document.getElementById("productTable");

    table.innerHTML = "";

    for (let i = 0; i < products.length; i++) {

        table.innerHTML += `
            <tr>
                <td>${products[i].id}</td>
                <td>${products[i].name}</td>
                <td>${products[i].category}</td>
                <td>${products[i].price}</td>
                <td>
                    <button class="btn btn-warning btn-sm"
                    onclick="editProduct(${products[i].id})">Edit</button>

                    <button class="btn btn-danger btn-sm"
                    onclick="deleteProduct(${products[i].id})">Delete</button>
                </td>
            </tr>
        `;
    }
}

// Add Product

function addProduct() {

    let name = prompt("Enter product name:");
    let category = prompt("Enter category:");
    let price = Number(prompt("Enter price:"));

    if (name == null || category == null) return;

    if (name.trim() == "" || category.trim() == "" || price <= 0 || !Number.isFinite(price)) {
        Swal.fire({ title: "Invalid details", text: "Please enter valid details.", icon: "warning" });
        return;
    }

    let id = 1;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id >= id) {
            id = products[i].id + 1;
        }
    }

    products.push({
        id: id,
        name: name,
        category: category,
        price: price
    });

    displayProducts();
}


document.getElementById("productForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("productName").value;
    let category = document.getElementById("productCategory").value;
    let price = Number(document.getElementById("productPrice").value);

    let id = 1;

    for (let i = 0; i < products.length; i++) {
        if (products[i].id >= id) {
            id = products[i].id + 1;
        }
    }

    let product = {
        id: id,
        name: name,
        category: category,
        price: price,
    };

    products.push(product);

    displayProducts();

    document.getElementById("productForm").reset();

    let modal = bootstrap.Modal.getInstance(
        document.getElementById("addProductModal")
    );

    modal.hide();

    Swal.fire({
        title: "Product added successfully!",
        icon: "success",
        draggable: true
    });
});

// Edit Product

function editProduct(id) {

    for (let i = 0; i < products.length; i++) {

        if (products[i].id == id) {

            Swal.fire({
                title: "Edit Product",
                html: `
                    <input id="editName" class="swal2-input" placeholder="Product name">
                    <input id="editPrice" type="number" min="1" class="swal2-input" placeholder="Price (Rs.)">
                `,
                didOpen: () => {
                    document.getElementById("editName").value = products[i].name;
                    document.getElementById("editPrice").value = products[i].price;
                },
                showCancelButton: true,
                confirmButtonText: "Save",
                preConfirm: () => {
                    let name = document.getElementById("editName").value.trim();
                    let price = Number(document.getElementById("editPrice").value);

                    if (name == "" || price <= 0 || !Number.isFinite(price)) {
                        Swal.showValidationMessage("Please enter valid details.");
                        return false;
                    }
                    return { name: name, price: price };
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    products[i].name = result.value.name;
                    products[i].price = result.value.price;

                    displayProducts();
                    displayPOS();
                    showSuccess("Updated!", "Product has been updated.");
                }
            });

            return;
        }
    }
}


// Delete Product

function deleteProduct(id) {

    const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
            confirmButton: "btn btn-success",
            cancelButton: "btn btn-danger"
        },
        buttonsStyling: false
    });

    Swal.fire({
        title: "Are you sure?",
        text: "Do you want to delete this product..!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then((result) => {
        if (result.isConfirmed) {
            for (let i = 0; i < products.length; i++) {

                if (products[i].id == id) {
                    products.splice(i, 1);
                    break;
                }
            }

            displayProducts();
            displayPOS();
            updateDashboard();

            Swal.fire({
                title: "Deleted!",
                text: "Product has been deleted.",
                icon: "success"
            });
        }
    });
}


// Display Customers

function displayCustomers() {

    let table = document.getElementById("customerTable");

    table.innerHTML = "";

    for (let i = 0; i < customers.length; i++) {

        table.innerHTML += `
            <tr>
                <td>${customers[i].id}</td>
                <td>${customers[i].name}</td>
                <td>${customers[i].phone}</td>
                <td>
                    <button class="btn btn-warning btn-sm"
                    onclick="editCustomer(${customers[i].id})">Edit</button>

                    <button class="btn btn-danger btn-sm"
                    onclick="deleteCustomer(${customers[i].id})">Delete</button>
                </td>
            </tr>
        `;
    }
}


// Add Customer

function addCustomer() {

    let name = prompt("Enter customer name:");
    let phone = prompt("Enter phone number:");

    if (name == null || phone == null) return;

    if (name.trim() == "" || phone.trim() == "") {
        Swal.fire({ title: "Invalid details", text: "Please enter customer details.", icon: "warning" });
        return;
    }

    let id = 1;

    for (let i = 0; i < customers.length; i++) {
        if (customers[i].id >= id) {
            id = customers[i].id + 1;
        }
    }

    customers.push({
        id: id,
        name: name,
        phone: phone
    });

    displayCustomers();
    updateCustomerSelect();
}


// Edit Customer

function editCustomer(id) {

    for (let i = 0; i < customers.length; i++) {

        if (customers[i].id == id) {

            Swal.fire({
                title: "Edit Customer",
                html: `
                    <input id="editCusName" class="swal2-input" placeholder="Customer name">
                    <input id="editCusPhone" class="swal2-input" placeholder="Phone number">
                `,
                didOpen: () => {
                    document.getElementById("editCusName").value = customers[i].name;
                    document.getElementById("editCusPhone").value = customers[i].phone;
                },
                showCancelButton: true,
                confirmButtonText: "Save",
                preConfirm: () => {
                    let name = document.getElementById("editCusName").value.trim();
                    let phone = document.getElementById("editCusPhone").value.trim();

                    if (name == "" || phone == "") {
                        Swal.showValidationMessage("Please enter valid details.");
                        return false;
                    }
                    return { name: name, phone: phone };
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    customers[i].name = result.value.name;
                    customers[i].phone = result.value.phone;

                    displayCustomers();
                    updateCustomerSelect();
                    showSuccess("Updated!", "Customer has been updated.");
                }
            });

            return;
        }
    }
}


// Delete Customer

function deleteCustomer(id) {

    askConfirm("Do you want to delete this customer?", "Yes, delete it!").then((result) => {

        if (result.isConfirmed) {

            for (let i = 0; i < customers.length; i++) {

                if (customers[i].id == id) {
                    customers.splice(i, 1);
                    break;
                }
            }

            displayCustomers();
            updateCustomerSelect();
            showSuccess("Deleted!", "Customer has been deleted.");
        }
    });
}


// Customer Dropdown

function updateCustomerSelect() {

    let select = document.getElementById("customerSelect");

    select.innerHTML = '<option value="">Walk-in Customer</option>';

    for (let i = 0; i < customers.length; i++) {

        select.innerHTML += `
            <option value="${customers[i].id}">
                ${customers[i].name}
            </option>
        `;
    }
}


// Display POS Products

function displayPOS() {

    let area = document.getElementById("posProducts");

    area.innerHTML = "";

    for (let i = 0; i < products.length; i++) {

        area.innerHTML += `
            <div class="col-md-4">
                <div class="product-card">

                    <h5>${products[i].name}</h5>

                    <p>Rs. ${products[i].price}</p>

                    <button class="btn btn-warning btn-sm"
                    onclick="addToCart(${products[i].id})">
                    Add
                    </button>

                </div>
            </div>
        `;
    }
}


// Add to Cart

function addToCart(id) {

    for (let i = 0; i < products.length; i++) {

        if (products[i].id == id) {

            let found = false;

            for (let j = 0; j < cart.length; j++) {

                if (cart[j].id == id) {
                    cart[j].quantity++;
                    found = true;
                    break;
                }
            }

            if (found == false) {

                cart.push({
                    id: id,
                    name: products[i].name,
                    price: products[i].price,
                    quantity: 1
                });
            }

            displayCart();
            break;
        }
    }
}


// Display Cart

function displayCart() {

    let area = document.getElementById("cart");

    area.innerHTML = "";

    let total = 0;

    for (let i = 0; i < cart.length; i++) {

        let subtotal = cart[i].price * cart[i].quantity;

        total += subtotal;

        area.innerHTML += `
            <p>
                <span>${cart[i].name} x ${cart[i].quantity}
                = Rs. ${subtotal}</span>

                <button class="btn btn-danger btn-sm"
                onclick="removeCart(${cart[i].id})">X</button>
            </p>
        `;
    }

    document.getElementById("total").innerText = total;
}


// Remove Cart Item

function removeCart(id) {

    for (let i = 0; i < cart.length; i++) {

        if (cart[i].id == id) {
            cart.splice(i, 1);
            break;
        }
    }

    displayCart();
}


// Clear Cart

function clearCart() {

    if (cart.length == 0) return;

    askConfirm("Remove all items from the cart?", "Yes, clear it!").then((result) => {

        if (result.isConfirmed) {
            cart = [];
            displayCart();
        }
    });
}


// Place Order

function placeOrder() {

    if (cart.length == 0) {
        Swal.fire({
            title: "Cart Is Empty!",
            text: "Add Products To The Cart..",
            icon: "warning"
        });
        return;
    }

    let total = 0;

    for (let i = 0; i < cart.length; i++) {
        total += cart[i].price * cart[i].quantity;
    }

    let customerName = "Walk-in Customer";

    let customerId = document.getElementById("customerSelect").value;

    for (let i = 0; i < customers.length; i++) {

        if (customers[i].id == customerId) {
            customerName = customers[i].name;
        }
    }

    let id = 1;

    for (let i = 0; i < orders.length; i++) {
        if (orders[i].id >= id) {
            id = orders[i].id + 1;
        }
    }

    orders.push({
        id: id,
        customer: customerName,
        total: total,
        items: cart.map(function (item) {
            return { ...item };
        })
    });

    Swal.fire({
        title: "Order Placed Successfully",
        icon: "success",
        draggable: true
    }).then(() => {

        generateBill();

        cart = [];

        displayCart();
        displayOrders();
        updateDashboard();

    });

}


// Display Orders

function displayOrders() {

    let table = document.getElementById("orderTable");

    table.innerHTML = "";

    for (let i = 0; i < orders.length; i++) {

        table.innerHTML += `
            <tr>
                <td>${orders[i].id}</td>
                <td>${orders[i].customer}</td>
                <td>Rs. ${orders[i].total}</td>
                <td>
                    <button class="btn btn-info btn-sm"
                    onclick="viewOrder(${orders[i].id})">View</button>

                    <button class="btn btn-danger btn-sm"
                    onclick="deleteOrder(${orders[i].id})">Delete</button>
                </td>
            </tr>
        `;
    }
}


// View Order

function viewOrder(id) {

    for (let i = 0; i < orders.length; i++) {

        if (orders[i].id == id) {

            let rows = "";

            for (let j = 0; j < orders[i].items.length; j++) {

                let item = orders[i].items[j];

                rows += `
                    <tr>
                        <td>${item.name}</td>
                        <td>${item.quantity}</td>
                        <td>Rs. ${item.price * item.quantity}</td>
                    </tr>
                `;
            }

            Swal.fire({
                title: "Order #" + orders[i].id,
                html: `
                    <p class="mb-2"><b>Customer:</b> ${orders[i].customer}</p>
                    <table class="table table-sm text-start">
                        <thead><tr><th>Item</th><th>Qty</th><th>Total</th></tr></thead>
                        <tbody>${rows}</tbody>
                    </table>
                    <h5>Total: Rs. ${orders[i].total}</h5>
                `,
                confirmButtonText: "Close"
            });

            break;
        }
    }
}


// Delete Order

function deleteOrder(id) {

    askConfirm("Do you want to delete this order?", "Yes, delete it!").then((result) => {

        if (result.isConfirmed) {

            for (let i = 0; i < orders.length; i++) {

                if (orders[i].id == id) {
                    orders.splice(i, 1);
                    break;
                }
            }

            displayOrders();
            updateDashboard();
            showSuccess("Deleted!", "Order has been deleted.");
        }
    });
}


// Dashboard

function updateDashboard() {

    let sales = 0;

    for (let i = 0; i < orders.length; i++) {
        sales += orders[i].total;
    }

    document.getElementById("sales").innerText = "Rs. " + sales;

    document.getElementById("orderCount").innerText = orders.length;

    document.getElementById("productCount").innerText = products.length;
}



function generateBill() {

    let billItems = document.getElementById("billItems");

    billItems.innerHTML = "";

    let total = 0;

    for (let i = 0; i < cart.length; i++) {

        let name = cart[i].name;
        let price = Number(cart[i].price);
        let quantity = Number(cart[i].quantity);

        let itemTotal = price * quantity;

        total = total + itemTotal;

        billItems.innerHTML += `
            <tr>
                <td>${name}</td>
                <td>${quantity}</td>
                <td>Rs. ${price}</td>
                <td>Rs. ${itemTotal}</td>
            </tr>
        `;
    }

    document.getElementById("billTotal").innerText = total;

    document.getElementById("billNumber").innerText = Date.now();

    document.getElementById("billDate").innerText =
        new Date().toLocaleString();

    let billPopup = new bootstrap.Modal(
        document.getElementById("billModal")
    );

    billPopup.show();
}



function printBill() {

    let billContent = document.getElementById("bill").innerHTML;

    let printWindow = window.open("", "", "width=600,height=600");

    printWindow.document.write(`
        <html>
        <head>
            <title>GrillMaster Bill</title>
            <style>
                body {
                    font-family: Arial;
                    padding: 20px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                }

                th, td {
                    border-bottom: 1px solid #ddd;
                    padding: 8px;
                    text-align: left;
                }

                h2, p {
                    text-align: center;
                }
            </style>
        </head>
        <body>
            ${billContent}
        </body>
        </html>
    `);

    printWindow.document.close();
    printWindow.print();
    printWindow.close();
}

document.getElementById("customerForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let name = document.getElementById("customerName").value;
    let phone = document.getElementById("customerPhone").value;
    let email = document.getElementById("customerEmail").value;

    let id = 1;

    for (let i = 0; i < customers.length; i++) {
        if (customers[i].id >= id) {
            id = customers[i].id + 1;
        }
    }

    customers.push({
        id: id,
        name: name,
        phone: phone,
        email: email
    });

    displayCustomers();
    updateCustomerSelect();

    Swal.fire({
        title: "Success!",
        text: "Customer added successfully!",
        icon: "success"
    });

    document.getElementById("customerForm").reset();

    let modal = bootstrap.Modal.getInstance(document.getElementById("customerModal"));
    modal.hide();

});


// Start

showPage("dashboard");