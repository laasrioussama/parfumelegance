window.addEventListener("scroll", () => {
  const nav = document.querySelector(".ultra-nav");
  if (window.scrollY > 50) {
    nav.style.background = "rgba(0, 0, 0, 0.8)";
    nav.style.height = "80px";
    nav.style.backdropFilter = "blur(20px)";
  } else {
    nav.style.background =
      "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 100%)";
    nav.style.height = "100px";
    nav.style.backdropFilter = "none";
  }
});

function toggleMenu() {
  const menu = document.getElementById("overlayMenu");
  menu.classList.toggle("active");
}

function renderProducts() {
  products.forEach((p) => {
    const card = document.createElement("div");
    card.className = "product-card p-4 rounded-xl text-center reveal group"; // Zdna 'group' bach n-controllo l-hover
    card.innerHTML = `
            <div class="relative overflow-hidden mb-4 rounded-lg">
                <img src="${p.img}" class="h-48 mx-auto object-contain transition-transform duration-500 group-hover:scale-110" onerror="this.src='https://via.placeholder.com/150'">
            </div>
            <h3 class="font-bold text-sm uppercase tracking-wider mb-1">${p.name}</h3>
            <p class="text-gold font-bold mb-4">${p.price} DH</p>
            
            <button onclick="addToCart(event, ${p.id})" class="btn-add-cart">
                AJOUTER AU PANIER
            </button>
        `;
    card.onclick = () => updateHero(p);
    productList.appendChild(card);
  });
}

function addToCart(event, productId) {
  event.stopPropagation();

  // 1. L9a l-me3loumat dial l-produit m l-Array products
  const product = products.find((p) => p.id === productId);

  if (product) {
    // 2. Récupérer le panier actuel depuis localStorage
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // 3. Vérifier si le produit est déjà dans le panier
    const existingProduct = cart.find((item) => item.id === productId);

    if (existingProduct) {
      // Si oui, augmenter la quantité
      existingProduct.quantity += 1;
    } else {
      // Si non, ajouter le produit avec quantité 1
      cart.push({
        id: product.id,
        name: product.name,
        price: parseFloat(product.price),
        image: product.img,
        quantity: 1,
      });
    }

    // 4. Sauvegarder le panier dans localStorage
    localStorage.setItem("cart", JSON.stringify(cart));

    // 5. Beddel l-content dial l-toast
    document.getElementById("toast-img").src = product.img;
    document.getElementById("toast-name").innerText = product.name;

    // 6. Ch3el l-toast
    const toast = document.getElementById("cart-toast");
    toast.classList.add("active");

    // 7. Update l-Count dial Panier f l-Nav
    updateCartCount();

    // 8. Khbeha men be3d 3 seconds
    setTimeout(() => {
      toast.classList.remove("active");
    }, 3000);
  }
}

// Fonction pour mettre à jour le compteur du panier
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartCountElement = document.querySelector(".cart-count");
  if (cartCountElement) {
    cartCountElement.textContent = totalItems;
  }
  const floatingCartCountElement = document.getElementById(
    "floating-cart-count"
  );
  if (floatingCartCountElement) {
    floatingCartCountElement.textContent = totalItems;
  }
}

// Fonction pour basculer la sidebar du panier
function toggleCartSidebar() {
  const sidebar = document.getElementById("cartSidebar");
  const overlay = document.getElementById("cartOverlay");
  sidebar.classList.toggle("active");
  overlay.classList.toggle("active");
  if (sidebar.classList.contains("active")) {
    loadSidebarCart();
  }
}

