/* AZEE Aesthetic Clinic & Maternity Home - store logic (shared, per-variant storage keys) */
const PRODUCTS = [
  { id: "melano", name: "MELANO Cream", size: "25 gm", lines: ["Invisible Formula", "Quality in Dermatology"], brand: "MAXITECH", img: "images/melano.jpg" },
  { id: "hair-renew", name: "HAIR RENEW Shampoo", size: "150ml", lines: ["With Conditioner & Hair Softener", "Reveals deeply radiant, smooth, even-toned hair"], brand: "MAXITECH", img: "images/hair-renew.jpg" },
  { id: "alanin", name: "ALANIN", size: "30 gm", lines: ["Phenylalanine & Niacinamide", "Pigmentation Control"], brand: "MAXITECH", img: "images/alanin.jpg" }
];
const V = document.body.dataset.variant || "3";
const K = { cart: "azee" + V + "_cart", prices: "azee" + V + "_prices", orders: "azee" + V + "_orders", contact: "azee" + V + "_contact" };
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
function load(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } }
function save(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
function getCart() { return load(K.cart, {}); }
function setCart(c) { save(K.cart, c); renderBadge(); }
function getPrices() { return load(K.prices, {}); }
function priceText(id) { const p = getPrices()[id]; return (p && String(p).trim()) ? String(p).trim() : "Price: to be confirmed"; }
function isPriced(id) { const p = getPrices()[id]; return !!(p && String(p).trim()); }
function priceHTML(id) { return `<p class="price${isPriced(id) ? "" : " tbc"}" data-price="${id}">${priceText(id)}</p>`; }
function itemCount() { return Object.values(getCart()).reduce((a, b) => a + b, 0); }
function countLine() { const n = itemCount(); return `<p class="sum-count">${n} item${n === 1 ? "" : "s"}</p>`; }
function priceNum(id) { const p = getPrices()[id]; if (!p) return null; const n = parseFloat(String(p).replace(/[^0-9.]/g, "")); return isNaN(n) ? null : n; }
function cartCount() { return Object.values(getCart()).reduce((a, b) => a + b, 0); }
let lastBadgeCount = null;
function renderBadge() { const b = $("[data-cart-count]"); if (!b) return; const n = cartCount();
  b.textContent = n; b.style.display = n ? "inline-flex" : "none";
  if (lastBadgeCount !== null && n !== lastBadgeCount && n > 0) { b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); }
  lastBadgeCount = n; }
function toast(msg) { let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); } t.textContent = msg; t.classList.add("show"); setTimeout(() => t.classList.remove("show"), 1800); }
function addToCart(id, qty) { const c = getCart(); c[id] = (c[id] || 0) + (qty || 1); if (c[id] <= 0) delete c[id]; setCart(c); toast("Added to cart"); }
function productById(id) { return PRODUCTS.find(p => p.id === id); }

