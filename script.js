// ==============================
// STYLEHUB - SCRIPT.JS (PART 1)
// ==============================

const products = [
{
id:1,
name:"Men's T-Shirt",
category:"men",
price:599,
image:"images/men1.jpg",
description:"Comfortable cotton t-shirt."
},
{
id:2,
name:"Men's Jeans",
category:"men",
price:1299,
image:"images/men2.jpg",
description:"Slim fit blue jeans."
},
{
id:3,
name:"Men's Hoodie",
category:"men",
price:1499,
image:"images/men3.jpg",
description:"Warm winter hoodie."
},
{
id:4,
name:"Women's Dress",
category:"women",
price:999,
image:"images/women1.jpg",
description:"Elegant party dress."
},
{
id:5,
name:"Women's Top",
category:"women",
price:699,
image:"images/women2.jpg",
description:"Stylish casual top."
},
{
id:6,
name:"Women's Handbag",
category:"women",
price:1599,
image:"images/women3.jpg",
description:"Premium leather handbag."
},
{
id:7,
name:"Kids T-Shirt",
category:"kids",
price:399,
image:"images/kids1.jpg",
description:"Soft cotton kids t-shirt."
},
{
id:8,
name:"Kids Dress",
category:"kids",
price:799,
image:"images/kids2.jpg",
description:"Beautiful kids dress."
},
{
id:9,
name:"Kids Jacket",
category:"kids",
price:999,
image:"images/kids3.jpg",
description:"Warm winter jacket."
},
{
id:10,
name:"Sports Shoes",
category:"shoes",
price:1999,
image:"images/shoes1.jpg",
description:"Comfortable running shoes."
},
{
id:11,
name:"Smart Watch",
category:"accessories",
price:2499,
image:"images/watch.jpg",
description:"Latest smart watch."
},
{
id:12,
name:"Sunglasses",
category:"accessories",
price:899,
image:"images/sunglasses.jpg",
description:"UV protected sunglasses."
}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function displayProducts(list = products){

const productContainer = document.getElementById("products");

if(!productContainer) return;

productContainer.innerHTML = "";

list.forEach(product=>{

productContainer.innerHTML += `

<div class="card">

<img src="${product.image}" alt="${product.name}">

<h3>${product.name}</h3>

<p>${product.description}</p>

<h4>₹${product.price}</h4>

<button onclick="viewProduct(${product.id})">
View Details
</button>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

<button onclick="addToWishlist(${product.id})">
Wishlist
</button>

</div>

`;

});

}

displayProducts();

function updateCartCount(){

const count = document.getElementById("cart-count");

if(count){

count.innerText = cart.length;

}

}

updateCartCount();
// ==============================
// STYLEHUB - SCRIPT.JS (PART 2)
// Search & Filter
// ==============================

// Search Products
function searchProduct() {

    const search = document
        .getElementById("search")
        .value
        .toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(search)
    );

    displayProducts(filteredProducts);
}

// Filter Products
function filterProducts(category) {

    if (category === "all") {
        displayProducts(products);
        return;
    }

    const filteredProducts = products.filter(product =>
        product.category === category
    );

    displayProducts(filteredProducts);
}

// Get Product By ID
function getProductById(id) {

    return products.find(product => product.id === id);

}

// View Product Details
function viewProduct(id) {

    localStorage.setItem("selectedProduct", id);

    window.location.href = "product-details.html";

}

// Load Product Details
function loadProductDetails() {

    const id = Number(localStorage.getItem("selectedProduct"));

    if (!id) return;

    const product = getProductById(id);

    if (!product) return;

    const image = document.getElementById("product-image");
    const name = document.getElementById("product-name");
    const price = document.getElementById("product-price");
    const description = document.getElementById("product-description");

    if (image) image.src = product.image;
    if (name) name.textContent = product.name;
    if (price) price.textContent = "₹" + product.price;
    if (description) description.textContent = product.description;

}

// Automatically load details on product-details.html
loadProductDetails();
// ==============================
// STYLEHUB - SCRIPT.JS (PART 3)
// CART FUNCTIONS
// ==============================

