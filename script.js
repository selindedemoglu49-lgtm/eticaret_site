const products = [
  {name:"Cream Blush", price:26, img:"allık-1.jpg"},
  {name:"Cream Blush", price:28, img:"allık-3.jpg"},
  {name:"Cream Blush", price:30, img:"allık-4.jpg"},
  {name:"Cream Blush", price:32, img:"allık-5.jpg"},

  {name:"Cleanser", price:18, img:"cleanser-1.jpg"},
  {name:"Foundation", price:34, img:"fondöten-1.jpg"},
  {name:"Foundation", price:36, img:"fondöten-2.jpg"},

  {name:"Lipstick", price:22, img:"lipstick-1.jpg"},
  {name:"Lipstick", price:24, img:"lipstick-2.jpg"},

  {name:"Face Mask", price:16, img:"maske-1.jpg"},
  {name:"Face Mask", price:18, img:"maske-2.jpg"},
  {name:"Face Mask", price:20, img:"maske-3.jpg"},
  {name:"Face Mask", price:22, img:"maske-4.jpg"},

  {name:"Moisturizer", price:26, img:"nemlendirici-1.jpg"},
  {name:"Moisturizer", price:28, img:"nemlendirici-2.jpg"},
  {name:"Moisturizer", price:30, img:"nemlendirici-3.jpg"},
  {name:"Moisturizer", price:32, img:"nemlendirici-4.jpg"},
  {name:"Moisturizer", price:34, img:"nemlendirici-5.jpg"},
  {name:"Moisturizer", price:36, img:"nemlendirici-6.jpg"},
  {name:"Moisturizer", price:38, img:"nemlendirici-7.jpg"},

  {name:"Serum", price:32, img:"serum-1.jpg"},
  {name:"Serum", price:34, img:"serum-2.jpg"},

  {name:"Toner", price:20, img:"tonik-1.jpg"},
  {name:"Toner", price:22, img:"tonik-2.jpg"},
  {name:"Toner", price:24, img:"tonik-3.jpg"},
  {name:"Toner", price:26, img:"tonik-4.jpg"},
  {name:"Toner", price:28, img:"tonik-5.jpg"}
];

const list = document.getElementById("product-list");
let cart = [];
let fav = 0;

products.forEach((p, i) => {
  list.innerHTML += `
    <div class="product">
      <img src="images/${p.img}">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart(${i})">Add to Cart</button>
      <button onclick="addFav()">❤️</button>
    </div>
  `;
});

function addToCart(i) {
  cart.push(products[i]);
  document.getElementById("cartCount").innerText = cart.length;
}

function addFav() {
  fav++;
  document.getElementById("favCount").innerText = "❤️ " + fav;
}

document.getElementById("cartBtn").onclick = () => {
  document.getElementById("cartPanel").classList.remove("hidden");
  renderCart();
};

function closeCart() {
  document.getElementById("cartPanel").classList.add("hidden");
}

function renderCart() {
  let total = 0;
  let html = "";
  cart.forEach(p => {
    html += `<p>${p.name} - $${p.price}</p>`;
    total += p.price;
  });
  document.getElementById("cartItems").innerHTML = html;
  document.getElementById("totalPrice").innerText = total;
}

document.getElementById("checkoutBtn").onclick = () => {
  document.getElementById("cartPanel").classList.add("hidden");
  document.getElementById("checkoutSection").scrollIntoView({behavior:"smooth"});
};

function completeOrder() {
  document.getElementById("success").classList.remove("hidden");
}

/* 🦋 MANY BUTTERFLIES */
for (let i = 0; i < 15; i++) {
  const b = document.createElement("div");
  b.className = "butterfly";
  b.innerText = "🦋";
  b.style.left = Math.random() * 100 + "%";
  b.style.animationDuration = (6 + Math.random() * 8) + "s";
  document.body.appendChild(b);
}
