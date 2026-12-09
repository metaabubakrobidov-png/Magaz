
"use strict";

const $ = (id) => document.getElementById(id);

const categories = [
  { name: "Noutbuklar", icon: "💻" },
  { name: "Kompyuterlar", icon: "🖥️" },
  { name: "Klaviaturalar", icon: "⌨️" },
  { name: "Sichqonchalar", icon: "🖱️" },
  { name: "Monitorlar", icon: "🖥️" },
  { name: "Quloqchinlar", icon: "🎧" },
  { name: "Mikrofonlar", icon: "🎙️" },
  { name: "Kameralar", icon: "📷" },
  { name: "Kolonkalar", icon: "🔊" },
  { name: "Printerlar", icon: "🖨️" },
  { name: "Planshetlar", icon: "📱" },
  { name: "Smartfonlar", icon: "📲" },
  { name: "Gaming", icon: "🎮" },
  { name: "Routerlar", icon: "📡" },
  { name: "Xotira qurilmalari", icon: "💾" },
  { name: "Aksessuarlar", icon: "🔌" },
  { name: "Videokartalar", icon: "🎞️" },
  { name: "Protsessorlar", icon: "⚙️" },
  { name: "Quvvat bloklari", icon: "🔋" },
  { name: "Stullar", icon: "🪑" }
];

const imagePool = {
  "Noutbuklar": "photo-1496181133206-80ce9b88a853",
  "Kompyuterlar": "photo-1587831990711-23ca6441447b",
  "Klaviaturalar": "photo-1587829741301-dc798b83add3",
  "Sichqonchalar": "photo-1527814050087-3793815479db",
  "Monitorlar": "photo-1527443224154-c4a3942d3acf",
  "Quloqchinlar": "photo-1505740420928-5e560c06d30e",
  "Mikrofonlar": "photo-1590602847861-f357a9332bbc",
  "Kameralar": "photo-1516035069371-29a1b244cc32",
  "Kolonkalar": "photo-1608043152269-423dbba4e7e1",
  "Printerlar": "photo-1612815154858-60aa4c59eaa6",
  "Planshetlar": "photo-1544244015-0df4b3ffc6b0",
  "Smartfonlar": "photo-1511707171634-5f897ff02aa9",
  "Gaming": "photo-1593305841991-05c297ba4575",
  "Routerlar": "photo-1606904825846-647eb07f5be2",
  "Xotira qurilmalari": "photo-1597872200969-2b65d56bd16b",
  "Aksessuarlar": "photo-1523206489230-c012c64b2b48",
  "Videokartalar": "photo-1591488320449-011701bb6704",
  "Protsessorlar": "photo-1555617981-dac3880eac6e",
  "Quvvat bloklari": "photo-1587202372775-e229f172b9d7",
  "Stullar": "photo-1598300053653-5bb6c7c8d8b0"
};

const productNames = {
  "Noutbuklar": ["ASUS VivoBook 15", "Lenovo IdeaPad 3", "HP Pavilion 15", "Acer Aspire 5", "MacBook Air M2"],
  "Kompyuterlar": ["Gaming PC Ryzen 5", "Office PC Core i5", "Gaming PC RTX 4060", "Workstation Pro", "Mini PC"],
  "Klaviaturalar": ["Redragon K552", "Logitech K120", "A4Tech Bloody B120", "Royal Kludge RK61", "Razer BlackWidow"],
  "Sichqonchalar": ["Logitech G102", "Razer DeathAdder", "Bloody A70", "Logitech MX Master", "HyperX Pulsefire"],
  "Monitorlar": ["Samsung 24 FHD", "LG UltraGear 27", "ASUS TUF Gaming", "AOC 24G2", "Xiaomi Monitor 27"],
  "Quloqchinlar": ["Sony WH-1000XM5", "JBL Tune 510BT", "HyperX Cloud II", "Razer Kraken", "AirPods Pro"],
  "Mikrofonlar": ["Fifine K669", "Blue Yeti", "HyperX SoloCast", "Razer Seiren Mini", "Maono AU-A04"],
  "Kameralar": ["Canon EOS M50", "Sony Alpha A6400", "Nikon D3500", "Logitech C920", "GoPro Hero"],
  "Kolonkalar": ["JBL Flip 6", "Sony SRS-XB23", "Logitech Z213", "Harman Kardon", "Redragon GS500"],
  "Printerlar": ["HP LaserJet 107a", "Canon Pixma G3411", "Epson L3250", "Brother HL-L2350", "HP Smart Tank"],
  "Planshetlar": ["iPad 10th Gen", "Samsung Tab S9", "Xiaomi Pad 6", "Lenovo Tab P12", "Huawei MatePad"],
  "Smartfonlar": ["iPhone 15", "Samsung Galaxy S24", "Xiaomi Redmi Note 13", "Google Pixel 8", "OnePlus 12"],
  "Gaming": ["PlayStation 5", "Xbox Series X", "Nintendo Switch", "Gamepad Pro", "Gaming Headset"],
  "Routerlar": ["TP-Link Archer C6", "Xiaomi Router AX3000", "Keenetic Extra", "ASUS RT-AX55", "TP-Link Deco"],
  "Xotira qurilmalari": ["Kingston SSD 1TB", "Samsung T7 1TB", "WD Blue 2TB", "SanDisk USB 128GB", "Kingston NV2"],
  "Aksessuarlar": ["USB-C Hub 7-in-1", "Laptop Stand", "Wireless Charger", "USB-C Cable", "Laptop Bag"],
  "Videokartalar": ["RTX 4060 8GB", "RTX 4070 Super", "RX 7600 8GB", "RTX 3060 12GB", "RTX 4080 Super"],
  "Protsessorlar": ["Intel Core i5-13400F", "Intel Core i7-13700K", "AMD Ryzen 5 7600", "AMD Ryzen 7 7800X3D", "Intel Core i9-14900K"],
  "Quvvat bloklari": ["Corsair 650W", "DeepCool 750W", "Cooler Master 850W", "Thermaltake 600W", "ASUS ROG 1000W"],
  "Stullar": ["Gaming Chair Pro", "Ergonomic Office Chair", "Razer Iskur", "Cougar Armor", "DXRacer Formula"]
};

