/* ============================================================
   VERO ATELIER — storefront behaviour
   No frameworks. Just a bag full of chrome.
   ============================================================ */

const PRODUCTS = [
  {
    id: "earphones",
    name: "Chrome Earphones",
    cat: "tech",
    catLabel: "Wired earphones",
    price: 999,
    img: "assets/products/earphones.jpg",
    accent: "#c9d6ff",
    badge: "BESTSELLER",
    desc: "Wired for drama. Mirror-finish buds, a tangle-resistant cable and a 3.5mm jack that looks like jewellery. The pair you'll keep reaching for.",
    specs: ["Mirror chrome finish", "Wired 3.5mm jack", "Tangle-resistant cable", "Hand-polished"]
  },
  {
    id: "wallet",
    name: "Metal Wallet",
    cat: "wallets",
    catLabel: "Metal wallet",
    price: 899,
    img: "assets/products/metal-wallet.jpg",
    accent: "#d8ff3e",
    badge: "ICONIC",
    desc: "Carry the attitude. A slim metal card holder with a mirror chrome face, elastic strap and a click that scratches an itch you didn't know you had.",
    specs: ["Aircraft-grade metal", "Holds 6–8 cards", "Slim profile", "Mirror chrome finish"]
  },
  {
    id: "monster",
    name: "Monster Bag Charm",
    cat: "keychains",
    catLabel: "Keychain",
    price: 150,
    img: "assets/products/monster.jpg",
    accent: "#b7ff1f",
    badge: "CULT FAVE",
    desc: "A shot of chaos for your bag. Hand-finished mini can charm with the lime claw, a chrome clasp and unreasonable main-character energy.",
    specs: ["Hand-finished charm", "Chrome keyring clasp", "Lightweight build", "Approx. 4.5 cm"]
  },
  {
    id: "diet-coke",
    name: "Diet Coke Keychain",
    cat: "keychains",
    catLabel: "Keychain",
    price: 150,
    img: "assets/products/diet-coke.jpg",
    accent: "#ff526b",
    badge: "NEW",
    desc: "The internet's favourite cold girl. A silver Diet Coke can with a glossy red script, condensation details and a chrome clasp.",
    specs: ["Hand-finished charm", "Chrome keyring clasp", "Gloss resin finish", "Approx. 4.5 cm"]
  },
  {
    id: "redbull",
    name: "Red Bull Keychain",
    cat: "keychains",
    catLabel: "Keychain",
    price: 150,
    img: "assets/products/redbull.jpg",
    accent: "#4a8bff",
    badge: "LOW STOCK",
    desc: "Wings, but make it hardware. A tiny energy can for people who are already awake and would like everyone to know it.",
    specs: ["Hand-finished charm", "Chrome keyring clasp", "Blue metallic finish", "Approx. 4.5 cm"]
  },
  {
    id: "pink-cross",
    name: "Pink Gothic Cross",
    cat: "pendants",
    catLabel: "Pendant",
    price: 300,
    img: "assets/products/pink-cross.jpg",
    accent: "#ff9ec9",
    badge: "BESTSELLER",
    desc: "A little devotion, a lot of shine. A gothic cross in bubblegum chrome with a crystal centre and a fine chrome chain.",
    specs: ["Hand-finished pendant", "18\" chrome chain", "Crystal centre", "Approx. 5 cm"]
  },
  {
    id: "gothic-cross",
    name: "Pinterest Gothic Cross",
    cat: "pendants",
    catLabel: "Pendant",
    price: 300,
    img: "assets/products/gothic-cross.jpg",
    accent: "#b9a3ff",
    badge: "NEW",
    desc: "The cross that lives rent-free in your moodboard. Dark gunmetal chrome, filigree details and absolutely zero subtlety.",
    specs: ["Hand-finished pendant", "18\" chrome chain", "Filigree cut-outs", "Approx. 5.5 cm"]
  },
  {
    id: "butterfly",
    name: "Butterfly Pendant",
    cat: "pendants",
    catLabel: "Pendant",
    price: 300,
    img: "assets/products/butterfly.jpg",
    accent: "#cfc3ff",
    badge: "SMALL BATCH",
    desc: "Chrome wings for your everyday flight. An iridescent butterfly pendant on a fine chain — delicate from a distance, feral up close.",
    specs: ["Hand-finished pendant", "18\" chrome chain", "Iridescent finish", "Approx. 4.5 cm"]
  },
  {
    id: "obsidian-heart",
    name: "Obsidian Heart Pendant",
    cat: "pendants",
    catLabel: "Pendant",
    price: 300,
    img: "assets/products/obsidian-heart.jpg",
    accent: "#c7b3ff",
    badge: "CULT FAVE",
    desc: "Black mirror gloss with a lilac sheen. A hand-polished obsidian heart for your darker era — best worn with too many rings.",
    specs: ["Hand-finished pendant", "18\" chrome chain", "Obsidian gloss finish", "Approx. 4 cm"]
  },
  {
    id: "crimson-heart",
    name: "Crimson Heart Pendant",
    cat: "pendants",
    catLabel: "Pendant",
    price: 300,
    img: "assets/products/crimson-heart.jpg",
    accent: "#ff6c7d",
    badge: "NEW",
    desc: "A glossy little heartbreak. Deep crimson with a wet-look shine and a chrome bail. For when your heart is on your sleeve, literally.",
    specs: ["Hand-finished pendant", "18\" chrome chain", "Wet-look resin", "Approx. 4 cm"]
  }
];

