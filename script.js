
const products = [
  {
    id: 1,
    name: "boAt Rockerz 480 Bluetooth Headphones",
    price: 1499,
    image:" https://m.media-amazon.com/images/I/71q-M4w+fSL._AC_.jpg"
  },
  {
    id: 2,
    name: "boAt Wave Fury Smartwatch",
    price: 999,
    image: "https://m.media-amazon.com/images/I/71f5Eu5lJSL._SL1500_.jpg"
  },
  {
    id: 3,
    name: "Zebronics Zeb-Transformer-M Gaming Mouse",
    price: 299,
    image: "https://m.media-amazon.com/images/I/61LtuGzXeaL._SL1500_.jpg"
  },
  {
    id: 4,
    name: "STRIFF Adjustable Laptop Stand",
    price: 297,
    image: "https://m.media-amazon.com/images/S/aplus-media-library-service-media/7f83fc4d-165e-40e0-aa81-d3c2a76a38f0.__CR0,0,970,600_PT0_SX970_V1___.jpg"
  },
  {
    id: 5,
    name: "SanDisk Ultra 1TB SSD",
    price: 5999,
    image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/5969/5969508cv13d.jpg"
  },
  {
    id: 6,
    name: "EMEET C960 1080p Webcam",
    price: 2499,
    image: "https://images-na.ssl-images-amazon.com/images/I/71tsHOKqeyL._AC_SL1500_.jpg"
  },
  {
    id: 7,
    name: "Philips Hue Smart Bulb (2-Pack)",
    price: 1899,
    image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6472/6472233cv12d.jpg"
  },
  {
    id: 8,
    name: "Redragon K628 RGB Gaming Keyboard",
    price: 2299,
    image: "https://computia.me/wp-content/uploads/2023/04/71l3HqQ1PqL._AC_SL1500_.jpg"
  },
  {
    id: 9,
    name: "JBL Vibe Beam Wireless Earbuds",
    price: 3499,
    image: "https://pisces.bbystatic.com/image2/BestBuy_US/images/products/6533/6533939cv13d.jpg"
  },
  {
    id: 10,
    name: "Anker PowerCore 10000mAh Portable Charger",
    price: 1799,
    image: "https://m.media-amazon.com/images/I/61LN69va5IL._AC_SL1500_.jpg"
  },
  {
    id: 11,
    name: "WD 4TB External Hard Drive",
    price: 6999,
    image: "https://www.bournesuperstore.com.au/assets/full/HXWD-ELM25-4TB.jpg?20210309043638"
  },
  {
    id: 12,
    name: "Lamicall Adjustable Phone Stand",
    price: 499,
    image: "https://m.media-amazon.com/images/I/61Mf+cS8a+L._AC_.jpg"
  },
    
];

let cart = [];

function renderProducts() {
  const productsContainer = document.getElementById("products");
  productsContainer.innerHTML = "";

  products.forEach(product => {
    const div = document.createElement("div");
    div.className = "product";
    div.id = `product-${product.id}`;
    const cartItem = cart.find(item => item.id === product.id);
    div.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>₹${product.price}</p>
      <div class="product-controls">
        ${cartItem ? `
          <div class="inline-controls">
            <button onclick="changeQty(${product.id}, -1)">−</button>
            <span>${cartItem.qty}</span>
            <button onclick="changeQty(${product.id}, 1)">+</button>
          </div>
        ` : `
          <button onclick="addToCart(${product.id})">Add to Cart</button>
        `}
      </div>
    `;
    productsContainer.appendChild(div);
  });
}

function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCart();
  renderProducts();
}

function changeQty(productId, delta) {
  const item = cart.find(p => p.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(p => p.id !== productId);
  }
  updateCart();
  renderProducts();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  const cartTotal = document.getElementById("cart-total");

  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `<span>${item.name} - ₹${item.price} x ${item.qty}</span>`;
    cartItems.appendChild(li);
    total += item.price * item.qty;
  });

  cartTotal.textContent = total;
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }
  alert("Thank you for your purchase!");
  cart = [];
  updateCart();
  renderProducts();
}

function toggleCart() {
  const cartSection = document.getElementById("cart");
  cartSection.classList.toggle("hidden");
}

renderProducts();