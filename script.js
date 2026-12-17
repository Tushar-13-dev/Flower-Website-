// =====================================================
// 1. PRODUCT LIST (our "database")
// =====================================================
var products = [
  { id: 1,  name: "Red Rose Bouquet",   price: 599,  category: "flowers", img: "images/products/rose.jpg" },
  { id: 2,  name: "Sunflower Bunch",    price: 449,  category: "flowers", img: "images/products/sunflower.jpg" },
  { id: 3,  name: "Pink Tulips",        price: 699,  category: "flowers", img: "images/products/tulips.jpg" },
  { id: 4,  name: "White Lily Bouquet", price: 749,  category: "flowers", img: "images/products/lily.jpg" },
  { id: 5,  name: "Teddy Bear",         price: 499,  category: "gifts",   img: "images/products/teddy.jpg" },
  { id: 6,  name: "Chocolate Box",      price: 399,  category: "gifts",   img: "images/products/chocolate.jpg" },
  { id: 7,  name: "Birthday Cake",      price: 799,  category: "gifts",   img: "images/products/cake.jpg" },
  { id: 8,  name: "Scented Candle",     price: 349,  category: "gifts",   img: "images/products/candles.jpg" },
  { id: 9,  name: "Roses + Chocolates", price: 999,  category: "combos",  img: "images/products/combo1.jpg" },
  { id: 10, name: "Flowers + Teddy",    price: 1199, category: "combos",  img: "images/products/combo2.jpg" },
  { id: 11, name: "Anniversary Combo",  price: 1499, category: "combos",  img: "images/products/combo3.jpg" },
  { id: 12, name: "Birthday Surprise",  price: 1299, category: "combos",  img: "images/products/combo4.jpg" }
];

var currentCategory = "all";


// =====================================================
// 2. NAVBAR AND FOOTER (written once, used on every page)
// =====================================================
function loadHeader() {
  var page = location.pathname.split("/").pop();
  if (page === "") { page = "index.html"; }

  var links = [
    ["index.html", "Home"],
    ["shop.html", "Shop"],
    ["about.html", "About"],
    ["contact.html", "Contact"]
  ];

  var menu = "";
  for (var i = 0; i < links.length; i++) {
    var cls = (links[i][0] === page) ? "active" : "";
    menu += '<a href="' + links[i][0] + '" class="' + cls + '">' + links[i][1] + '</a>';
  }

  var user = localStorage.getItem("currentUser");
  var userPart = "";
  if (user) {
    userPart = '<span class="hello">Hi, ' + user + '</span><a href="#" onclick="logout()">Logout</a>';
  } else {
    userPart = '<a href="login.html">Login</a>';
  }

  var html = "";
  html += '<a href="index.html" class="logo">🌸 Bloom & Gift</a>';
  html += '<nav id="menu">' + menu + '</nav>';
  html += '<div class="nav-right">';
  html += userPart;
  html += '<a href="cart.html" class="cart-btn">🛒 Cart (<span id="cartCount">0</span>)</a>';
  html += '<button id="menuBtn" onclick="toggleMenu()">☰</button>';
  html += '</div>';

  document.getElementById("header").innerHTML = html;
  updateCartCount();
}

function loadFooter() {
  var html = "";
  html += '<div class="footer-grid">';
  html += '  <div><h3>🌸 Bloom & Gift</h3><p>Fresh flowers and thoughtful gifts, delivered with love.</p></div>';
  html += '  <div><h3>Quick Links</h3><a href="index.html">Home</a><a href="shop.html">Shop</a><a href="about.html">About Us</a><a href="contact.html">Contact</a></div>';
  html += '  <div><h3>Contact</h3><p>📍 13 Walkers street Civil lines Nagpur</p><p>📞 +91 9322508740</p><p>✉️ hello@bloomandgift.com</p>';
  html += '  <a href="https://www.instagram.com/bloomandgift_official" target="_blank">📸 @bloomandgift_official</a></div>';
  html += '</div>';
  html += '<p class="copyright">© ' + new Date().getFullYear() + ' Bloom & Gift. All rights reserved. | Made for Internship Seminar</p>';

  document.getElementById("footer").innerHTML = html;
}

function toggleMenu() {
  document.getElementById("menu").classList.toggle("show");
}


// =====================================================
// 3. SHOW PRODUCTS
// =====================================================
function showProducts(list, elementId) {
  var html = "";

  for (var i = 0; i < list.length; i++) {
    var p = list[i];

    html += '<div class="product">';
    html += '  <img src="' + p.img + '" alt="' + p.name + '">';
    html += '  <div class="product-info">';
    html += '    <p class="tag">' + p.category + '</p>';
    html += '    <h3>' + p.name + '</h3>';
    html += '    <p class="price">₹' + p.price + '</p>';
    html += '    <div class="product-buttons">';
    html += '      <button class="add-btn" onclick="addToCart(' + p.id + ')">Add to Cart</button>';
    html += '      <button class="buy-btn" onclick="buyNow(' + p.id + ')">Buy Now</button>';
    html += '    </div>';
    html += '  </div>';
    html += '</div>';
  }

  if (list.length === 0) {
    html = '<p class="no-result">No products found 😢</p>';
  }

  document.getElementById(elementId).innerHTML = html;
}