const basePrices = [
  4500000, 5200000, 6100000, 7200000, 9800000,
  3500000, 4200000, 5600000, 6800000, 8900000,
  250000, 350000, 490000, 750000, 1200000,
  120000, 280000, 450000, 650000, 900000
];

const products = [];
let productId = 1;

categories.forEach((category, categoryIndex) => {
  productNames[category.name].forEach((name, index) => {
    products.push({
      id: productId++,
      name,
      category: category.name,
      price: basePrices[categoryIndex] + index * Math.round(basePrices[categoryIndex] * 0.17),
      image: `https://images.unsplash.com/${imagePool[category.name]}?auto=format&fit=crop&w=700&q=80`,
      description: `${name} — zamonaviy texnologiyalar asosida yaratilgan sifatli mahsulot. Kundalik foydalanish va yuqori unumdorlik uchun ajoyib tanlov.`
    });
  });
});

let cart = JSON.parse(localStorage.getItem("technova_cart") || "[]");

const formatPrice = (price) =>
  new Intl.NumberFormat("uz-UZ").format(price) + " so‘m";

function saveCart() {
  localStorage.setItem("technova_cart", JSON.stringify(cart));
}

function toast(message) {
  const el = $("toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => el.classList.remove("show"), 2500);
}

function renderCategories() {
  $("categoryGrid").innerHTML = categories.map(category => `
    <button class="category-card" data-category="${category.name}">
      <span class="emoji">${category.icon}</span>
      <strong>${category.name}</strong>
    </button>
  `).join("");

  $("categoryFilter").innerHTML =
    '<option value="all">Barcha kategoriyalar</option>' +
    categories.map(c => `<option value="${c.name}">${c.name}</option>`).join("");

  document.querySelectorAll(".category-card").forEach(card => {
    card.addEventListener("click", () => {
      $("categoryFilter").value = card.dataset.category;
      renderProducts();
      $("products").scrollIntoView({ behavior: "smooth" });
      document.querySelectorAll(".category-card").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
    });
  });
}

function getFilteredProducts() {
  const query = $("searchInput").value.trim().toLowerCase();
  const category = $("categoryFilter").value;
  const sort = $("sortFilter").value;

  let result = products.filter(product => {
    const matchesText = product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);
    const matchesCategory = category === "all" || product.category === category;
    return matchesText && matchesCategory;
  });

  if (sort === "cheap") result.sort((a, b) => a.price - b.price);
  if (sort === "expensive") result.sort((a, b) => b.price - a.price);
  if (sort === "name") result.sort((a, b) => a.name.localeCompare(b.name));

  return result;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  $("productTotal").textContent = `${filtered.length} ta mahsulot`;
  $("emptyState").hidden = filtered.length !== 0;

  $("productGrid").innerHTML = filtered.map(product => `
    <article class="product-card">
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-tag">${product.category}</span>
      </div>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <h3>${product.name}</h3>
        <div class="product-price">${formatPrice(product.price)}</div>
        <div class="product-actions">
          <button class="add-btn" data-add="${product.id}">Savatga qo‘shish</button>
          <button data-detail="${product.id}" aria-label="Batafsil">↗</button>
        </div>
      </div>
    </article>
  `).join("");

  document.querySelectorAll("[data-add]").forEach(button => {
    button.addEventListener("click", () => addToCart(Number(button.dataset.add)));
  });

  document.querySelectorAll("[data-detail]").forEach(button => {
    button.addEventListener("click", () => showProduct(Number(button.dataset.detail)));
  });
}

