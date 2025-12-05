// ==============================
// === CART & MODAL HANDLING ====
// ==============================

// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const sideCart = document.getElementById("side-cart");
const sideCartBackdrop = document.getElementById("side-cart-backdrop");
const cartBtn = document.getElementById("cart-btn");
const closeCartBtn = document.getElementById("close-cart");
const cartCount = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("side-cart-items");
const cartTotal = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart");
const checkoutBtn = document.getElementById("checkout-btn");

// Modal elements
const productModal = document.getElementById("product-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDesc = document.getElementById("modal-desc");
const modalClose = document.getElementById("modal-close");
const addToCartBtn = document.getElementById("add-to-cart");

let currentProduct = null; // store clicked product

// ==============================
// === OPEN / CLOSE CART ========
// ==============================

function openCart() {
  sideCart.classList.add("open");
  sideCartBackdrop.classList.add("show");
}

function closeCart() {
  sideCart.classList.remove("open");
  sideCartBackdrop.classList.remove("show");
}

cartBtn?.addEventListener("click", openCart);
closeCartBtn?.addEventListener("click", closeCart);
sideCartBackdrop?.addEventListener("click", closeCart);

// ==============================
// === UPDATE CART DISPLAY ======
// ==============================

function updateCart() {
  cartItemsContainer.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const div = document.createElement("div");
    div.classList.add("side-cart-item");

    div.innerHTML = `
      <img src="${item.img}">
      <div class="side-cart-item-info">
        <h4>${item.name}</h4>
        <p>Varian: Rp ${item.price.toLocaleString()}</p>
      </div>

      <button class="btn-prem small remove-btn" data-index="${index}">
        Hapus
      </button>
    `;

    cartItemsContainer.appendChild(div);
  });

  cartTotal.textContent = "Rp" + total.toLocaleString();
  cartCount.textContent = cart.length;

  localStorage.setItem("cart", JSON.stringify(cart));

  // add remove event
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", function () {
      let i = this.dataset.index;
      cart.splice(i, 1);
      updateCart();
    });
  });
}

updateCart();

// ==============================
// === CLEAR CART ===============
// ==============================

clearCartBtn?.addEventListener("click", () => {
  cart = [];
  updateCart();
});

// ==============================
// === CHECKOUT WA ==============
// ==============================

checkoutBtn?.addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Keranjang masih kosong!");
    return;
  }

  let message = "Halo, saya ingin order parfum berikut:%0A%0A";

  cart.forEach((item, i) => {
    message += `${i + 1}. ${item.name} - Rp ${item.price.toLocaleString()}%0A`;
  });

  let total = cart.reduce((sum, item) => sum + item.price, 0);
  message += `%0ATotal: Rp ${total.toLocaleString()}`;

  window.open(`https://wa.me/6285717243595?text=${message}`, "_blank");
});

// ==============================
// === HANDLE PRODUCT MODAL =====
// ==============================

// Add event listeners for cards (Lihat + Add to Cart)
function initProductButtons() {
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const img = card.querySelector("img").src;
    const name = card.querySelector("h3").innerText;
    const desc = card.querySelector("p").innerText;

    // Tombol LIHAT
    card.querySelector(".lihat-btn").addEventListener("click", () => {
      currentProduct = { img, name, desc };

      modalImg.src = img;
      modalTitle.textContent = name;
      modalDesc.textContent = desc;

      productModal.classList.add("show");
    });

    // Tombol ADD → buka modal varian
    card.querySelector(".add-btn").addEventListener("click", () => {
      currentProduct = { img, name, desc };

      modalImg.src = img;
      modalTitle.textContent = name;
      modalDesc.textContent = desc;

      productModal.classList.add("show");
    });
  });
}

initProductButtons();

// Close modal
modalClose?.addEventListener("click", () => {
  productModal.classList.remove("show");
});

window.addEventListener("click", e => {
  if (e.target === productModal) {
    productModal.classList.remove("show");
  }
});

// ==============================
// === ADD TO CART FROM MODAL ===
// ==============================

addToCartBtn?.addEventListener("click", () => {
  const selectedVar = document.querySelector('input[name="variant"]:checked').value;

  cart.push({
    img: currentProduct.img,
    name: currentProduct.name,
    price: Number(selectedVar)
  });

  productModal.classList.remove("show");

  updateCart();
  openCart();
});
