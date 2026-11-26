
let products = JSON.parse(
    localStorage.getItem("products")
) || [
    {
        id: 1,
        name: "Laptop",
        price: 50000,
        image: "https://picsum.photos/200?1"
    },
    {
        id: 2,
        name: "Mobile",
        price: 20000,
        image: "https://picsum.photos/200?2"
    },
    {
        id: 3,
        name: "Headphones",
        price: 1500,
        image: "https://picsum.photos/200?3"
    }
];

let cart = [];
let orders = [];

function saveProducts() {
    localStorage.setItem(
        "products",
        JSON.stringify(products)
    );
}

// Display products
function displayProducts() {

    let list = document.getElementById("productList");

    list.innerHTML = "";

    products.forEach(product => {

        list.innerHTML += `
            <div class="product">

                <img src="${product.image}"
                     alt="${product.name}">

                <h3>${product.name}</h3>

                <p>Price: ₹${product.price}</p>

                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>

            </div>
        `;

    });

}

// Add item to cart
function addToCart(id) {

    let product = products.find(p => p.id === id);

    if (product) {
        cart.push(product);
    }

    displayCart();

    alert("Product added to cart!");
}

// Display cart
function displayCart() {

    let cartItems = document.getElementById("cartItems");

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price;

        cartItems.innerHTML += `
            <div class="cart-item">

                ${item.name} - ₹${item.price}

                <button onclick="removeItem(${index})">
                    Remove
                </button>

            </div>
        `;

    });

    document.getElementById("total").textContent =
        "Total: ₹" + total;

}

// Remove item
function removeItem(index) {

    cart.splice(index, 1);

    displayCart();

}

// Checkout
function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = cart.reduce(
        (sum, item) => sum + item.price, 0
    );

    let order = {
        id: Date.now(),
        items: [...cart],
        total: total,
        date: new Date().toLocaleString()
    };

    orders.push(order);

    cart = [];

    displayCart();

    displayOrders();

    alert("Order placed successfully!");

}

// Display orders
function displayOrders() {

    let list = document.getElementById("orderList");

    list.innerHTML = "";

    orders.forEach(order => {

        list.innerHTML += `
            <div class="cart-item">

                <h3>Order #${order.id}</h3>

                <p>Total: ₹${order.total}</p>

                <p>Date: ${order.date}</p>

                <p>Status: Successful</p>

            </div>
        `;

    });

}

// Seller panel: Add product
function addProduct() {

    let name = document.getElementById("pname").value;

    let price = Number(
        document.getElementById("pprice").value
    );

    let image = document.getElementById("pimage").value;

    if (!name.trim() || !image.trim() ||
        !Number.isFinite(price) || price < 0) {
        alert("Enter valid product details!");
        return;
    }

    let product = {
        id: Date.now(),
        name: name.trim(),
        price: price,
        image: image.trim()
    };

    products.push(product);

    saveProducts();

    displayProducts();

    displaySellerProducts();

    document.getElementById("pname").value = "";
    document.getElementById("pprice").value = "";
    document.getElementById("pimage").value = "";

}

// Seller panel: Edit product
function editProduct(id) {

    let product = products.find(p => p.id === id);

    let name = prompt("Enter new product name", product.name);

    if (name === null) return;

    let price = prompt("Enter new price", product.price);

    if (price === null) return;

    let newPrice = Number(price);

    if (!name.trim() ||
        price.trim() === "" ||
        !Number.isFinite(newPrice) ||
        newPrice < 0) {
        alert("Invalid product details");
        return;
    }

    product.name = name.trim();
    product.price = newPrice;

    saveProducts();

    displayProducts();
    displaySellerProducts();

}

// Display seller products
function displaySellerProducts() {

    let list = document.getElementById("sellerProducts");

    list.innerHTML = "";

    products.forEach(product => {

        list.innerHTML += `
            <div class="cart-item">

                ${product.name} - ₹${product.price}

                <button onclick="editProduct(${product.id})">
                    Edit
                </button>

            </div>
        `;

    });

}

// Navigation
function showSection(sectionId) {

    document.querySelectorAll("body > section")
        .forEach(section => {
            section.classList.add("hidden");
        });

    document.getElementById(sectionId)
        .classList.remove("hidden");

    if (sectionId === "cart") displayCart();

    if (sectionId === "orders") displayOrders();

    if (sectionId === "admin") displaySellerProducts();

}

// Initial display
saveProducts();
displayProducts();