const FREE_SHIP = 999;
const STORE_KEY = "vero-atelier-bag-v1";

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const money = (n) => "₹" + n.toLocaleString("en-IN");

const els = {
  grid: $("#productGrid"),
  empty: $("#shopEmpty"),
  count: $("#productCount"),
  chips: $("#filterChips"),
  search: $("#searchInput"),
  reset: $("#resetFilters"),
  bagBtn: $("#bagBtn"),
  bagCount: $("#bagCount"),
  drawer: $("#cartDrawer"),
  cartItems: $("#cartItems"),
  cartTitleCount: $("#cartTitleCount"),
  cartSubtotal: $("#cartSubtotal"),
  cartEmpty: $("#cartEmpty"),
  shipNote: $("#shipNote"),
  shipProgress: $("#shipProgress"),
  shipProgressLabel: $("#shipProgressLabel"),
  checkout: $("#checkoutBtn"),
  modal: $("#productModal"),
  modalImg: $("#modalImg"),
  modalTag: $("#modalTag"),
  modalCat: $("#modalCat"),
  modalTitle: $("#modalTitle"),
  modalPrice: $("#modalPrice"),
  modalDesc: $("#modalDesc"),
  modalSpecs: $("#modalSpecs"),
  modalAdd: $("#modalAdd"),
  modalAddPrice: $("#modalAddPrice"),
  qtyValue: $("#qtyValue"),
  qtyMinus: $("#qtyMinus"),
  qtyPlus: $("#qtyPlus"),
  menuBtn: $("#menuBtn"),
  menuClose: $("#menuClose"),
  mobileMenu: $("#mobileMenu"),
  searchToggle: $("#searchToggle"),
  nav: $("#nav"),
  scrollBar: $("#scrollBar"),
  toasts: $("#toasts"),
  joinForm: $("#joinForm"),
  joinEmail: $("#joinEmail"),
  rail: $("#archiveRail")
};

const state = {
  filter: "all",
  query: "",
  cart: loadCart(),
  modalId: null,
  modalQty: 1,
  lastFocus: null
};

/* ---------------- Boot ---------------- */

renderProducts();
renderCart();
wireEvents();
initReveal();
initCursor();
initParallax();
initMagnet();
initRailDrag();
updateScrollUI();
setYear();

/* ---------------- Products ---------------- */

