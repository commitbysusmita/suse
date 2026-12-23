/* ==========================================================
   SUSÉ — BY SUSMITA JHA
   Interactive Storefront JavaScript (Vanilla JS + localStorage)
   ========================================================== */

/* ----------------------------------------------------------
   1. PRODUCT CATALOG DATA (Sample INR Pricing)
   ---------------------------------------------------------- */
const PRODUCTS = [
  {
    id: "web-architect-hoodie",
    name: "Night-Weave Oversized Hoodie",
    category: "Apparel",
    character: "Spider-Man",
    universe: "Spider-Verse",
    price: 4299,
    mrp: 4999,
    badge: "Bestseller",
    badgeStyle: "badge-burgundy",
    image: "assets/prod-hoodie-web.jpg",
    description:
      "Cut from 420 GSM brushed obsidian cotton fleece with dropped shoulders and subtle contrast silver seam stitching. Built for quiet architectural presence.",
    specs: ["420 GSM Fleece", "Oversized Fit", "Contrast Seams", "Unisex"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "arc-protocol-tee",
    name: "Iron Forge Heavyweight Tee",
    category: "Apparel",
    character: "Iron Man",
    universe: "Avengers",
    price: 2199,
    mrp: 2699,
    badge: "New Drop",
    badgeStyle: "",
    image: "assets/prod-tee-armor.jpg",
    description:
      "Boxy structured tee in washed charcoal cotton featuring a minimalist deep-burgundy and muted silver chevron motif inspired by forged alloy plating.",
    specs: ["280 GSM Jersey", "Boxy Silhouette", "High-Density Print", "Pre-shrunk"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: "crimson-hex-hoodie",
    name: "Scarlet Veil Heavyweight Hoodie",
    category: "Apparel",
    character: "Wanda",
    universe: "Multiverse",
    price: 3999,
    mrp: 4599,
    badge: "Trending",
    badgeStyle: "badge-burgundy",
    image: "assets/prod-hoodie-scarlet.jpg",
    description:
      "Relaxed double-lined pullover hoodie dyed in signature deep burgundy fleece with tonal cuffs and heavyweight drape made for layered streetwear.",
    specs: ["400 GSM Cotton", "Double-Lined Hood", "Relaxed Cut", "Unisex"],
    sizes: ["XS", "S", "M", "L", "XL"]
  },
  {
    id: "asgard-vault-case",
    name: "Sovereign Velvet Carry Case",
    category: "Bags",
    character: "Loki",
    universe: "Asgard",
    price: 3499,
    mrp: 3999,
    badge: "Limited",
    badgeStyle: "",
    image: "assets/prod-vault-box.jpg",
    description:
      "Rigid matte obsidian collector's carry box lined in deep burgundy plush velvet — engineered for storing jewelry, watches, keychains, and prized keepsakes.",
    specs: ["Matte Hard Shell", "Burgundy Velvet Lining", "Travel Safe", "Gift Ready"],
    sizes: []
  },
  {
    id: "monolith-sentinel-fig",
    name: "Obsidian Armor Collector Figure",
    category: "Collectibles",
    character: "Iron Man",
    universe: "Avengers",
    price: 7999,
    mrp: 8999,
    badge: "042 / 150",
    badgeStyle: "badge-burgundy",
    image: "assets/prod-figure-sentinel.jpg",
    description:
      "Limited-edition sculpted futuristic sentinel figure finished in matte obsidian and crimson metallic glaze. Displayed on a weighted collector pedestal.",
    specs: ["12.5 in Height", "Polystone Resin", "Numbered Base", "Collector Box"],
    sizes: []
  },
  {
    id: "vanguard-bust-ltd",
    name: "Vanguard Armored Bust Edition",
    category: "Collectibles",
    character: "Deadpool",
    universe: "xmen",
    price: 9499,
    mrp: 10999,
    badge: "Vault Exclusive",
    badgeStyle: "badge-burgundy",
    image: "assets/prod-figure-closeup.jpg",
    description:
      "Hand-finished upper-torso sculptural study capturing crimson metallic plate seams and dark matte armor finishes. Capped strictly at 100 editions.",
    specs: ["Limited 100 pcs", "Signed Card", "Matte Obsidian", "Display Grade"],
    sizes: []
  },
  {
    id: "hex-eclipse-poster",
    name: "Chaos Eclipse Framed Print",
    category: "Collectibles",
    character: "Wanda",
    universe: "multiverse",
    price: 2499,
    mrp: 2999,
    badge: "Archival",
    badgeStyle: "",
    image: "assets/prod-poster-eclipse.jpg",
    description:
      "Minimalist cosmic eclipse giclée artwork printed on 310 GSM museum matte paper, housed in a slim brushed black anodized aluminum frame.",
    specs: ["A2 Framed", "310 GSM Paper", "Aluminum Frame", "UV Resistant"],
    sizes: []
  },
  {
    id: "storm-monolith-poster",
    name: "Storm Monolith Framed Print",
    category: "Collectibles",
    character: "Thor",
    universe: "Avengers",
    price: 2499,
    mrp: 2999,
    badge: "New Drop",
    badgeStyle: "",
    image: "assets/prod-poster-storm.jpg",
    description:
      "Architectural storm-silver geometric shard artwork rendered against obsidian velvet shadows in a ready-to-hang matte-black aluminum frame.",
    specs: ["A2 Framed", "310 GSM Paper", "Aluminum Frame", "Limited Run"],
    sizes: []
  },
  {
    id: "merc-tactical-strap",
    name: "Mercenary Woven Watch Strap",
    category: "Accessories",
    character: "Deadpool",
    universe: "x-men",
    price: 1299,
    mrp: 1599,
    badge: "Bestseller",
    badgeStyle: "",
    image: "assets/prod-strap-tactical.jpg",
    description:
      "Matte black ballistic nylon woven watch strap with stealth blackened steel buckle hardware. Water-resistant, rugged, and built for everyday utility.",
    specs: ["Ballistic Nylon", "20mm / 22mm Fit", "Stealth Hardware", "Quick Release"],
    sizes: []
  },
  {
    id: "asgard-crest-keychain",
    name: "Sovereign Crest Keychain",
    category: "Accessories",
    character: "Loki",
    universe: "Asgard",
    price: 899,
    mrp: 1099,
    badge: "Drop 01",
    badgeStyle: "",
    image: "assets/prod-keychain-crest.jpg",
    description:
      "Precision-milled faceted brushed steel keychain with architectural hexagonal cutout and heavy-duty split ring. Presented in a dark velvet pouch.",
    specs: ["Brushed Steel", "CNC Faceted", "Scratch Resistant", "Velvet Pouch"],
    sizes: []
  },
  {
    id: "forge-insulated-bottle",
    name: "Thunder Forge Insulated Bottle",
    category: "Lifestyle",
    character: "Thor",
    universe: "Avengers",
    price: 1599,
    mrp: 1899,
    badge: "Trending",
    badgeStyle: "badge-burgundy",
    image: "assets/prod-bottle-forge.jpg",
    description:
      "Double-wall vacuum insulated 750 ml stainless steel bottle in scratch-resistant obsidian powder coat with a steel collar and subtle burgundy base ring.",
    specs: ["750 ml Capacity", "24h Cold / 12h Hot", "BPA Free", "Leak-Proof Lid"],
    sizes: []
  },
  {
    id: "midnight-pocket-flask",
    name: "Midnight Insulated Travel Flask",
    category: "Lifestyle",
    character: "Spider-Man",
    universe: "Avengers",
    price: 1899,
    mrp: 2299,
    badge: "New Drop",
    badgeStyle: "",
    image: "assets/prod-flask-obsidian.jpg",
    description:
      "Sleek satin-obsidian stainless steel pocket flask designed for commutes and late-night studio sessions. Minimal silhouette, zero visible logos.",
    specs: ["450 ml Capacity", "Vacuum Sealed", "Satin Matte Finish", "Dishwasher Lid"],
    sizes: []
  }
];

/* ----------------------------------------------------------
   2. STATE & LOCALSTORAGE HELPERS
   ---------------------------------------------------------- */
const STORAGE_KEYS = {
  cart: "suse_cart_v1",
  wishlist: "suse_wishlist_v1"
};

const FREE_SHIPPING_THRESHOLD = 2999;

const state = {
  category: "All",
  character: null,
  universe: null,
  sort: "featured",
  searchQuery: "",
  cart: loadFromStorage(STORAGE_KEYS.cart, []),
  wishlist: loadFromStorage(STORAGE_KEYS.wishlist, []),
  activeQuickViewId: null,
  qvSelectedSize: "M",
  qvQty: 1
};

function loadFromStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (err) {
    console.warn(`Could not read ${key} from localStorage:`, err);
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn(`Could not save ${key} to localStorage:`, err);
  }
}

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

function getProductById(id) {
  return PRODUCTS.find((item) => item.id === id);
}

/* ----------------------------------------------------------
   3. DOM ELEMENT REFERENCES
   ---------------------------------------------------------- */
const dom = {
  announcementBar: document.getElementById("announcementBar"),
  closeAnnouncement: document.getElementById("closeAnnouncement"),
  siteHeader: document.getElementById("siteHeader"),
  productGrid: document.getElementById("productGrid"),
  resultsCount: document.getElementById("resultsCount"),
  activeFilters: document.getElementById("activeFilters"),
  filterTabs: document.querySelectorAll(".filter-tab"),
  sortSelect: document.getElementById("sortSelect"),

  searchToggleBtn: document.getElementById("searchToggleBtn"),
  searchOverlay: document.getElementById("searchOverlay"),
  searchCloseBtn: document.getElementById("searchCloseBtn"),
  searchInput: document.getElementById("searchInput"),
  searchResults: document.getElementById("searchResults"),

  cartToggleBtn: document.getElementById("cartToggleBtn"),
  cartBadge: document.getElementById("cartBadge"),
  cartDrawer: document.getElementById("cartDrawer"),
  cartCloseBtn: document.getElementById("cartCloseBtn"),
  cartDrawerCount: document.getElementById("cartDrawerCount"),
  cartItemsContainer: document.getElementById("cartItemsContainer"),
  cartShipping: document.getElementById("cartShipping"),
  cartTotal: document.getElementById("cartTotal"),
  shippingText: document.getElementById("shippingText"),
  shippingBar: document.getElementById("shippingBar"),
  checkoutBtn: document.getElementById("checkoutBtn"),
  clearCartBtn: document.getElementById("clearCartBtn"),

  wishlistToggleBtn: document.getElementById("wishlistToggleBtn"),
  wishlistBadge: document.getElementById("wishlistBadge"),
  wishlistDrawer: document.getElementById("wishlistDrawer"),
  wishlistCloseBtn: document.getElementById("wishlistCloseBtn"),
  wishlistDrawerCount: document.getElementById("wishlistDrawerCount"),
  wishlistItemsContainer: document.getElementById("wishlistItemsContainer"),

  mobileMenuBtn: document.getElementById("mobileMenuBtn"),
  mobileNavDrawer: document.getElementById("mobileNavDrawer"),
  mobileNavClose: document.getElementById("mobileNavClose"),

  backdrop: document.getElementById("backdrop"),

  quickViewModal: document.getElementById("quickViewModal"),
  qvCloseBtn: document.getElementById("qvCloseBtn"),
  qvImage: document.getElementById("qvImage"),
  qvBadge: document.getElementById("qvBadge"),
  qvMeta: document.getElementById("qvMeta"),
  qvTitle: document.getElementById("qvTitle"),
  qvPrice: document.getElementById("qvPrice"),
  qvDescription: document.getElementById("qvDescription"),
  qvSpecs: document.getElementById("qvSpecs"),
  qvSizeGroup: document.getElementById("qvSizeGroup"),
  qvSizeOptions: document.getElementById("qvSizeOptions"),
  qvQtyMinus: document.getElementById("qvQtyMinus"),
  qvQtyPlus: document.getElementById("qvQtyPlus"),
  qvQtyValue: document.getElementById("qvQtyValue"),
  qvAddToCartBtn: document.getElementById("qvAddToCartBtn"),
  qvWishlistBtn: document.getElementById("qvWishlistBtn"),

  copyCodeBtn: document.getElementById("copyCodeBtn"),
  newsletterForm: document.getElementById("newsletterForm"),
  newsletterEmail: document.getElementById("newsletterEmail"),
  newsletterFeedback: document.getElementById("newsletterFeedback"),
  toastContainer: document.getElementById("toastContainer")
};

/* ----------------------------------------------------------
   4. PRODUCT FILTERING, SORTING & RENDERING
   ---------------------------------------------------------- */
function getFilteredProducts() {
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    const matchesCategory = state.category === "All" || product.category === state.category;
    const matchesCharacter = !state.character || product.character === state.character;
    const matchesUniverse = !state.universe || product.universe === state.universe;

    const matchesQuery =
      !query ||
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.character.toLowerCase().includes(query) ||
      product.universe.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query);

    return matchesCategory && matchesCharacter && matchesUniverse && matchesQuery;
  });

  if (state.sort === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sort === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sort === "name-asc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  return filtered;
}
/* ----------------------------------------------------------
   5. SHOPPING CART LOGIC
   ---------------------------------------------------------- */