// Add To Cart
function addToCart(id) {

    const product = getProductById(id);

    if (!product) return;

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert(product.name + " added to cart!");
}

// Display Cart
function displayCart() {

    const cartContainer = document.getElementById("cart-items");

    if (!cartContainer) return;

    cartContainer.innerHTML = "";

    if (cart.length === 0) {

        cartContainer.innerHTML =
        "<h2 class='empty-message'>Your cart is empty.</h2>";

        updateTotal();

        return;
    }

    cart.forEach((item, index) => {

        cartContainer.innerHTML += `

        <div class="card">

            <img src="${item.image}" alt="${item.name}">

            <h3>${item.name}</h3>

            <p>${item.description}</p>

            <h4>₹${item.price}</h4>

            <button onclick="removeFromCart(${index})">
                Remove
            </button>

        </div>

        `;

    });

    updateTotal();
}

// Remove From Cart
function removeFromCart(index) {

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    displayCart();
}

// Clear Cart
function clearCart() {

    if (confirm("Are you sure you want to clear the cart?")) {

        cart = [];

        localStorage.setItem("cart", JSON.stringify(cart));

        updateCartCount();

        displayCart();
    }
}

// Update Total Price
function updateTotal() {

    const totalElement = document.getElementById("total-price");
    const finalElement = document.getElementById("final-total");

    if (!totalElement || !finalElement) return;

    let total = 0;

    cart.forEach(item => {

        total += item.price;

    });

    totalElement.innerText = total;
    finalElement.innerText = total;
}

// Apply Coupon
function applyCoupon() {

    const coupon = document.getElementById("coupon").value.trim();

    const total =
        Number(document.getElementById("total-price").innerText);

    const discountElement =
        document.getElementById("discount");

    const finalElement =
        document.getElementById("final-total");

    let discount = 0;

    if (coupon === "SAVE10") {

        discount = total * 0.10;

    } else if (coupon !== "") {

        alert("Invalid Coupon Code");

    }

    discountElement.innerText = discount.toFixed(0);

    finalElement.innerText = (total - discount).toFixed(0);
}

// Automatically Load Cart
displayCart();
// ==============================
// STYLEHUB - SCRIPT.JS (PART 4)
// WISHLIST FUNCTIONS
// ==============================

// Add To Wishlist
function addToWishlist(id) {

    const product = getProductById(id);

    if (!product) return;

    const exists = wishlist.find(item => item.id === id);

    if (exists) {
        alert("Product is already in your wishlist.");
        return;
    }

    wishlist.push(product);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    alert(product.name + " added to wishlist!");
}

// Display Wishlist
function displayWishlist() {

    const wishlistContainer = document.getElementById("wishlist-items");

    if (!wishlistContainer) return;

    wishlistContainer.innerHTML = "";

    if (wishlist.length === 0) {

        wishlistContainer.innerHTML =
        "<h2 class='empty-message'>Your wishlist is empty.</h2>";

        return;
    }

    wishlist.forEach((item, index) => {

        wishlistContainer.innerHTML += `

        <div class="card">

            <img src="${item.image}" alt="${item.name}">

            <h3>${item.name}</h3>

            <p>${item.description}</p>

            <h4>₹${item.price}</h4>

            <button onclick="moveToCart(${index})">
                Move To Cart
            </button>

            <button onclick="removeFromWishlist(${index})">
                Remove
            </button>

        </div>

        `;

    });
}

// Remove From Wishlist
function removeFromWishlist(index) {

    wishlist.splice(index, 1);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    displayWishlist();
}

// Move Wishlist Item To Cart
function moveToCart(index) {

    cart.push(wishlist[index]);

    localStorage.setItem("cart", JSON.stringify(cart));

    wishlist.splice(index, 1);

    localStorage.setItem("wishlist", JSON.stringify(wishlist));

    updateCartCount();

    displayWishlist();

    alert("Product moved to cart successfully!");
}

// Add Current Product To Wishlist
function addCurrentProductToWishlist() {

    const id = Number(localStorage.getItem("selectedProduct"));

    addToWishlist(id);

}