function cardHTML(p, style) {
  if (style === "hcard") {
    return `<article class="product-card hcard">
      <a class="hcard-img" href="product.html?p=${p.id}"><img src="${p.img}" alt="${p.name}"></a>
      <div class="card-body">
        <p class="brand">${p.brand}</p>
        <h3><a href="product.html?p=${p.id}">${p.name}</a></h3>
        <p class="size">${p.size}</p>
        ${p.lines.map(l => `<p class="line">${l}</p>`).join("")}
        ${priceHTML(p.id)}
        <div class="row-actions"><button class="btn" data-add="${p.id}">Add to Cart</button><a class="btn btn-ghost" href="product.html?p=${p.id}">View Details</a></div>
      </div></article>`;
  }
  if (style === "ccard") {
    return `<article class="product-card ccard">
      <a href="product.html?p=${p.id}"><img src="${p.img}" alt="${p.name}"></a>
      <div class="card-body">
        <p class="brand">${p.brand}</p>
        <h3><a href="product.html?p=${p.id}">${p.name}</a></h3>
        <p class="size">${p.size}</p>
        ${p.lines.map(l => `<p class="line">${l}</p>`).join("")}
        ${priceHTML(p.id)}
        <div class="row-actions"><button class="btn" data-add="${p.id}">Add to Cart</button><a class="btn btn-outline" href="product.html?p=${p.id}">View Details</a></div>
      </div></article>`;
  }
  if (style === "wcard") {
    return `<article class="product-card wcard">
      <div class="wcard-head"><p class="brand">${p.brand}</p><h3><a href="product.html?p=${p.id}">${p.name}</a></h3></div>
      <a href="product.html?p=${p.id}"><img src="${p.img}" alt="${p.name}"></a>
      <div class="card-body">
        <p class="size">${p.size}</p>
        ${p.lines.map(l => `<p class="line">${l}</p>`).join("")}
        ${priceHTML(p.id)}
      </div>
      <button class="btn wcard-bar" data-add="${p.id}">Add to Cart</button>
      <a class="btn btn-ghost btn-wide wcard-view" href="product.html?p=${p.id}">View Details</a></article>`;
  }
  if (style === "trow") {
    return `<div class="shop-trow">
      <a href="product.html?p=${p.id}"><img src="${p.img}" alt="${p.name}"></a>
      <h3><a href="product.html?p=${p.id}">${p.name}</a></h3>
      <p class="t-brand">${p.brand}</p><p class="t-size">${p.size}</p>
      ${priceHTML(p.id)}
      <div class="trow-actions"><button class="btn" data-add="${p.id}">Add to Cart</button><a class="btn btn-ghost" href="product.html?p=${p.id}">View Details</a></div>
    </div>`;
  }
  if (style === "row") {
    return `<article class="product-row">
      <a class="row-img" href="product.html?p=${p.id}"><img src="${p.img}" alt="${p.name}"></a>
      <div class="row-body">
        <p class="brand">${p.brand}</p>
        <h3><a href="product.html?p=${p.id}">${p.name}</a></h3>
        <p class="size">${p.size}</p>
        ${p.lines.map(l => `<p class="line">${l}</p>`).join("")}
        ${priceHTML(p.id)}
        <div class="row-actions"><button class="btn" data-add="${p.id}">Add to Cart</button><a class="btn btn-ghost" href="product.html?p=${p.id}">View Details</a></div>
      </div></article>`;
  }
  return `<article class="product-card">
    <a href="product.html?p=${p.id}"><img src="${p.img}" alt="${p.name}"></a>
    <div class="card-body">
      <p class="brand">${p.brand}</p>
      <h3><a href="product.html?p=${p.id}">${p.name}</a></h3>
      <p class="size">${p.size}</p>
      ${p.lines.map(l => `<p class="line">${l}</p>`).join("")}
      ${priceHTML(p.id)}
      <button class="btn" data-add="${p.id}">Add to Cart</button>
    </div></article>`;
}
function bindAddButtons(root) { $$("[data-add]", root).forEach(b => b.addEventListener("click", () => addToCart(b.dataset.add, 1))); }