function addToCart(productId, quantity = 1, size = null) {
  const product = getProductById(productId);
  if (!product) return;

  const chosenSize = product.sizes.length > 0 ? size || product.sizes[1] || product.sizes[0] : "Standard";
  const existing = state.cart.find((item) => item.id === productId && item.size === chosenSize);

  if (existing) {
    existing.qty += quantity;
  } else {
    state.cart.push({ id: productId, size: chosenSize, qty: quantity });
  }

  saveToStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
  showToast(`Added "${product.name}" to your bag.`);
}

function updateCartQuantity(productId, size, delta) {
  const item = state.cart.find((entry) => entry.id === productId && entry.size === size);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => !(entry.id === productId && entry.size === size));
  }

  saveToStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

function removeFromCart(productId, size) {
  state.cart = state.cart.filter((entry) => !(entry.id === productId && entry.size === size));
  saveToStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
}

function clearCart() {
  if (state.cart.length === 0) return;
  state.cart = [];
  saveToStorage(STORAGE_KEYS.cart, state.cart);
  renderCart();
  showToast("Your bag has been cleared.");
}

function renderCart() {
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => {
    const product = getProductById(item.id);
    return product ? sum + product.price * item.qty : sum;
  }, 0);

  dom.cartBadge.textContent = totalQty;
  dom.cartDrawerCount.textContent = `${totalQty} ${totalQty === 1 ? "item" : "items"}`;

  // Free shipping progress meter
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  dom.shippingBar.style.width = `${progressPct}%`;

  if (subtotal >= FREE_SHIPPING_THRESHOLD) {
    dom.shippingText.textContent = "Complimentary express shipping unlocked.";
    dom.cartShipping.textContent = "Complimentary";
  } else {
    const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
    dom.shippingText.textContent = `Add ${formatINR(remaining)} more for complimentary express shipping.`;
    dom.cartShipping.textContent = totalQty === 0 ? "—" : formatINR(149);
  }

  const grandTotal = totalQty === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? subtotal : subtotal + 149;
  dom.cartTotal.textContent = formatINR(grandTotal);

  if (state.cart.length === 0) {
    dom.cartItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <h4>Your bag is empty</h4>
        <p>Explore heavyweight streetwear, totes, and numbered collectibles.</p>
        <a href="#shop" class="btn btn-primary" id="cartEmptyShopBtn">Explore Collection</a>
      </div>
    `;
    const emptyBtn = document.getElementById("cartEmptyShopBtn");
    if (emptyBtn) emptyBtn.addEventListener("click", closeAllOverlays);
    return;
  }

  dom.cartItemsContainer.innerHTML = state.cart
    .map((entry) => {
      const product = getProductById(entry.id);
      if (!product) return "";
      const lineTotal = product.price * entry.qty;
      return `
        <div class="drawer-item">
          <img src="${product.image}" alt="${product.name}" />
          <div class="drawer-item-info">
            <div>
              <div class="drawer-item-top">
                <h4>${product.name}</h4>
                <button
                  type="button"
                  class="remove-btn"
                  data-cart-remove="${product.id}"
                  data-size="${entry.size}"
                  aria-label="Remove ${product.name}"
                >&times;</button>
              </div>
              <p class="drawer-item-meta">${product.character} · Size: ${entry.size}</p>
            </div>
            <div class="drawer-item-bottom">
              <div class="qty-control">
                <button type="button" class="qty-btn" data-cart-dec="${product.id}" data-size="${entry.size}" aria-label="Decrease quantity">&minus;</button>
                <span>${entry.qty}</span>
                <button type="button" class="qty-btn" data-cart-inc="${product.id}" data-size="${entry.size}" aria-label="Increase quantity">+</button>
              </div>
              <span class="drawer-item-price">${formatINR(lineTotal)}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

/* ----------------------------------------------------------
   6. WISHLIST LOGIC
   ---------------------------------------------------------- */
function toggleWishlist(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const exists = state.wishlist.includes(productId);
  if (exists) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
    showToast(`Removed "${product.name}" from wishlist.`);
  } else {
    state.wishlist.push(productId);
    showToast(`Saved "${product.name}" to wishlist.`);
  }

  saveToStorage(STORAGE_KEYS.wishlist, state.wishlist);
  renderWishlist();
  renderProducts();

  // Keep quick-view wishlist button synced if open
  if (state.activeQuickViewId === productId) {
    dom.qvWishlistBtn.classList.toggle("active", !exists);
  }
}