// Add Current Product To Cart
function addCurrentProductToCart() {

    const id = Number(localStorage.getItem("selectedProduct"));

    addToCart(id);

}

// Automatically Load Wishlist
displayWishlist();
// ==============================
// STYLEHUB - SCRIPT.JS (PART 5)
// CHECKOUT & ORDERS
// ==============================

// Load Orders
let orders = JSON.parse(localStorage.getItem("orders")) || [];

// Place Order
function placeOrder(event) {

    if (event) {
        event.preventDefault();
    }

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("name")?.value.trim();
    const email = document.getElementById("email")?.value.trim();
    const phone = document.getElementById("phone")?.value.trim();
    const address = document.getElementById("address")?.value.trim();
    const payment = document.getElementById("payment")?.value;

    if (!name || !email || !phone || !address) {
        alert("Please fill all the fields.");
        return;
    }

    const order = {
        customerName: name,
        email: email,
        phone: phone,
        address: address,
        payment: payment,
        items: [...cart],
        total: cart.reduce((sum, item) => sum + item.price, 0),
        date: new Date().toLocaleString()
    };

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartCount();

    alert("Order placed successfully!");

    window.location.href = "orders.html";
}

// Display Orders
function displayOrders() {

    const container = document.getElementById("orders-container");

    if (!container) return;

    container.innerHTML = "";

    if (orders.length === 0) {

        container.innerHTML =
        "<h2 class='empty-message'>No orders found.</h2>";

        return;
    }

    orders.forEach((order, index) => {

        let products = "";

        order.items.forEach(item => {

            products += `
            <li>${item.name} - ₹${item.price}</li>
            `;

        });

        container.innerHTML += `

        <div class="card">

            <h3>Order #${index + 1}</h3>

            <p><strong>Date:</strong> ${order.date}</p>

            <p><strong>Name:</strong> ${order.customerName}</p>

            <p><strong>Payment:</strong> ${order.payment}</p>

            <ul>
                ${products}
            </ul>

            <h4>Total: ₹${order.total}</h4>

        </div>

        `;

    });

}

// Checkout Form
const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", placeOrder);

}

// Auto Load Orders
displayOrders();
// ==============================
// STYLEHUB - SCRIPT.JS (PART 6)
// ACCOUNT, CONTACT & INITIALIZATION
// ==============================

// Save Profile
function saveProfile(event) {

    if (event) {
        event.preventDefault();
    }

    const username = document.getElementById("username")?.value.trim();
    const email = document.getElementById("useremail")?.value.trim();
    const password = document.getElementById("password")?.value;

    if (!username || !email || !password) {
        alert("Please fill all fields.");
        return;
    }

    const profile = {
        username,
        email,
        password
    };

    localStorage.setItem("profile", JSON.stringify(profile));

    alert("Profile saved successfully.");

    loadProfile();
}

// Load Profile
function loadProfile() {

    const profileDiv = document.getElementById("profile");

    if (!profileDiv) return;

    const profile = JSON.parse(localStorage.getItem("profile"));

    if (!profile) {

        profileDiv.innerHTML =
        "<p>No profile found.</p>";

        return;
    }

    profileDiv.innerHTML = `
        <h3>Profile Information</h3>
        <p><strong>Name:</strong> ${profile.username}</p>
        <p><strong>Email:</strong> ${profile.email}</p>
    `;
}

// Logout
function logout() {

    if (confirm("Are you sure you want to logout?")) {

        localStorage.removeItem("profile");

        alert("Logged out successfully.");

        window.location.reload();
    }
}

// Contact Form
const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(e) {

        e.preventDefault();

        alert("Thank you! Your message has been sent.");

        contactForm.reset();

    });

}

// Account Form
const accountForm = document.getElementById("account-form");

if (accountForm) {

    accountForm.addEventListener("submit", saveProfile);

}

// Load Profile
loadProfile();

// Update Cart Count
updateCartCount();

// Display Products
displayProducts();

// Display Cart
displayCart();

// Display Wishlist
displayWishlist();

// Display Orders
displayOrders();

// Load Product Details
loadProductDetails();