// Shop page: filter by category + search
function updateProducts() {
  var searchText = document.getElementById("searchBox").value.toLowerCase();
  var result = [];

  for (var i = 0; i < products.length; i++) {
    var p = products[i];
    var categoryMatch = (currentCategory === "all" || p.category === currentCategory);
    var searchMatch = p.name.toLowerCase().indexOf(searchText) !== -1;

    if (categoryMatch && searchMatch) {
      result.push(p);
    }
  }

  showProducts(result, "productList");
}

function filterProducts(category) {
  currentCategory = category;

  var buttons = document.getElementsByClassName("filter-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
    if (buttons[i].getAttribute("data-category") === category) {
      buttons[i].classList.add("active");
    }
  }

  updateProducts();
}


// =====================================================
// 4. CART (saved in localStorage so it works on all pages)
// =====================================================
function getCart() {
  var saved = localStorage.getItem("cart");
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  var cart = getCart();
  var count = 0;
  for (var i = 0; i < cart.length; i++) {
    count = count + cart[i].qty;
  }
  var box = document.getElementById("cartCount");
  if (box) { box.textContent = count; }
}

function addToCart(id) {
  var cart = getCart();
  var found = false;

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty++;
      found = true;
    }
  }

  if (!found) {
    for (var j = 0; j < products.length; j++) {
      if (products[j].id === id) {
        cart.push({
          id: products[j].id,
          name: products[j].name,
          price: products[j].price,
          img: products[j].img,
          qty: 1
        });
      }
    }
  }

  saveCart(cart);
  showToast("Added to cart ✅");
}

function buyNow(id) {
  addToCart(id);
  location.href = "checkout.html";
}

function changeQty(id, change) {
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart[i].qty = cart[i].qty + change;
      if (cart[i].qty <= 0) {
        cart.splice(i, 1);
      }
      break;
    }
  }
  saveCart(cart);
  showCartPage();
}

function removeItem(id) {
  var cart = getCart();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === id) {
      cart.splice(i, 1);
      break;
    }
  }
  saveCart(cart);
  showCartPage();
}

// Calculate subtotal, delivery charge and total
function showTotals() {
  var cart = getCart();
  var subtotal = 0;

  for (var i = 0; i < cart.length; i++) {
    subtotal = subtotal + cart[i].price * cart[i].qty;
  }

  var delivery = 0;
  if (subtotal > 0 && subtotal < 999) {
    delivery = 49;
  }

  document.getElementById("subtotal").textContent = subtotal;
  document.getElementById("delivery").textContent = (delivery === 0) ? "FREE" : "₹" + delivery;
  document.getElementById("total").textContent = subtotal + delivery;
}

// Cart page
function showCartPage() {
  var cart = getCart();
  var html = "";

  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];

    html += '<div class="cart-item">';
    html += '  <img src="' + item.img + '" alt="' + item.name + '">';
    html += '  <div class="cart-info">';
    html += '    <h4>' + item.name + '</h4>';
    html += '    <p>₹' + item.price + '</p>';
    html += '    <div class="qty">';
    html += '      <button onclick="changeQty(' + item.id + ', -1)">-</button>';
    html += '      <span>' + item.qty + '</span>';
    html += '      <button onclick="changeQty(' + item.id + ', 1)">+</button>';
    html += '    </div>';
    html += '  </div>';
    html += '  <button class="remove" onclick="removeItem(' + item.id + ')">✕</button>';
    html += '</div>';
  }

  if (cart.length === 0) {
    html = '<div class="empty-cart"><h2>Your cart is empty 🛒</h2><a href="shop.html" class="btn">Start Shopping</a></div>';
    document.getElementById("cartSummary").style.display = "none";
  }

  document.getElementById("cartPage").innerHTML = html;
  showTotals();
}


// =====================================================
// 5. LOGIN AND SIGNUP (demo, saved in the browser)
// =====================================================
function showForm(type) {
  if (type === "login") {
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("signupForm").classList.add("hidden");
    document.getElementById("tabLogin").classList.add("active");
    document.getElementById("tabSignup").classList.remove("active");
  } else {
    document.getElementById("signupForm").classList.remove("hidden");
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("tabSignup").classList.add("active");
    document.getElementById("tabLogin").classList.remove("active");
  }
}