function renderWishlist() {
  const count = state.wishlist.length;
  dom.wishlistBadge.textContent = count;
  dom.wishlistDrawerCount.textContent = `${count} saved`;

  if (count === 0) {
    dom.wishlistItemsContainer.innerHTML = `
      <div class="drawer-empty">
        <h4>Your wishlist is empty</h4>
        <p>Tap the heart icon on any piece to curate your personal vault.</p>
      </div>
    `;
    return;
  }

  dom.wishlistItemsContainer.innerHTML = state.wishlist
    .map((id) => {
      const product = getProductById(id);
      if (!product) return "";
      return `
        <div class="drawer-item">
          <img src="${product.image}" alt="${product.name}" />
          <div class="drawer-item-info">
            <div>
              <div class="drawer-item-top">
                <h4>${product.name}</h4>
                <button
                  type="button"
                  class="remove-btn"
                  data-wishlist-id="${product.id}"
                  aria-label="Remove from wishlist"
                >&times;</button>
              </div>
              <p class="drawer-item-meta">${product.category} · ${product.character}</p>
            </div>
            <div class="drawer-item-bottom">
              <span class="drawer-item-price">${formatINR(product.price)}</span>
              <button
                type="button"
                class="text-btn text-btn-accent"
                data-move-cart="${product.id}"
              >
                Move to Bag +
              </button>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

/* ----------------------------------------------------------
   7. LIVE SEARCH OVERLAY
   ---------------------------------------------------------- */
function toggleSearchOverlay(forceState) {
  const isOpen =
    typeof forceState === "boolean"
      ? forceState
      : !dom.searchOverlay.classList.contains("open");

  dom.searchOverlay.classList.toggle("open", isOpen);
  dom.searchOverlay.setAttribute("aria-hidden", String(!isOpen));
  dom.searchToggleBtn.setAttribute("aria-expanded", String(isOpen));

  if (isOpen) {
    setTimeout(() => dom.searchInput.focus(), 100);
    renderLiveSearchResults(dom.searchInput.value);
  }
}

function renderLiveSearchResults(rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    dom.searchResults.innerHTML = "";
    return;
  }

  const matches = PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.character.toLowerCase().includes(query)
  );

  if (matches.length === 0) {
    dom.searchResults.innerHTML = `<p class="search-empty">No pieces matched "${rawQuery.trim()}".</p>`;
    return;
  }

  dom.searchResults.innerHTML = matches
    .slice(0, 6)
    .map(
      (p) => `
      <button type="button" class="search-result-item" data-search-qv="${p.id}">
        <img src="${p.image}" alt="${p.name}" />
        <div class="search-result-info">
          <h5>${p.name}</h5>
          <span>${p.category} · ${p.character}</span>
          <strong>${formatINR(p.price)}</strong>
        </div>
      </button>
    `
    )
    .join("");
}

/* ----------------------------------------------------------
   8. QUICK-VIEW MODAL & OVERLAY MANAGEMENT
   ---------------------------------------------------------- */
function closeAllOverlays() {
  dom.backdrop.classList.remove("open");
  dom.backdrop.setAttribute("aria-hidden", "true");
  dom.cartDrawer.classList.remove("open");
  dom.cartDrawer.setAttribute("aria-hidden", "true");
  dom.wishlistDrawer.classList.remove("open");
  dom.wishlistDrawer.setAttribute("aria-hidden", "true");
  dom.mobileNavDrawer.classList.remove("open");
  dom.mobileNavDrawer.setAttribute("aria-hidden", "true");
  dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
  dom.quickViewModal.classList.remove("open");
  dom.quickViewModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  state.activeQuickViewId = null;
}

function openDrawer(drawerEl) {
  closeAllOverlays();
  toggleSearchOverlay(false);
  dom.backdrop.classList.add("open");
  dom.backdrop.setAttribute("aria-hidden", "false");
  drawerEl.classList.add("open");
  drawerEl.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

function openQuickView(productId) {
  const product = getProductById(productId);
  if (!product) return;

  closeAllOverlays();
  toggleSearchOverlay(false);

  state.activeQuickViewId = productId;
  state.qvQty = 1;
  state.qvSelectedSize = product.sizes.length > 0 ? product.sizes[1] || product.sizes[0] : "Standard";

  dom.qvImage.src = product.image;
  dom.qvImage.alt = product.name;
  dom.qvBadge.textContent = product.badge || "";
  dom.qvBadge.style.display = product.badge ? "inline-block" : "none";
  dom.qvMeta.textContent = `${product.category} · ${product.character}`;
  dom.qvTitle.textContent = product.name;
  dom.qvPrice.textContent = formatINR(product.price);
  dom.qvDescription.textContent = product.description;
  dom.qvQtyValue.textContent = String(state.qvQty);

  dom.qvSpecs.innerHTML = product.specs
    .map((spec) => `<span class="qv-spec-tag">${spec}</span>`)
    .join("");

  if (product.sizes.length > 0) {
    dom.qvSizeGroup.style.display = "block";
    dom.qvSizeOptions.innerHTML = product.sizes
      .map(
        (size) => `
        <button
          type="button"
          class="size-btn ${size === state.qvSelectedSize ? "active" : ""}"
          data-size-pick="${size}"
        >
          ${size}
        </button>
      `
      )
      .join("");
  } else {
    dom.qvSizeGroup.style.display = "none";
  }

  dom.qvWishlistBtn.classList.toggle("active", state.wishlist.includes(productId));

  dom.backdrop.classList.add("open");
  dom.backdrop.setAttribute("aria-hidden", "false");
  dom.quickViewModal.classList.add("open");
  dom.quickViewModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
}

/* ----------------------------------------------------------
   9. TOAST NOTIFICATION SYSTEM
   ---------------------------------------------------------- */
function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  dom.toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("fade-out");
    setTimeout(() => toast.remove(), 260);
  }, 2600);
}

/* ----------------------------------------------------------
   10. SCROLL REVEAL & STICKY HEADER
   ---------------------------------------------------------- */
function initScrollEffects() {
  window.addEventListener(
    "scroll",
    () => {
      dom.siteHeader.classList.toggle("scrolled", window.scrollY > 36);
    },
    { passive: true }
  );

  const revealTargets = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealTargets.forEach((el) => observer.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("visible"));
  }
}

/* ----------------------------------------------------------
   11. EVENT LISTENERS
   ---------------------------------------------------------- */
function scrollToShop() {
  const shopSection = document.getElementById("shop");
  if (shopSection) {
    shopSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function bindEvents() {
  // Dismiss announcement bar
  dom.closeAnnouncement.addEventListener("click", () => {
    dom.announcementBar.classList.add("is-hidden");
  });

  // Search controls
  dom.searchToggleBtn.addEventListener("click", () => toggleSearchOverlay());
  dom.searchCloseBtn.addEventListener("click", () => toggleSearchOverlay(false));
  dom.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderLiveSearchResults(e.target.value);
    renderProducts();
  });

  dom.searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && dom.searchInput.value.trim()) {
      toggleSearchOverlay(false);
      scrollToShop();
    }
  });

  // Drawers & modals
  dom.cartToggleBtn.addEventListener("click", () => openDrawer(dom.cartDrawer));
  dom.cartCloseBtn.addEventListener("click", closeAllOverlays);
  dom.wishlistToggleBtn.addEventListener("click", () => openDrawer(dom.wishlistDrawer));
  dom.wishlistCloseBtn.addEventListener("click", closeAllOverlays);
  dom.mobileMenuBtn.addEventListener("click", () => {
    openDrawer(dom.mobileNavDrawer);
    dom.mobileMenuBtn.setAttribute("aria-expanded", "true");
  });
  dom.mobileNavClose.addEventListener("click", closeAllOverlays);
  dom.qvCloseBtn.addEventListener("click", closeAllOverlays);
  dom.backdrop.addEventListener("click", closeAllOverlays);

  // Escape key closes overlays & search
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllOverlays();
      toggleSearchOverlay(false);
    }
  });

  // Mobile drawer links auto-close drawer
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeAllOverlays);
  });
  // Universe card filters
  document.querySelectorAll("[data-universe]").forEach((card) => {
    card.addEventListener("click", (e) => {
  e.preventDefault();
      state.universe = card.dataset.universe;
      console.log("Selected universe:", state.universe);
      state.category = "All";
      state.character = null;
      renderProducts();
      scrollToShop();
    });
  });
  // Category filter tabs
  dom.filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      state.category = tab.dataset.category;
      renderProducts();
    });
  });

  // Sort dropdown
  dom.sortSelect.addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderProducts();
  });

  // Clear cart & checkout mock action
  dom.clearCartBtn.addEventListener("click", clearCart);
  dom.checkoutBtn.addEventListener("click", () => {
    if (state.cart.length === 0) {
      showToast("Add items to your bag before checking out.");
      return;
    }
    showToast("Demo checkout ready — thank you for exploring SUSÉ!");
  });

  // Quick-view modal controls
  dom.qvQtyMinus.addEventListener("click", () => {
    if (state.qvQty > 1) {
      state.qvQty -= 1;
      dom.qvQtyValue.textContent = String(state.qvQty);
    }
  });

  dom.qvQtyPlus.addEventListener("click", () => {
    if (state.qvQty < 10) {
      state.qvQty += 1;
      dom.qvQtyValue.textContent = String(state.qvQty);
    }
  });

  dom.qvSizeOptions.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-size-pick]");
    if (!btn) return;
    state.qvSelectedSize = btn.dataset.sizePick;
    dom.qvSizeOptions.querySelectorAll(".size-btn").forEach((el) => {
      el.classList.toggle("active", el === btn);
    });
  });

  dom.qvAddToCartBtn.addEventListener("click", () => {
    if (!state.activeQuickViewId) return;
    addToCart(state.activeQuickViewId, state.qvQty, state.qvSelectedSize);
    closeAllOverlays();
    openDrawer(dom.cartDrawer);
  });

  dom.qvWishlistBtn.addEventListener("click", () => {
    if (state.activeQuickViewId) toggleWishlist(state.activeQuickViewId);
  });

  // Promo code copy button
  dom.copyCodeBtn.addEventListener("click", () => {
    const code = dom.copyCodeBtn.dataset.code;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    dom.copyCodeBtn.querySelector("span").textContent = `Copied: ${code}`;
    showToast(`Promo code ${code} copied — 15% off your first order.`);
    setTimeout(() => {
      dom.copyCodeBtn.querySelector("span").textContent = `Copy Code: ${code}`;
    }, 2500);
  });

  // Newsletter subscription form
  dom.newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = dom.newsletterEmail.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
      dom.newsletterFeedback.textContent = "Please enter a valid email address.";
      dom.newsletterFeedback.className = "newsletter-feedback error";
      return;
    }

    dom.newsletterFeedback.textContent = `Welcome to the SUSÉ Inner Circle, ${email}. Drop alerts are on their way.`;
    dom.newsletterFeedback.className = "newsletter-feedback success";
    dom.newsletterForm.reset();
    showToast("Subscribed to SUSÉ private drop alerts.");
  });

  // Delegated click handler for dynamic product, category, character, cart & wishlist buttons
  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(addBtn.dataset.addId, 1);
      return;
    }

    const wishBtn = e.target.closest("[data-wishlist-id]");
    if (wishBtn) {
      toggleWishlist(wishBtn.dataset.wishlistId);
      return;
    }

    const qvBtn = e.target.closest("[data-quickview-id]");
    if (qvBtn) {
      openQuickView(qvBtn.dataset.quickviewId);
      return;
    }

    const searchQv = e.target.closest("[data-search-qv]");
    if (searchQv) {
      openQuickView(searchQv.dataset.searchQv);
      return;
    }

    const quickTag = e.target.closest(".quick-tag");
    if (quickTag) {
      const q = quickTag.dataset.query;
      dom.searchInput.value = q;
      state.searchQuery = q;
      renderLiveSearchResults(q);
      renderProducts();
      return;
    }

    const catFilter = e.target.closest("[data-filter-category], [data-footer-category]");
    if (catFilter) {
      state.category = catFilter.dataset.filterCategory || catFilter.dataset.footerCategory;
      state.character = null;
      renderProducts();
      scrollToShop();
      return;
    }

    const charFilter = e.target.closest("[data-filter-character], [data-footer-character]");
    if (charFilter) {
      state.character = charFilter.dataset.filterCharacter || charFilter.dataset.footerCharacter;
      state.category = "All";
      renderProducts();
      scrollToShop();
      return;
    }

    const clearBtn = e.target.closest("[data-clear]");
    if (clearBtn) {
      const mode = clearBtn.dataset.clear;
      if (mode === "character") state.character = null;
      if (mode === "search") {
        state.searchQuery = "";
        dom.searchInput.value = "";
      }
      if (mode === "all") {
        state.category = "All";
        state.character = null;
        state.searchQuery = "";
        dom.searchInput.value = "";
      }
      renderProducts();
      return;
    }

    const moveCartBtn = e.target.closest("[data-move-cart]");
    if (moveCartBtn) {
      const id = moveCartBtn.dataset.moveCart;
      addToCart(id, 1);
      toggleWishlist(id);
      return;
    }

    const cartInc = e.target.closest("[data-cart-inc]");
    if (cartInc) {
      updateCartQuantity(cartInc.dataset.cartInc, cartInc.dataset.size, 1);
      return;
    }

    const cartDec = e.target.closest("[data-cart-dec]");
    if (cartDec) {
      updateCartQuantity(cartDec.dataset.cartDec, cartDec.dataset.size, -1);
      return;
    }

    const cartRemove = e.target.closest("[data-cart-remove]");
    if (cartRemove) {
      removeFromCart(cartRemove.dataset.cartRemove, cartRemove.dataset.size);
    }
  });
}

/* ----------------------------------------------------------
   12. INITIALISE STOREFRONT
   ---------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderProducts();
  renderCart();
  renderWishlist();
  bindEvents();
  initScrollEffects();

  console.log(
    "%cSUSÉ — BY SUSMITA JHA %cStorefront initialised (12 products loaded).",
    "color: #F2EDE8; background: #641E32; padding: 4px 8px; font-weight: bold; letter-spacing: 2px;",
    "color: #B7AEB2; background: #111113; padding: 4px 8px;"
  );
});