function renderProducts() {
  const list = PRODUCTS.filter((p) => {
    const matchCat = state.filter === "all" || p.cat === state.filter;
    const q = state.query.trim().toLowerCase();
    const matchQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.catLabel.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  els.grid.innerHTML = list
    .map(
      (p, i) => `
      <article class="product-card" data-id="${p.id}" style="--accent:${p.accent}; --i:${i}">
        <button class="product-card__hit" type="button" data-open="${p.id}" aria-label="View ${escapeAttr(p.name)}"></button>
        <div class="product-card__top">
          <span class="pill">${p.catLabel}</span>
          <span class="pill pill--badge">${p.badge}</span>
        </div>
        <div class="product-card__stage">
          <span class="stage__bubble"></span>
          <img class="product-card__img" src="${p.img}" alt="${escapeAttr(p.name)}" loading="lazy" draggable="false">
          <span class="product-card__gloss"></span>
        </div>
        <div class="product-card__info">
          <div>
            <h3>${p.name}</h3>
            <p>Drop 001 / ${p.catLabel}</p>
          </div>
          <span class="price">${money(p.price)}</span>
        </div>
        <button class="quick-add" type="button" data-add="${p.id}" aria-label="Add ${escapeAttr(p.name)} to bag">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>
        </button>
      </article>`
    )
    .join("");

  els.count.textContent = `${list.length} ${list.length === 1 ? "object" : "objects"}`;
  els.empty.hidden = list.length !== 0;
  els.grid.hidden = list.length === 0;
}

function escapeAttr(str) {
  return String(str).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function setFilter(filter) {
  state.filter = filter;
  $$(".chip", els.chips).forEach((chip) => {
    const active = chip.dataset.filter === filter;
    chip.classList.toggle("is-active", active);
    chip.setAttribute("aria-pressed", String(active));
  });
  renderProducts();
}

/* ---------------- Product modal ---------------- */

function openProduct(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!p) return;

  state.modalId = p.id;
  state.modalQty = 1;
  state.lastFocus = document.activeElement;

  els.modal.style.setProperty("--accent", p.accent);
  els.modalImg.src = p.img;
  els.modalImg.alt = p.name;
  els.modalTag.textContent = p.badge;
  els.modalCat.textContent = p.catLabel;
  els.modalTitle.textContent = p.name;
  els.modalPrice.textContent = money(p.price);
  els.modalDesc.textContent = p.desc;
  els.modalSpecs.innerHTML = p.specs.map((s) => `<li>${s}</li>`).join("");
  els.qtyValue.textContent = "1";
  updateModalPrice();

  els.modal.inert = false;
  els.modal.classList.add("is-open");
  els.modal.setAttribute("aria-hidden", "false");
  syncBodyLock();
  setTimeout(() => $(".modal__close", els.modal)?.focus({ preventScroll: true }), 60);
}

function closeProduct() {
  if (!els.modal.classList.contains("is-open")) return;
  els.modal.classList.remove("is-open");
  els.modal.setAttribute("aria-hidden", "true");
  els.modal.inert = true;
  state.modalId = null;
  syncBodyLock();
  if (state.lastFocus && document.contains(state.lastFocus)) {
    state.lastFocus.focus({ preventScroll: true });
  }
}

function updateModalPrice() {
  const p = PRODUCTS.find((item) => item.id === state.modalId);
  if (!p) return;
  els.qtyValue.textContent = String(state.modalQty);
  els.modalAddPrice.textContent = money(p.price * state.modalQty);
}

/* ---------------- Cart ---------------- */

function loadCart() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    if (!parsed || typeof parsed !== "object") return {};
    const clean = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (PRODUCTS.some((p) => p.id === id) && Number.isInteger(qty) && qty > 0) {
        clean[id] = Math.min(qty, 20);
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function saveCart() {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state.cart));
  } catch {
    /* private mode — the bag lives in memory only */
  }
}

function cartEntries() {
  return Object.entries(state.cart)
    .map(([id, qty]) => ({ product: PRODUCTS.find((p) => p.id === id), qty }))
    .filter((entry) => entry.product);
}

function cartTotals() {
  return cartEntries().reduce(
    (acc, { product, qty }) => {
      acc.qty += qty;
      acc.subtotal += product.price * qty;
      return acc;
    },
    { qty: 0, subtotal: 0 }
  );
}

function addToCart(id, qty = 1) {
  if (!PRODUCTS.some((p) => p.id === id)) return;
  state.cart[id] = Math.min((state.cart[id] || 0) + qty, 20);
  saveCart();
  renderCart();
  bumpBag();
  const p = PRODUCTS.find((item) => item.id === id);
  toast(`${p.name} added to bag${qty > 1 ? ` × ${qty}` : ""}.`);
}