// Fonction pour charger les éléments du panier dans la sidebar
function loadSidebarCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const sidebarItems = document.getElementById("sidebar-cart-items");
  const sidebarTotal = document.getElementById("sidebar-total");

  if (cart.length === 0) {
    sidebarItems.innerHTML =
      '<p style="text-align: center; color: #888;">Votre panier est vide.</p>';
    sidebarTotal.textContent = "0.00 DH";
    return;
  }

  let total = 0;
  sidebarItems.innerHTML = "";

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;

    const itemElement = document.createElement("div");
    itemElement.className = "cart-item";
    itemElement.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-item-details">
        <h4>${item.name}</h4>
        <p>${item.price} DH</p>
      </div>
      <div class="cart-item-quantity">
        <button class="quantity-btn" onclick="updateSidebarQuantity(${index}, -1)">-</button>
        <span>${item.quantity}</span>
        <button class="quantity-btn" onclick="updateSidebarQuantity(${index}, 1)">+</button>
      </div>
      <span class="cart-item-total">${itemTotal.toFixed(2)} DH</span>
      <button class="remove-item" onclick="removeSidebarItem(${index})">&times;</button>
    `;
    sidebarItems.appendChild(itemElement);
  });

  sidebarTotal.textContent = total.toFixed(2) + " DH";
}

// Fonction pour mettre à jour la quantité dans la sidebar
function updateSidebarQuantity(index, change) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  if (cart[index]) {
    cart[index].quantity += change;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    loadSidebarCart();
    updateCartCount();
  }
}

// Fonction pour supprimer un élément de la sidebar
function removeSidebarItem(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadSidebarCart();
  updateCartCount();
}

let currentProduct = null;

function updateHero(product) {
  currentProduct = product;
  document.getElementById("p-category").textContent = product.category;
  document.getElementById("p-title").textContent = product.name;
  document.getElementById("p-desc").textContent = product.desc;
  document.getElementById("p-price").textContent = product.price;
  document.getElementById("p-img").src = product.img;
  document.getElementById(
    "dynamic-bg"
  ).style.backgroundImage = `url(${product.bg})`;
}

const productList = document.getElementById("product-list");
const bg = document.getElementById("dynamic-bg");

// Function bach t-loadi les petits carrés dial les produits

card.innerHTML = `
    <div class="product-image-container">
        <img src="${p.img}" class="p-img">
    </div>
    <div class="p-info">
        <h3 class="p-name">${p.name}</h3>
        <p class="p-price">${p.price} DH</p>
        <button class="btn-add-cart" onclick="addToCart(event, ${p.id})">
            AJOUTER AU PANIER
        </button>
    </div>
`;

// Fach i-cliqui l-client 3la "AJOUTER AU PANIER"
document.addEventListener("click", (e) => {
  if (
    e.target.innerText === "AJOUTER AU PANIER" ||
    e.target.classList.contains("btn-cta")
  ) {
    // 1. Jbed l-m3loumat mn l-card li fiha l-bouton
    const card = e.target.closest(".product-section, .luxury-card");
    const productInfo = {
      name: card.querySelector(".title").innerText,
      price: card.querySelector(".price").innerText,
      image: card.querySelector(".hero-img").src,
      quantity: 1,
    };

    // 2. Sift l-m3loumat l-LocalStorage (Makhzen l-browser)
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check wach l-parfum déjà f-l-panier bach may-t-3awedch
    const existingProd = cart.find((item) => item.name === productInfo.name);
    if (existingProd) {
      existingProd.quantity += 1;
    } else {
      cart.push(productInfo);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // 3. Dih nishan l-la page dial l-panier li 3ndek
    window.location.href = "panier.html"; // Dir hna smiya d-la page dyalk nishan
  }
});






















// Function bach t-7el ay modal b-smit-ha
function openM(modalId) {
    document.getElementById(modalId).style.display = 'block';
    document.body.style.overflow = 'hidden'; // 7bess scroll
}

// Function bach t-sedd kolchi
function closeAllModals() {
    const modals = document.querySelectorAll('.luxury-modal');
    modals.forEach(m => m.style.display = 'none');
    document.body.style.overflow = 'auto'; // Rje3 scroll
}

// Sedd ila cliqua b-berra
window.onclick = function(event) {
    if (event.target.classList.contains('luxury-modal')) {
        closeAllModals();
    }
}

