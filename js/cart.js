/* ==========================================================================
   SOLECRAFT — cart.js
   Cart & wishlist state (persisted in localStorage, shared across pages and
   browser tabs) and the shopping-bag page controller.
   Events: "cart:change" and "wishlist:change" fire on document after updates.
   ========================================================================== */

/* Safe storage wrapper — falls back to memory if localStorage is blocked
   (e.g. some private-browsing modes), so the store never crashes. */
const SafeStore = (() => {
  const memory = {};
  let available = true;
  try {
    const k = "__sc_test__";
    localStorage.setItem(k, k);
    localStorage.removeItem(k);
  } catch {
    available = false;
  }
  return {
    get(key, fallback) {
      try {
        const raw = available ? localStorage.getItem(key) : memory[key];
        return raw ? JSON.parse(raw) : fallback;
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      const raw = JSON.stringify(value);
      if (available) {
        try {
          localStorage.setItem(key, raw);
          return;
        } catch {
          /* quota exceeded — fall through to memory */
        }
      }
      memory[key] = raw;
    },
  };
})();

const Cart = (() => {
  const KEY = "solecraft_cart_v1";
  const MAX = STORE_CONFIG.maxQtyPerItem;

  const lineKey = (id, color, size) => `${id}|${color}|${size}`;

  // Drop anything that no longer matches the catalogue (removed products, bad data).
  function read() {
    const raw = SafeStore.get(KEY, []);
    if (!Array.isArray(raw)) return [];
    return raw
      .filter((l) => {
        const p = Catalog.get(l.id);
        return p && p.colors.some((c) => c.name === l.color) && p.sizes.map(String).includes(String(l.size));
      })
      .map((l) => ({ ...l, size: String(l.size), qty: Math.min(MAX, Math.max(1, parseInt(l.qty, 10) || 1)) }));
  }

  function write(lines, detail = {}) {
    SafeStore.set(KEY, lines);
    document.dispatchEvent(new CustomEvent("cart:change", { detail }));
  }

  function add(id, colorName, size, qty = 1) {
    const product = Catalog.get(id);
    if (!product) return { ok: false, message: "This product is no longer available." };
    if (!product.inStock) return { ok: false, message: "This product is currently sold out." };
    const color = Catalog.color(product, colorName);
    size = String(size || "");
    if (!size) return { ok: false, message: "Please select a size." };
    if (!product.sizes.map(String).includes(size)) return { ok: false, message: `UK ${size} isn't offered for this style.` };
    if (Catalog.isSoldOut(product, color.name, size)) return { ok: false, message: `UK ${size} is sold out in ${color.name}.` };

    const lines = read();
    const key = lineKey(product.id, color.name, size);
    const existing = lines.find((l) => lineKey(l.id, l.color, l.size) === key);
    const want = Math.max(1, parseInt(qty, 10) || 1);
    let capped = false;
    if (existing) {
      const next = existing.qty + want;
      capped = next > MAX;
      existing.qty = Math.min(MAX, next);
    } else {
      capped = want > MAX;
      lines.push({ id: product.id, color: color.name, size, qty: Math.min(MAX, want), addedAt: Date.now() });
    }
    write(lines, { bump: true });
    return {
      ok: true,
      capped,
      product,
      color,
      size,
      message: capped ? `You can order up to ${MAX} of each size.` : "",
    };
  }

  /* Change quantity, size or colour of a line. Changing size/colour into a
     combination that's already in the bag merges the two lines. */
  function update(key, changes) {
    const lines = read();
    const idx = lines.findIndex((l) => lineKey(l.id, l.color, l.size) === key);
    if (idx === -1) return { ok: false };
    const line = { ...lines[idx], ...changes };
    line.size = String(line.size);
    line.qty = Math.min(MAX, Math.max(1, parseInt(line.qty, 10) || 1));
    const product = Catalog.get(line.id);
    if (Catalog.isSoldOut(product, line.color, line.size)) {
      return { ok: false, message: `UK ${line.size} is sold out in ${line.color}.` };
    }
    const newKey = lineKey(line.id, line.color, line.size);
    const dupIdx = lines.findIndex((l, i) => i !== idx && lineKey(l.id, l.color, l.size) === newKey);
    let merged = false;
    if (dupIdx !== -1) {
      lines[dupIdx].qty = Math.min(MAX, lines[dupIdx].qty + line.qty);
      lines.splice(idx, 1);
      merged = true;
    } else {
      lines[idx] = line;
    }
    write(lines);
    return { ok: true, merged, key: merged ? newKey : lineKey(line.id, line.color, line.size) };
  }

  function remove(key) {
    write(read().filter((l) => lineKey(l.id, l.color, l.size) !== key));
  }

  function clear() {
    write([]);
  }

  // Lines enriched with product data and prices.
  function items() {
    return read().map((l) => {
      const product = Catalog.get(l.id);
      const color = Catalog.color(product, l.color);
      return {
        ...l,
        key: lineKey(l.id, l.color, l.size),
        product,
        colorObj: color,
        image: color.images[0],
        unitPrice: product.price,
        unitMrp: product.originalPrice || product.price,
        lineTotal: product.price * l.qty,
      };
    });
  }

  const count = () => read().reduce((n, l) => n + l.qty, 0);

  /* Totals. paymentMethod "cod" adds the COD handling fee. */
  function totals(paymentMethod) {
    const list = items();
    const ship = STORE_CONFIG.shipping;
    const subtotal = list.reduce((s, l) => s + l.lineTotal, 0);
    const mrpTotal = list.reduce((s, l) => s + l.unitMrp * l.qty, 0);
    const shipping = subtotal === 0 || subtotal >= ship.freeShippingThreshold ? 0 : ship.standardFee;
    const codFee = paymentMethod === "cod" && subtotal > 0 ? STORE_CONFIG.cod.fee : 0;
    return {
      count: list.reduce((n, l) => n + l.qty, 0),
      subtotal,
      mrpTotal,
      savings: mrpTotal - subtotal,
      shipping,
      codFee,
      total: subtotal + shipping + codFee,
      remainingForFree: Math.max(0, ship.freeShippingThreshold - subtotal),
    };
  }

  // Keep other open tabs in sync.
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) document.dispatchEvent(new CustomEvent("cart:change", { detail: {} }));
  });

  return { add, update, remove, clear, items, count, totals, lineKey, MAX };
})();