function addToCart(id) {
  const item = cart.find(product => product.id === id);
  if (item) item.quantity++;
  else cart.push({ id, quantity: 1 });
  saveCart();
  renderCart();
  toast("Mahsulot savatga qo‘shildi!");
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  $("cartCount").textContent = count;
  $("cartTotal").textContent = formatPrice(total);

  if (!cart.length) {
    $("cartItems").innerHTML = '<p class="empty-state">Savatingiz hozircha bo‘sh.</p>';
    return;
  }

  $("cartItems").innerHTML = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    if (!product) return "";
    return `
      <div class="cart-item">
        <img src="${product.image}" alt="${product.name}">
        <div class="cart-item-info">
          <h4>${product.name}</h4>
          <p>${formatPrice(product.price * item.quantity)}</p>
          <div class="quantity">
            <button data-minus="${product.id}">−</button>
            <span>${item.quantity}</span>
            <button data-plus="${product.id}">+</button>
            <button data-remove="${product.id}" title="O‘chirish">✕</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  document.querySelectorAll("[data-minus]").forEach(btn => {
    btn.addEventListener("click", () => changeQuantity(Number(btn.dataset.minus), -1));
  });
  document.querySelectorAll("[data-plus]").forEach(btn => {
    btn.addEventListener("click", () => changeQuantity(Number(btn.dataset.plus), 1));
  });
  document.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => {
      cart = cart.filter(item => item.id !== Number(btn.dataset.remove));
      saveCart();
      renderCart();
    });
  });
}

function changeQuantity(id, amount) {
  const item = cart.find(p => p.id === id);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(p => p.id !== id);
  saveCart();
  renderCart();
}

function openCart() {
  $("cartDrawer").classList.add("open");
  $("overlay").classList.add("show");
}
function closeCart() {
  $("cartDrawer").classList.remove("open");
  $("overlay").classList.remove("show");
}

function showProduct(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  $("productDetails").innerHTML = `
    <img src="${product.image}" alt="${product.name}">
    <span class="product-category">${product.category}</span>
    <h2>${product.name}</h2>
    <p>${product.description}</p>
    <h3 class="product-price">${formatPrice(product.price)}</h3>
    <button class="primary-btn full-btn" id="detailAddBtn">Savatga qo‘shish</button>
  `;
  $("productModal").classList.add("show");
  $("overlay").classList.add("show");
  $("detailAddBtn").addEventListener("click", () => {
    addToCart(id);
    $("productModal").classList.remove("show");
    $("overlay").classList.remove("show");
  });
}

function closeModals() {
  $("productModal").classList.remove("show");
  $("checkoutModal").classList.remove("show");
  $("overlay").classList.remove("show");
}

$("searchInput").addEventListener("input", renderProducts);
$("categoryFilter").addEventListener("change", renderProducts);
$("sortFilter").addEventListener("change", renderProducts);

$("cartBtn").addEventListener("click", openCart);
$("closeCart").addEventListener("click", closeCart);
$("overlay").addEventListener("click", () => {
  closeCart();
  closeModals();
});
$("closeProduct").addEventListener("click", closeModals);
$("closeCheckout").addEventListener("click", closeModals);

$("checkoutBtn").addEventListener("click", () => {
  if (!cart.length) {
    toast("Avval savatga mahsulot qo‘shing!");
    return;
  }
  closeCart();
  $("checkoutModal").classList.add("show");
  $("overlay").classList.add("show");
});

$("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = form.get("name");
  const phone = form.get("phone");
  const address = form.get("address");

  const orderLines = cart.map(item => {
    const product = products.find(p => p.id === item.id);
    return `${product.name} x ${item.quantity}`;
  }).join("\n");

  const total = cart.reduce((sum, item) => {
    const product = products.find(p => p.id === item.id);
    return sum + product.price * item.quantity;
  }, 0);

  alert(
    `Rahmat, ${name}!\n\n` +
    `Buyurtmangiz qabul qilindi (demo).\n` +
    `Telefon: ${phone}\nManzil: ${address}\n\n` +
    `${orderLines}\n\nJami: ${formatPrice(total)}`
  );

  cart = [];
  saveCart();
  renderCart();
  closeModals();
  event.currentTarget.reset();
  toast("Demo buyurtma yaratildi!");
});

$("themeBtn").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  $("themeBtn").textContent = dark ? "☀" : "☾";
  localStorage.setItem("technova_theme", dark ? "dark" : "light");
});

if (localStorage.getItem("technova_theme") === "dark") {
  document.body.classList.add("dark");
  $("themeBtn").textContent = "☀";
}

renderCategories();
renderProducts();
renderCart();