function renderCart() {
  const entries = cartEntries();
  const { qty, subtotal } = cartTotals();

  els.cartItems.innerHTML = entries
    .map(
      ({ product, qty: itemQty }) => `
      <div class="cart-item" style="--accent:${product.accent}">
        <div class="cart-item__img"><img src="${product.img}" alt="" loading="lazy"></div>
        <div class="cart-item__info">
          <h3>${product.name}</h3>
          <p>${product.catLabel}</p>
          <div class="cart-item__bottom">
            <div class="qty" aria-label="Quantity for ${escapeAttr(product.name)}">
              <button type="button" data-cart="minus" data-id="${product.id}" aria-label="Decrease ${escapeAttr(product.name)} quantity">−</button>
              <span>${itemQty}</span>
              <button type="button" data-cart="plus" data-id="${product.id}" aria-label="Increase ${escapeAttr(product.name)} quantity">+</button>
            </div>
            <span class="cart-item__price">${money(product.price * itemQty)}</span>
          </div>
        </div>
        <button class="cart-item__remove" type="button" data-cart="remove" data-id="${product.id}" aria-label="Remove ${escapeAttr(product.name)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
        </button>
      </div>`
    )
    .join("");

  els.cartTitleCount.textContent = `(${qty})`;
  els.cartSubtotal.textContent = money(subtotal);
  els.bagCount.textContent = String(qty);
  els.bagBtn.setAttribute("aria-label", `Bag ${qty}, open bag`);
  els.bagBtn.classList.toggle("is-empty", qty === 0);
  els.drawer.classList.toggle("is-empty", qty === 0);

  const remaining = Math.max(0, FREE_SHIP - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIP) * 100);
  els.shipProgress.style.width = progress + "%";
  els.shipProgressLabel.textContent = remaining === 0 ? "Free shipping ✓" : `${money(subtotal)} / ${money(FREE_SHIP)}`;
  els.shipNote.textContent =
    remaining === 0
      ? "Free shipping unlocked. Iconic."
      : `You're ${money(remaining)} away from free shipping`;
}

function changeQty(id, delta) {
  if (!state.cart[id]) return;
  const active = document.activeElement;
  const wasQtyBtn = active && active.closest("#cartItems") ? active.dataset.cart : null;
  const next = state.cart[id] + delta;
  if (next <= 0) {
    delete state.cart[id];
  } else {
    state.cart[id] = Math.min(next, 20);
  }
  saveCart();
  renderCart();
  if (wasQtyBtn) {
    const restored = els.cartItems.querySelector(`[data-cart="${wasQtyBtn}"][data-id="${id}"]`);
    if (restored) restored.focus({ preventScroll: true });
    else $(".drawer__head .icon-btn", els.drawer)?.focus({ preventScroll: true });
  }
}

function removeFromCart(id) {
  const p = PRODUCTS.find((item) => item.id === id);
  if (!state.cart[id]) return;
  delete state.cart[id];
  saveCart();
  renderCart();
  if (p) toast(`${p.name} removed.`);
}

function bumpBag() {
  els.bagBtn.classList.remove("is-bumped");
  void els.bagBtn.offsetWidth;
  els.bagBtn.classList.add("is-bumped");
  setTimeout(() => els.bagBtn.classList.remove("is-bumped"), 600);
}

function openCart() {
  els.drawer.inert = false;
  els.drawer.classList.add("is-open");
  els.drawer.setAttribute("aria-hidden", "false");
  syncBodyLock();
  setTimeout(() => $(".drawer__head .icon-btn", els.drawer)?.focus({ preventScroll: true }), 80);
}

function closeCart() {
  if (!els.drawer.classList.contains("is-open")) return;
  els.drawer.classList.remove("is-open");
  els.drawer.setAttribute("aria-hidden", "true");
  els.drawer.inert = true;
  syncBodyLock();
  els.bagBtn.focus({ preventScroll: true });
}

/* ---------------- Mobile menu ---------------- */

function openMenu() {
  els.mobileMenu.inert = false;
  els.mobileMenu.classList.add("is-open");
  els.mobileMenu.setAttribute("aria-hidden", "false");
  els.menuBtn.setAttribute("aria-expanded", "true");
  syncBodyLock();
  setTimeout(() => els.menuClose.focus({ preventScroll: true }), 80);
}

function closeMenu() {
  if (!els.mobileMenu.classList.contains("is-open")) return;
  els.mobileMenu.classList.remove("is-open");
  els.mobileMenu.setAttribute("aria-hidden", "true");
  els.mobileMenu.inert = true;
  els.menuBtn.setAttribute("aria-expanded", "false");
  syncBodyLock();
}

function syncBodyLock() {
  const locked =
    els.modal.classList.contains("is-open") ||
    els.drawer.classList.contains("is-open") ||
    els.mobileMenu.classList.contains("is-open");
  document.body.classList.toggle("is-locked", locked);
}

/* ---------------- Events ---------------- */