const Wishlist = (() => {
  const KEY = "solecraft_wishlist_v1";
  const read = () => {
    const raw = SafeStore.get(KEY, []);
    return Array.isArray(raw) ? raw.filter((id) => Catalog.get(id)) : [];
  };
  const write = (ids) => {
    SafeStore.set(KEY, ids);
    document.dispatchEvent(new CustomEvent("wishlist:change"));
  };
  const has = (id) => read().includes(id);
  function toggle(id) {
    const ids = read();
    const i = ids.indexOf(id);
    if (i === -1) ids.unshift(id);
    else ids.splice(i, 1);
    write(ids);
    return i === -1;
  }
  function add(id) {
    if (!has(id)) write([id, ...read()]);
  }
  window.addEventListener("storage", (e) => {
    if (e.key === KEY) document.dispatchEvent(new CustomEvent("wishlist:change"));
  });
  return { has, toggle, add, items: read, count: () => read().length, clear: () => write([]) };
})();

/* ==========================================================================
   Shopping bag page (cart.html)
   ========================================================================== */
function initCartPage() {
  const root = document.getElementById("cart-root");
  if (!root) return;
  const { icon, escapeHtml, formatPrice, plural, toast } = SC;
  const ship = STORE_CONFIG.shipping;

  const option = (value, label, selected, disabled) =>
    `<option value="${escapeHtml(value)}"${selected ? " selected" : ""}${disabled ? " disabled" : ""}>${escapeHtml(label)}</option>`;

  function lineHtml(l, i) {
    const p = l.product;
    const url = Catalog.url(p, l.color);
    const colorSelect = p.colors.map((c) => option(c.name, c.name, c.name === l.color)).join("");
    const sizeSelect = p.sizes
      .map((s) => {
        const out = Catalog.isSoldOut(p, l.color, s);
        return option(s, `UK ${s}${out ? " — sold out" : ""}`, String(s) === l.size, out && String(s) !== l.size);
      })
      .join("");
    return `
      <li class="cart-item" data-key="${escapeHtml(l.key)}">
        <a class="cart-item__media" href="${url}" tabindex="-1" aria-hidden="true">
          <img src="${Catalog.img(l.image, "sm")}" alt="" width="132" height="165" loading="lazy">
        </a>
        <div>
          <div class="cart-item__top">
            <div>
              <span class="cart-item__brand">${escapeHtml(p.brand)}</span><br>
              <a class="cart-item__name" href="${url}">${escapeHtml(p.name)}</a>
            </div>
            <div class="cart-item__price">
              ${formatPrice(l.lineTotal)}
              ${p.originalPrice ? `<span class="price__mrp"><span class="visually-hidden">MRP </span>${formatPrice(l.unitMrp * l.qty)}</span>` : ""}
            </div>
          </div>
          <div class="cart-item__opts">
            <div class="field">
              <label class="visually-hidden" for="color-${i}">Colour for ${escapeHtml(p.name)}</label>
              <select class="select" id="color-${i}" data-change="color" data-focus-id="color-${escapeHtml(l.key)}">${colorSelect}</select>
            </div>
            <div class="field">
              <label class="visually-hidden" for="size-${i}">Size for ${escapeHtml(p.name)}</label>
              <select class="select" id="size-${i}" data-change="size" data-focus-id="size-${escapeHtml(l.key)}">${sizeSelect}</select>
            </div>
          </div>
          <div class="cart-item__bottom">
            <div>
              <div class="qty qty--sm" role="group" aria-label="Quantity for ${escapeHtml(p.name)}">
                <button type="button" data-qty="-1" data-focus-id="dec-${escapeHtml(l.key)}" aria-label="Decrease quantity"${l.qty <= 1 ? " disabled" : ""}>${icon("minus")}</button>
                <output aria-live="polite" aria-label="Quantity">${l.qty}</output>
                <button type="button" data-qty="1" data-focus-id="inc-${escapeHtml(l.key)}" aria-label="Increase quantity"${l.qty >= Cart.MAX ? " disabled" : ""}>${icon("plus")}</button>
              </div>
              <span class="cart-item__each">${formatPrice(l.unitPrice)} each${l.qty >= Cart.MAX ? ` · max ${Cart.MAX}` : ""}</span>
            </div>
            <div class="cart-item__links">
              <button class="btn btn--ghost small" type="button" data-action="save">Move to wishlist</button>
              <button class="btn btn--ghost small is-danger" type="button" data-action="remove">Remove</button>
            </div>
          </div>
        </div>
      </li>`;
  }

  function summaryHtml(t) {
    const pct = Math.min(100, Math.round((t.subtotal / ship.freeShippingThreshold) * 100));
    return `
      <aside class="summary" aria-labelledby="summary-title">
        <h2 id="summary-title">Order summary</h2>
        <div class="ship-progress">
          ${
            t.remainingForFree > 0
              ? `Add <strong>${formatPrice(t.remainingForFree)}</strong> more for free shipping.`
              : `<strong>You've unlocked free shipping.</strong>`
          }
          <div class="ship-progress__bar" aria-hidden="true"><div class="ship-progress__fill" style="width:${pct}%"></div></div>
        </div>
        <dl class="summary__rows">
          <div class="summary__row"><dt>Subtotal (${plural(t.count, "item", "items")})</dt><dd>${formatPrice(t.mrpTotal)}</dd></div>
          ${t.savings > 0 ? `<div class="summary__row summary__row--saving"><dt>Discount on MRP</dt><dd>− ${formatPrice(t.savings)}</dd></div>` : ""}
          <div class="summary__row"><dt>Shipping</dt><dd>${t.shipping ? formatPrice(t.shipping) : "Free"}</dd></div>
          <div class="summary__row summary__row--total"><dt>Total</dt><dd>${formatPrice(t.total)}</dd></div>
        </dl>
        <p class="summary__note">Prices include GST. A ${formatPrice(STORE_CONFIG.cod.fee)} fee applies if you choose Cash on Delivery.</p>
        <a class="btn btn--primary btn--lg btn--block" href="checkout.html">Proceed to checkout ${icon("arrowRight")}</a>
        <ul class="summary__trust" role="list">
          <li>${icon("returns")}${STORE_CONFIG.returns.windowDays}-day returns on unworn pairs</li>
          <li>${icon("truck")}Dispatch in ${ship.processingDays.join("–")} business days</li>
          <li>${icon("lock")}We never store your card details</li>
        </ul>
      </aside>`;
  }

  function render() {
    const lines = Cart.items();
    const focusId = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.focusId : null;
    const countEl = document.getElementById("cart-count");
    if (countEl) countEl.textContent = lines.length ? plural(Cart.count(), "item", "items") : "";

    if (!lines.length) {
      root.innerHTML = `
        <div class="empty-state" style="margin-block:var(--s-6) var(--s-8)">
          <span class="empty-state__icon">${icon("bag")}</span>
          <h2>Your bag is empty</h2>
          <p>Looks like you haven't added anything yet. Explore the collection and find your next everyday pair.</p>
          <div style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center">
            <a class="btn btn--primary" href="shop.html">Shop all footwear</a>
            ${Wishlist.count() ? `<a class="btn btn--outline" href="wishlist.html">View wishlist (${Wishlist.count()})</a>` : ""}
          </div>
        </div>`;
      return;
    }

    root.innerHTML = `
      <div class="cart-layout">
        <section aria-labelledby="bag-items-title">
          <h2 class="visually-hidden" id="bag-items-title">Items in your bag</h2>
          <ul class="cart-items" role="list">${lines.map(lineHtml).join("")}</ul>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:var(--s-5)">
            <a class="link-arrow" href="shop.html">${icon("arrowLeft")} Continue shopping</a>
            <button class="btn btn--ghost small is-danger" type="button" data-action="clear">Empty bag</button>
          </div>
        </section>
        ${summaryHtml(Cart.totals())}
      </div>`;

    if (focusId) {
      const el = root.querySelector(`[data-focus-id="${CSS.escape(focusId)}"]`);
      if (el && !el.disabled) el.focus();
    }
  }

  root.addEventListener("click", (e) => {
    const item = e.target.closest(".cart-item");
    const qtyBtn = e.target.closest("[data-qty]");
    const action = e.target.closest("[data-action]");
    if (qtyBtn && item) {
      const line = Cart.items().find((l) => l.key === item.dataset.key);
      if (line) Cart.update(line.key, { qty: line.qty + Number(qtyBtn.dataset.qty) });
      return;
    }
    if (!action) return;
    if (action.dataset.action === "clear") {
      Cart.clear();
      toast({ type: "success", title: "Your bag is now empty" });
      document.getElementById("main").focus();
      return;
    }
    if (!item) return;
    const line = Cart.items().find((l) => l.key === item.dataset.key);
    if (!line) return;
    if (action.dataset.action === "remove") {
      Cart.remove(line.key);
      toast({ type: "success", title: "Removed from bag", message: `${line.product.brand} ${line.product.name} · UK ${line.size}` });
    }
    if (action.dataset.action === "save") {
      Wishlist.add(line.id);
      Cart.remove(line.key);
      toast({ type: "success", title: "Moved to wishlist", message: `${line.product.brand} ${line.product.name}`, action: { label: "View", href: "wishlist.html" } });
    }
  });

  root.addEventListener("change", (e) => {
    const select = e.target.closest("[data-change]");
    const item = e.target.closest(".cart-item");
    if (!select || !item) return;
    const result = Cart.update(item.dataset.key, { [select.dataset.change]: select.value });
    if (!result.ok) {
      toast({ type: "error", title: "Couldn't update item", message: result.message });
      render();
    } else if (result.merged) {
      toast({ type: "info", title: "Combined with a matching item in your bag" });
    }
  });

  document.addEventListener("cart:change", render);
  render();
}

if (document.body.dataset.page === "cart") {
  document.addEventListener("DOMContentLoaded", initCartPage);
}
