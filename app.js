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

// Navigation

function showPage(page) {

    let pages = document.getElementsByClassName("page");

    for (let i = 0; i < pages.length; i++) {
        pages[i].classList.add("d-none");
    }

    document.getElementById(page).classList.remove("d-none");

    document.getElementById("pageTitle").innerText = page.toUpperCase();

    displayProducts();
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
        alert("Please enter valid details.");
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

    let product = {
        id: products.length + 1,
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

    alert("Product added successfully!");
});