function wireEvents() {
  // Filter chips
  els.chips.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    setFilter(chip.dataset.filter);
  });

  // Search
  let searchTimer;
  els.search.addEventListener("input", () => {
    state.query = els.search.value;
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderProducts, 110);
  });

  els.reset.addEventListener("click", () => {
    els.search.value = "";
    state.query = "";
    setFilter("all");
    els.search.focus({ preventScroll: true });
  });

  // Product grid — open / quick add
  els.grid.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      e.stopPropagation();
      addToCart(add.dataset.add);
      return;
    }
    const open = e.target.closest("[data-open]");
    if (open) openProduct(open.dataset.open);
  });

  // Modal
  $$("[data-close-modal]").forEach((el) => el.addEventListener("click", closeProduct));
  els.qtyMinus.addEventListener("click", () => {
    state.modalQty = Math.max(1, state.modalQty - 1);
    updateModalPrice();
  });
  els.qtyPlus.addEventListener("click", () => {
    state.modalQty = Math.min(20, state.modalQty + 1);
    updateModalPrice();
  });
  els.modalAdd.addEventListener("click", () => {
    if (!state.modalId) return;
    addToCart(state.modalId, state.modalQty);
    closeProduct();
    setTimeout(openCart, 180);
  });

  // Bag / drawer
  els.bagBtn.addEventListener("click", openCart);
  $$("[data-close-cart]").forEach((el) => el.addEventListener("click", closeCart));

  els.cartItems.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cart]");
    if (!btn) return;
    const { cart: action, id } = btn.dataset;
    if (action === "plus") changeQty(id, 1);
    else if (action === "minus") changeQty(id, -1);
    else if (action === "remove") removeFromCart(id);
  });

  els.checkout.addEventListener("click", () => {
    const { qty } = cartTotals();
    if (!qty) {
      toast("Your bag is empty. Add something shiny first.");
      return;
    }
    toast("This is a demo store — checkout isn't connected yet. DM @vero_atelier to order.");
  });

  // Mobile menu
  els.menuBtn.addEventListener("click", () => {
    if (els.mobileMenu.classList.contains("is-open")) closeMenu();
    else openMenu();
  });
  els.menuClose.addEventListener("click", closeMenu);
  $$("a", els.mobileMenu).forEach((link) => link.addEventListener("click", closeMenu));

  // Search shortcut + '/' hint
  els.searchToggle.addEventListener("click", () => {
    closeMenu();
    $("#shop").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => els.search.focus({ preventScroll: true }), 650);
  });

  document.addEventListener("keydown", (e) => {
    const tag = e.target.tagName;
    const typing = tag === "INPUT" || tag === "TEXTAREA" || e.target.isContentEditable;

    if (e.key === "/" && !typing) {
      e.preventDefault();
      $("#shop").scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => els.search.focus({ preventScroll: true }), 500);
    }

    if (e.key === "Escape") {
      if (els.modal.classList.contains("is-open")) closeProduct();
      else if (els.drawer.classList.contains("is-open")) closeCart();
      else if (els.mobileMenu.classList.contains("is-open")) closeMenu();
    }

    if (e.key === "Tab") trapFocus(e);
  });

  // Join form
  els.joinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = els.joinEmail.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    if (!valid) {
      els.joinEmail.focus();
      toast("That email looks a little fake. Try again?");
      return;
    }
    els.joinEmail.value = "";
    toast("You're on the list. Welcome to the cult.");
    spawnBubbles(els.joinForm);
  });

  // Scroll UI
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  window.addEventListener("resize", () => {
    updateScrollUI();
    closeMenuOnDesktop();
  });

  // Cursor hover state via delegation
  document.addEventListener("pointerover", (e) => {
    if (!e.target.closest) return;
    const hover = e.target.closest("a, button, .product-card, .phone-card, .orb-stage__product");
    $("#cursor")?.classList.toggle("is-hover", !!hover);
  });
  document.addEventListener("pointerdown", () => $("#cursor")?.classList.add("is-down"));
  document.addEventListener("pointerup", () => $("#cursor")?.classList.remove("is-down"));
}

function closeMenuOnDesktop() {
  if (window.innerWidth > 900) closeMenu();
}

