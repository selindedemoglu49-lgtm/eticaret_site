// 👉 TÜM RESİMLER BURADA (SADECE DOSYA ADLARI)
const imageFiles = [
  "allık-1.jpg",
  "allık-3.jpg",
  "allık-4.jpg",
  "allık-5.jpg",
  "cleanser-1.jpg",
  "fırçalar-1.jpg",
  "fondöten-1.jpg",
  "fondöten-2.jpg",
  "lipstick-1.jpg",
  "lipstick-2.jpg",
  "maske-1.jpg",
  "maske-2.jpg",
  "maske-3.jpg",
  "maske-4.jpg",
  "nemlendirici-1.jpg",
  "nemlendirici-2.jpg",
  "nemlendirici-3.jpg",
  "nemlendirici-4.jpg",
  "nemlendirici-5.jpg",
  "nemlendirici-6.jpg",
  "nemlendirici-7.jpg",
  "serum-1.jpg",
  "serum-2.jpg",
  "tonik-1.jpg",
  "tonik-2.jpg",
  "tonik-3.jpg",
  "tonik-4.jpg",
  "tonik-5.jpg",
];

// PRODUCTS
const products = imageFiles.map((img, i) => ({
  id: i + 1,
  name: img.replace(".jpg", ""),
  price: 20 + (i % 5) * 5,
  image: "images/" + img
}));

let cart = [];
let favorites = [];

// RENDER PRODUCTS
const productList = document.getElementById("product-list");

products.forEach(p => {
  productList.innerHTML += `
    <div class="product">
      <img src="${p.image}">
      <h4>${p.name}</h4>
      <p>$${p.price}</p>
      <button onclick='addToCart(${JSON.stringify(p)})'>Add to Cart</button>
      <button onclick='addToFav(${JSON.stringify(p)})'>❤️</button>
    </div>
  `;
});

// CART
function addToCart(p) {
  cart.push(p);
  renderCart();
}

function removeFromCart(i) {
  cart.splice(i, 1);
  renderCart();
}

function renderCart() {
  const items = document.getElementById("cartItems");
  const totalEl = document.getElementById("cartTotal");
  items.innerHTML = "";
  let total = 0;

  cart.forEach((p, i) => {
    total += p.price;
    items.innerHTML += `
      <div>${p.name} - $${p.price}
      <button onclick="removeFromCart(${i})">❌</button></div>
    `;
  });

  totalEl.innerText = total;
  document.getElementById("cartCount").innerText = cart.length;
}

// FAVORITES
function addToFav(p) {
  if (!favorites.find(f => f.id === p.id)) {
    favorites.push(p);
    renderFav();
  }
}

function removeFromFav(i) {
  favorites.splice(i, 1);
  renderFav();
}

function renderFav() {
  const fav = document.getElementById("favItems");
  fav.innerHTML = "";

  favorites.forEach((p, i) => {
    fav.innerHTML += `
      <div>${p.name}
      <button onclick="removeFromFav(${i})">❌</button></div>
    `;
  });

  document.getElementById("favCount").innerText = favorites.length;
}

// PAYMENT
function pay() {
  document.getElementById("paymentMessage").innerText = "✅ Payment Successful";
}

// 🦋 BUTTERFLIES
for (let i = 0; i < 15; i++) {
  const b = document.createElement("div");
  b.className = "butterfly";
  b.innerText = "🦋";
  b.style.left = Math.random() * 100 + "vw";
  b.style.animationDuration = (6 + Math.random() * 8) + "s";
  document.body.appendChild(b);
}