// Product Array

let products = [
    {id: 1, name: "Classic Burger", category: "Burger", price: 850},
    {id: 2, name: "Cheese Burger", category: "Burger", price: 1000},
    {id: 3, name: "Chicken Burger", category: "Burger", price: 950},
    {id: 4, name: "French Fries", category: "Fries", price: 450},
    {id: 5, name: "Coca Cola", category: "Drinks", price: 250}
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