function trapFocus(e) {
  const layer = els.modal.classList.contains("is-open")
    ? els.modal
    : els.drawer.classList.contains("is-open")
      ? els.drawer
      : els.mobileMenu.classList.contains("is-open")
        ? els.mobileMenu
        : null;
  if (!layer) return;

  const focusables = $$(
    'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
    layer
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);

  if (!focusables.length) return;
  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

/* ---------------- Scroll / nav ---------------- */

function updateScrollUI() {
  const y = window.scrollY;
  els.nav.classList.toggle("is-scrolled", y > 24);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? Math.min(100, (y / max) * 100) : 0;
  els.scrollBar.style.width = pct + "%";
}

function setYear() {
  const el = $("#year");
  if (el) el.textContent = new Date().getFullYear();
}

/* ---------------- Toasts ---------------- */

function toast(message) {
  while (els.toasts.children.length >= 3) {
    els.toasts.firstElementChild.remove();
  }
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = message;
  els.toasts.appendChild(el);
  setTimeout(() => {
    el.classList.add("is-out");
    setTimeout(() => el.remove(), 380);
  }, 3400);
}

function spawnBubbles(anchor) {
  const rect = anchor.getBoundingClientRect();
  for (let i = 0; i < 8; i++) {
    const b = document.createElement("i");
    b.style.cssText = `
      position: fixed;
      left: ${rect.left + rect.width / 2}px;
      top: ${rect.top + rect.height / 2}px;
      width: ${6 + Math.random() * 10}px;
      height: ${6 + Math.random() * 10}px;
      border-radius: 50%;
      pointer-events: none;
      z-index: 790;
      background: radial-gradient(circle at 35% 30%, #fff, rgba(216,255,62,.7) 35%, rgba(216,255,62,.1) 70%);
      border: 1px solid rgba(255,255,255,.4);
      transition: transform 1s cubic-bezier(.2,.8,.2,1), opacity 1s;
    `;
    document.body.appendChild(b);
    requestAnimationFrame(() => {
      const angle = Math.random() * Math.PI * 2;
      const dist = 50 + Math.random() * 110;
      b.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist - 40}px) scale(.2)`;
      b.style.opacity = "0";
    });
    setTimeout(() => b.remove(), 1100);
  }
}

/* ---------------- Reveal ---------------- */

function initReveal() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const items = $$(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------------- Cursor ---------------- */

function initCursor() {
  const fine = window.matchMedia("(pointer: fine)").matches;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const cursor = $("#cursor");
  if (!fine || reduced || !cursor) return;

  const dot = $(".cursor__dot", cursor);
  const glow = $(".cursor__glow", cursor);
  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let dx = mx;
  let dy = my;
  let gx = mx;
  let gy = my;

  window.addEventListener("pointermove", (e) => {
    mx = e.clientX;
    my = e.clientY;
  }, { passive: true });

  function frame() {
    dx += (mx - dx) * 0.42;
    dy += (my - dy) * 0.42;
    gx += (mx - gx) * 0.11;
    gy += (my - gy) * 0.11;
    dot.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    glow.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/* ---------------- Hero parallax ---------------- */

function initParallax() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const floats = $$("[data-parallax]");
  if (!floats.length) return;

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;

  window.addEventListener("mousemove", (e) => {
    targetX = e.clientX / window.innerWidth - 0.5;
    targetY = e.clientY / window.innerHeight - 0.5;
  }, { passive: true });

  function tick() {
    currentX += (targetX - currentX) * 0.06;
    currentY += (targetY - currentY) * 0.06;
    floats.forEach((el) => {
      const f = parseFloat(el.dataset.parallax) || 0;
      el.style.translate = `${currentX * f * 100}px ${currentY * f * 100}px`;
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* ---------------- Magnetic button ---------------- */

function initMagnet() {
  if (!window.matchMedia("(pointer: fine)").matches) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  $$("[data-magnet]").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.12;
      const y = (e.clientY - r.top - r.height / 2) * 0.2;
      el.style.transform = `translate(${x}px, ${y - 2}px)`;
    });
    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}

/* ---------------- Feed rail drag ---------------- */

function initRailDrag() {
  const rail = els.rail;
  if (!rail) return;
  let down = false;
  let startX = 0;
  let startScroll = 0;
  let moved = false;

  rail.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "mouse") return;
    down = true;
    moved = false;
    startX = e.clientX;
    startScroll = rail.scrollLeft;
    rail.setPointerCapture(e.pointerId);
    rail.style.cursor = "grabbing";
  });

  rail.addEventListener("pointermove", (e) => {
    if (!down) return;
    const delta = e.clientX - startX;
    if (Math.abs(delta) > 4) moved = true;
    rail.scrollLeft = startScroll - delta;
  });

  const up = () => {
    down = false;
    rail.style.cursor = "";
    if (moved) {
      rail.addEventListener("click", (e) => e.preventDefault(), { once: true, capture: true });
    }
  };

  rail.addEventListener("pointerup", up);
  rail.addEventListener("pointercancel", up);
  rail.addEventListener("pointerleave", () => {
    if (down) up();
  });
}