function signupUser(event) {
  event.preventDefault();

  var name = document.getElementById("signupName").value;
  var email = document.getElementById("signupEmail").value;
  var password = document.getElementById("signupPassword").value;

  if (password.length < 4) {
    alert("Password must be at least 4 characters.");
    return;
  }

  var users = JSON.parse(localStorage.getItem("users")) || [];

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      alert("This email is already registered. Please login.");
      return;
    }
  }

  users.push({ name: name, email: email, password: password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("Account created! Please login.");
  showForm("login");
}

function loginUser(event) {
  event.preventDefault();

  var email = document.getElementById("loginEmail").value;
  var password = document.getElementById("loginPassword").value;
  var users = JSON.parse(localStorage.getItem("users")) || [];

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      localStorage.setItem("currentUser", users[i].name);
      alert("Welcome, " + users[i].name + "! 🌸");
      location.href = "shop.html";
      return;
    }
  }

  alert("Wrong email or password.");
}

function logout() {
  localStorage.removeItem("currentUser");
  location.href = "index.html";
}


// =====================================================
// 6. CHECKOUT AND PAYMENT
// =====================================================
function showCheckoutSummary() {
  var user = localStorage.getItem("currentUser");
  if (!user) {
    alert("Please login to place your order.");
    location.href = "login.html";
    return;
  }

  var cart = getCart();

  if (cart.length === 0) {
    document.getElementById("checkoutBox").innerHTML =
      '<div class="empty-cart" style="width:100%"><h2>Your cart is empty 🛒</h2><a href="shop.html" class="btn">Start Shopping</a></div>';
    return;
  }

  var html = "";
  for (var i = 0; i < cart.length; i++) {
    html += '<div class="summary-item"><span>' + cart[i].name + ' × ' + cart[i].qty + '</span>';
    html += '<span>₹' + (cart[i].price * cart[i].qty) + '</span></div>';
  }

  document.getElementById("checkoutSummary").innerHTML = html;
  document.getElementById("custName").value = user;
  showTotals();
}

// Show only the selected payment box
function showPayment() {
  var method = document.querySelector('input[name="payment"]:checked').value;

  document.getElementById("pay-upi").style.display = "none";
  document.getElementById("pay-card").style.display = "none";
  document.getElementById("pay-cod").style.display = "none";

  document.getElementById("pay-" + method).style.display = "flex";
}

function placeOrder(event) {
  event.preventDefault();

  var method = document.querySelector('input[name="payment"]:checked').value;

  // simple payment checks
  if (method === "upi") {
    var upi = document.getElementById("upiId").value;
    if (upi.indexOf("@") === -1) {
      alert("Please enter a valid UPI ID.");
      return;
    }
  }

  if (method === "card") {
    var cardNumber = document.getElementById("cardNumber").value.replace(/ /g, "");
    if (cardNumber.length !== 16) {
      alert("Please enter a valid 16 digit card number.");
      return;
    }
  }

  var methodNames = { upi: "UPI", card: "Card", cod: "Cash on Delivery" };
  var orderId = "BG" + Math.floor(Math.random() * 900000 + 100000);

  // fill the success box before clearing the cart
  document.getElementById("sName").textContent = document.getElementById("custName").value;
  document.getElementById("sId").textContent = orderId;
  document.getElementById("sTotal").textContent = document.getElementById("total").textContent;
  document.getElementById("sMethod").textContent = methodNames[method];

  // clear cart and show success message
  saveCart([]);
  document.getElementById("checkoutBox").style.display = "none";
  document.getElementById("success").classList.remove("hidden");
  window.scrollTo(0, 0);
}


// =====================================================
// 7. SMALL EXTRAS
// =====================================================
function showToast(message) {
  var toast = document.getElementById("toast");
  toast.textContent = message;
  toast.style.display = "block";
  setTimeout(function () {
    toast.style.display = "none";
  }, 1500);
}


// =====================================================
// 8. RUN WHEN THE PAGE OPENS
// (each check makes sure the element exists on that page)
// =====================================================
loadHeader();
loadFooter();

// Home page: first 4 products
if (document.getElementById("featuredList")) {
  showProducts(products.slice(0, 4), "featuredList");
}

// Shop page: read ?cat=flowers from the link
if (document.getElementById("productList")) {
  var cat = location.search.replace("?cat=", "");
  if (cat === "flowers" || cat === "gifts" || cat === "combos") {
    filterProducts(cat);
  } else {
    updateProducts();
  }
}

// Cart page
if (document.getElementById("cartPage")) {
  showCartPage();
}

// Checkout page
if (document.getElementById("checkoutSummary")) {
  showCheckoutSummary();
}

// Contact form
if (document.getElementById("contactForm")) {
  document.getElementById("contactForm").onsubmit = function (event) {
    event.preventDefault();
    alert("Thank you! We will get back to you soon.");
    this.reset();
  };
}