function brandBlockHTML() {
  return `<article class="brand-block"><img src="images/logo-transparent.png" alt="AZEE Aesthetic Clinic & Maternity Home logo"><h3>AZEE Aesthetic Clinic &amp; Maternity Home</h3><p class="line">Medicated Products</p></article>`;
}
function boutiqueHTML(cardStyle) {
  return `<div class="cards-3">${PRODUCTS.map(p => cardHTML(p, cardStyle)).join("")}</div>`;
}
function renderHome() {
  $$("[data-hero-price]").forEach(el => { el.textContent = priceText(el.dataset.heroPrice); });
  $$("[data-hero-add]").forEach(b => b.addEventListener("click", () => addToCart(b.dataset.heroAdd, 1)));
  const grid = $("[data-home-products]"); if (!grid) return;
  const style = grid.dataset.homeProducts;
  if (style === "boutique-h") { grid.innerHTML = boutiqueHTML("hcard"); }
  else { grid.innerHTML = PRODUCTS.map(p => cardHTML(p, style)).join(""); }
  bindAddButtons(grid);
}
function renderShop() {
  const grid = $("[data-shop-products]"); if (!grid) return;
  const style = grid.dataset.shopProducts;
  if (style === "boutique") { grid.innerHTML = boutiqueHTML("ccard"); }
  else { grid.innerHTML = PRODUCTS.map(p => cardHTML(p, style)).join(""); }
  bindAddButtons(grid);
}
function renderDetail() {
  const wrap = $("[data-detail]"); if (!wrap) return;
  const id = new URLSearchParams(location.search).get("p") || "melano";
  const p = productById(id) || PRODUCTS[0];
  document.title = p.name + " - AZEE Aesthetic Clinic & Maternity Home";
  const crumb = $("[data-breadcrumb]");
  if (crumb) crumb.innerHTML = `<a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <span>${p.name}</span>`;
  const factsList = [`Size: ${p.size}`, `Brand: ${p.brand}`];
  if (p.id === "melano") factsList.push("Code: STT056789");
  const factsHTML = document.body.dataset.variant === "3" ? `<div class="facts-list"><h2>Product Facts</h2>${factsList.map(f => `<p>${f}</p>`).join("")}</div>` : "";
  wrap.innerHTML = `
    <div class="detail-media"><img data-main-img src="${p.img}" alt="${p.name}"></div>
    <div class="detail-body">
      <p class="brand">${p.brand}</p>
      <h1>${p.name}</h1>
      <p class="size">${p.size}</p>
      ${p.lines.map(l => `<p class="line">${l}</p>`).join("")}
      ${priceHTML(p.id)}
      <div class="buy-row"><div class="qty-row"><label for="qty">Quantity</label>
        <div class="qty-ctrl"><button type="button" data-qminus aria-label="Decrease quantity">-</button><input id="qty" type="number" value="1" min="1"><button type="button" data-qplus aria-label="Increase quantity">+</button></div>
      </div>
      <button class="btn" data-detail-add>Add to Cart</button></div>
      ${factsHTML}
      ${document.body.dataset.variant === "5" ? '<div data-accordions></div>' : ''}
    </div>`;
  const qty = $("#qty", wrap);
  $("[data-qminus]", wrap).addEventListener("click", () => { qty.value = Math.max(1, (parseInt(qty.value) || 1) - 1); });
  $("[data-qplus]", wrap).addEventListener("click", () => { qty.value = (parseInt(qty.value) || 1) + 1; });
  $("[data-detail-add]", wrap).addEventListener("click", () => addToCart(p.id, Math.max(1, parseInt(qty.value) || 1)));
  const acc = $("[data-accordions]");
  if (acc) {
    const facts = [`Name: ${p.name}`, `Size: ${p.size}`, `Brand: ${p.brand}`];
    if (p.id === "melano") facts.push("Code: STT056789");
    acc.innerHTML = `
      <details class="acc closed"><summary>On the Box</summary><div class="acc-body"><div class="acc-inner">${p.lines.map(l => `<p>&ldquo;${l}&rdquo;</p>`).join("")}</div></div></details>
      <details class="acc closed"><summary>Product Facts</summary><div class="acc-body"><div class="acc-inner">${facts.map(f => `<p>${f}</p>`).join("")}</div></div></details>
      <details class="acc closed"><summary>Price</summary><div class="acc-body"><div class="acc-inner"><p>${priceText(p.id)}</p></div></div></details>`;
    $$(".acc > summary", acc).forEach(sum => sum.addEventListener("click", e => {
      e.preventDefault();
      const det = sum.parentElement, accBody = det.querySelector(".acc-body");
      accBody.getAnimations().forEach(a => a.cancel());
      const ACC_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
      if (det.open) {
        const startH = accBody.offsetHeight;
        det.classList.add("closed");
        const anim = accBody.animate([{ height: startH + "px" }, { height: "0px" }], { duration: 320, easing: ACC_EASE, fill: "forwards" });
        anim.onfinish = () => { det.open = false; anim.cancel(); };
      } else {
        det.open = true; det.classList.remove("closed");
        const anim = accBody.animate([{ height: "0px" }, { height: accBody.offsetHeight + "px" }], { duration: 320, easing: ACC_EASE, fill: "forwards" });
        anim.onfinish = () => anim.cancel();
      }
    }));
  }
  // I-01: Other Products row after the detail section
  const others = PRODUCTS.filter(x => x.id !== p.id);
  wrap.insertAdjacentHTML("afterend", `<section class="other-products"><h2>Other Products</h2><div class="other-grid">${others.map(o => `
    <article class="mini-card">
      <a href="product.html?p=${o.id}"><img src="${o.img}" alt="${o.name}"></a>
      <div class="mini-body"><h3><a href="product.html?p=${o.id}">${o.name}</a></h3><p class="size">${o.size}</p>${priceHTML(o.id)}
      <button class="btn" data-add="${o.id}">Add to Cart</button>
      <a class="btn btn-ghost mini-view" href="product.html?p=${o.id}">View Details</a></div>
    </article>`).join("")}</div></section>`);
  bindAddButtons(wrap.parentElement);
  // I-02 + R2-C-01 + R2-I-01: sticky mobile buy bar (name + price state + action).
  // Shown only while the in-flow buy block is out of view; instant show/hide, no animation.
  document.body.classList.add("has-sticky");
  document.body.insertAdjacentHTML("beforeend", `<div class="sticky-buy"><span class="sticky-name">${p.name}</span>${priceHTML(p.id)}<button class="btn" data-sticky-add>Add to Cart</button></div>`);
  $("[data-sticky-add]").addEventListener("click", () => addToCart(p.id, Math.max(1, parseInt(($("#qty") || {}).value) || 1)));
  const buyBlock = $(".buy-row", wrap), bar = $(".sticky-buy");
  if (buyBlock && bar && "IntersectionObserver" in window) {
    new IntersectionObserver(entries => { bar.classList.toggle("show", !entries[0].isIntersecting); }, { threshold: 0 }).observe(buyBlock);
  } else if (bar) { bar.classList.add("show"); }
}
function cartRowsHTML(editable) {
  const c = getCart(); const ids = Object.keys(c);
  if (!ids.length) return `<p class="empty">Your cart is empty.</p><p><a class="btn" href="shop.html">Shop</a></p>`;
  return ids.map(id => { const p = productById(id); if (!p) return ""; const n = priceNum(id);
    const lineTotal = n !== null ? (n * c[id]).toString() : priceText(id);
    return `<div class="cart-row">
      <img src="${p.img}" alt="${p.name}">
      <div class="cart-info"><h3>${p.name}</h3><p class="size">${p.size}</p></div>
      ${editable ? `<div class="qty-ctrl"><button type="button" data-dec="${id}" aria-label="Decrease">-</button><span>${c[id]}</span><button type="button" data-inc="${id}" aria-label="Increase">+</button></div>
      <p class="line-total${n === null ? " tbc" : ""}">${lineTotal}</p>
      <button type="button" class="remove-btn" data-remove="${id}">Remove</button>`
      : `<p class="qty-label">Quantity: ${c[id]}</p><p class="line-total${n === null ? " tbc" : ""}">${lineTotal}</p>`}
    </div>`; }).join("");
}
function summaryHTML(mode) {
  const c = getCart(); const ids = Object.keys(c);
  let total = 0, allPriced = ids.length > 0;
  ids.forEach(id => { const n = priceNum(id); if (n === null) allPriced = false; else total += n * c[id]; });
  const totalLine = `<p class="sum-line sum-total"><span>Total</span><span>${allPriced ? total : '<span class="tbc-text">Price: to be confirmed</span>'}</span></p>`;
  if (mode === "cart") return `<h2>Order Summary</h2>${countLine()}${totalLine}`;
  const lines = ids.map(id => { const p = productById(id); const n = priceNum(id);
    return `<p class="sum-line"><span>${p.name} ${p.size} x ${c[id]}</span>${n !== null ? `<span>${n * c[id]}</span>` : ""}</p>`; }).join("");
  return `<h2>Order Summary</h2>${countLine()}${lines}${totalLine}`;
}
function renderCart() {
  const wrap = $("[data-cart]"); if (!wrap) return;
  wrap.innerHTML = cartRowsHTML(true);
  const sum = $("[data-summary]"); if (sum) sum.innerHTML = summaryHTML("cart");
  const co = $("[data-checkout-btn]"); if (co) co.style.display = Object.keys(getCart()).length ? "" : "none";
  $$("[data-inc]", wrap).forEach(b => b.addEventListener("click", () => { addToCartSilent(b.dataset.inc, 1); renderCart(); }));
  $$("[data-dec]", wrap).forEach(b => b.addEventListener("click", () => { addToCartSilent(b.dataset.dec, -1); renderCart(); }));
  $$("[data-remove]", wrap).forEach(b => b.addEventListener("click", () => { const c = getCart(); delete c[b.dataset.remove]; setCart(c); renderCart(); }));
}
function addToCartSilent(id, d) { const c = getCart(); c[id] = (c[id] || 0) + d; if (c[id] <= 0) delete c[id]; setCart(c); }
function renderCheckout() {
  const sum = $("[data-summary]"); if (sum && $("[data-checkout-form]")) sum.innerHTML = summaryHTML("checkout");
  const form = $("[data-checkout-form]"); if (!form) return;
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const c = getCart(); if (!Object.keys(c).length) { toast("Your cart is empty"); return; }
    const fd = new FormData(form);
    const order = { id: "AZEE-" + Date.now(), date: new Date().toISOString(),
      name: fd.get("name"), phone: fd.get("phone"), address: fd.get("address"), city: fd.get("city"),
      items: Object.keys(c).map(id => { const p = productById(id); return { name: p.name, size: p.size, qty: c[id], price: priceText(id) }; }) };
    const orders = load(K.orders, []); orders.push(order); save(K.orders, orders);
    setCart({});
    const conf = $("[data-confirmation]");
    conf.innerHTML = `<h2>Order Placed</h2><p>Order number: ${order.id}</p>
      <p>${order.name} - ${order.phone}</p><p>${order.address}, ${order.city}</p>
      <p class="sum-count">${order.items.reduce((a, i) => a + i.qty, 0)} item${order.items.reduce((a, i) => a + i.qty, 0) === 1 ? "" : "s"}</p>
      ${order.items.map(i => `<p class="sum-line"><span>${i.name} (${i.size}) x ${i.qty}</span>${i.price !== "Price: to be confirmed" ? `<span>${i.price}</span>` : ""}</p>`).join("")}
      ${(() => { let t = 0, all = order.items.length > 0; order.items.forEach(i => { const n = parseFloat(String(i.price).replace(/[^0-9.]/g, "")); if (i.price === "Price: to be confirmed" || isNaN(n)) all = false; else t += n * i.qty; }); return `<p class="sum-line sum-total"><span>Total</span><span>${all ? t : '<span class="tbc-text">Price: to be confirmed</span>'}</span></p>`; })()}
      <p><a class="btn" href="shop.html">Continue Shopping</a></p>`;
    conf.style.display = ""; conf.classList.remove("settle"); void conf.offsetWidth; conf.classList.add("settle"); form.style.display = "none"; if (sum) (sum.closest(".summary-box") || sum).style.display = "none";
    $$("[data-place-order]").forEach(b => b.style.display = "none");
    conf.scrollIntoView();
  });
}
function renderAdmin() {
  const form = $("[data-admin-prices]"); if (!form) return;
  const prices = getPrices();
  PRODUCTS.forEach(p => { const inp = form.elements[p.id]; if (inp) inp.value = prices[p.id] || ""; });
  const showStates = () => PRODUCTS.forEach(p => { const el = document.querySelector(`[data-price-state="${p.id}"]`); if (el) el.textContent = "Currently showing: " + priceText(p.id); });
  showStates();
  form.addEventListener("submit", e => {
    e.preventDefault();
    const out = {}; PRODUCTS.forEach(p => { const v = form.elements[p.id].value.trim(); if (v) out[p.id] = v; });
    save(K.prices, out);
    showStates();
    const st = $("[data-admin-status]"); if (st) st.textContent = "Saved. Prices are now shown on the storefront.";
    toast("Saved");
  });
  const fform = $("[data-admin-footer]");
  const contact = $("[data-admin-contact]"); if (contact) contact.value = load(K.contact, "Details to be confirmed");
  if (fform) fform.addEventListener("submit", e => {
    e.preventDefault();
    if (contact) save(K.contact, contact.value.trim() || "Details to be confirmed");
    const st = $("[data-footer-status]"); if (st) st.textContent = "Saved. The footer contact line is updated.";
    toast("Saved");
  });
  const list = $("[data-admin-orders]");
  if (list) {
    const orders = load(K.orders, []);
    list.innerHTML = orders.length ? orders.slice().reverse().map(o => `<div class="order-card"><h3>${o.id}</h3><p>${new Date(o.date).toLocaleString()}</p><p>${o.name} - ${o.phone}</p><p>${o.address}, ${o.city}</p>${o.items.map(i => `<p class="sum-line"><span>${i.name} (${i.size}) x ${i.qty}</span><span>${i.price}</span></p>`).join("")}</div>`).join("") : `<p class="empty">No orders yet.</p>`;
  }
}
function renderContact() { const el = $("[data-contact-text]"); if (el) el.textContent = load(K.contact, "Details to be confirmed"); }
document.addEventListener("DOMContentLoaded", () => { renderBadge(); renderHome(); renderShop(); renderDetail(); renderCart(); renderCheckout(); renderAdmin(); renderContact(); });
