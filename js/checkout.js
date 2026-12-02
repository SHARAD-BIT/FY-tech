/* ==========================================================================
   FRZE — checkout.js
   Checkout form: contact & shipping validation (Indian phone, PIN code and
   PIN-to-state check), payment-method selection, live order summary, and an
   honest result when no payment gateway is connected.

   ── Connecting a payment gateway (see README.md for the full checklist) ──
   Card / UPI / net-banking details must NEVER be collected on this page.
   With a provider such as Razorpay, Cashfree or PayU:
     1. Send the order (line items, address, contact) to YOUR server.
     2. The server re-prices the order from its own catalogue (never trust
        prices sent from the browser), creates a gateway order and returns
        its id.
     3. Open the provider's hosted / embedded checkout with that id. The
        customer enters payment details there, on the provider's PCI-DSS
        compliant form.
     4. The server verifies the payment signature or webhook, marks the
        order paid and sends the confirmation email/SMS.
   Then set STORE_CONFIG.payments.enabled = true and implement
   startPayment() below.
   ========================================================================== */

(() => {
  "use strict";
  if (SC.page !== "checkout") return;

  const { $, $$, icon, escapeHtml, formatPrice, plural, validateForm, validateField, attachLiveValidation, setFieldState, normalisePhone, formatAddress } = SC;
  const cfg = STORE_CONFIG;
  const DETAILS_KEY = "frze_checkout_details_v1";

  const root = $("#checkout-root");
  const form = $("#checkout-form");
  const summaryEl = $("#checkout-summary");
  const dialog = $("#checkout-dialog");
  let orderCompleted = false;

  const STATES = [
    ["Andhra Pradesh", "5"], ["Arunachal Pradesh", "7"], ["Assam", "7"], ["Bihar", "8"], ["Chhattisgarh", "4"],
    ["Goa", "4"], ["Gujarat", "3"], ["Haryana", "1"], ["Himachal Pradesh", "1"], ["Jharkhand", "8"],
    ["Karnataka", "5"], ["Kerala", "6"], ["Madhya Pradesh", "4"], ["Maharashtra", "4"], ["Manipur", "7"],
    ["Meghalaya", "7"], ["Mizoram", "7"], ["Nagaland", "7"], ["Odisha", "7"], ["Punjab", "1"],
    ["Rajasthan", "3"], ["Sikkim", "7"], ["Tamil Nadu", "6"], ["Telangana", "5"], ["Tripura", "7"],
    ["Uttar Pradesh", "2"], ["Uttarakhand", "2"], ["West Bengal", "7"],
    ["Andaman and Nicobar Islands", "7"], ["Chandigarh", "1"], ["Dadra and Nagar Haveli and Daman and Diu", "3"],
    ["Delhi", "1"], ["Jammu and Kashmir", "1"], ["Ladakh", "1"], ["Lakshadweep", "6"], ["Puducherry", "65"],
  ];
  // Longer delivery windows apply here (see shipping policy).
  const REMOTE = ["Andaman and Nicobar Islands", "Lakshadweep", "Ladakh", "Jammu and Kashmir", "Arunachal Pradesh", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Tripura", "Sikkim"];

  const PAYMENT_LABELS = { upi: "UPI", card: "Credit / debit card", netbanking: "Net banking", cod: "Cash on Delivery" };

  /* ---------- Empty bag ---------- */
  if (!Cart.count()) {
    root.innerHTML = `
      <div class="empty-state" style="margin-block:var(--s-6) var(--s-8)">
        <span class="empty-state__icon">${icon("bag")}</span>
        <h2>Your bag is empty</h2>
        <p>Add a pair to your bag to check out.</p>
        <a class="btn btn--primary" href="shop.html">Shop all footwear</a>
      </div>`;
    return;
  }

  /* ---------- Setup ---------- */
  const stateSelect = form.elements.state;
  stateSelect.insertAdjacentHTML("beforeend", STATES.map(([s]) => `<option value="${s}">${s}</option>`).join(""));

  const selectedPayment = () => (form.querySelector('input[name="payment"]:checked') || {}).value || "";

  /* ---------- Summary ---------- */
  function renderSummary() {
    const items = Cart.items();
    const t = Cart.totals(selectedPayment());
    const st = stateSelect.value;
    const days = REMOTE.includes(st) ? cfg.shipping.remoteDeliveryDays : cfg.shipping.deliveryDays;
    summaryEl.innerHTML = `
      <aside class="summary" aria-labelledby="co-summary-title">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px">
          <h2 id="co-summary-title">Order summary</h2>
          <a class="small" href="cart.html" style="font-weight:700">Edit bag</a>
        </div>
        <ul class="summary-items" role="list">
          ${items
            .map(
              (l) => `<li class="summary-item">
                <span class="summary-item__media"><img src="${Catalog.img(l.image, "sm")}" alt="" width="56" height="70"><span class="summary-item__qty" aria-hidden="true">${l.qty}</span></span>
                <span>
                  <span class="summary-item__name">${escapeHtml(l.product.brand)} ${escapeHtml(l.product.name)}</span>
                  <span class="summary-item__meta" style="display:block">${escapeHtml(l.color)} · UK ${l.size} · Qty ${l.qty}</span>
                </span>
                <span class="summary-item__price">${formatPrice(l.lineTotal)}</span>
              </li>`
            )
            .join("")}
        </ul>
        <dl class="summary__rows">
          <div class="summary__row"><dt>Subtotal (${plural(t.count, "item", "items")})</dt><dd>${formatPrice(t.mrpTotal)}</dd></div>
          ${t.savings > 0 ? `<div class="summary__row summary__row--saving"><dt>Discount on MRP</dt><dd>− ${formatPrice(t.savings)}</dd></div>` : ""}
          <div class="summary__row"><dt>Shipping</dt><dd>${t.shipping ? formatPrice(t.shipping) : "Free"}</dd></div>
          ${t.codFee ? `<div class="summary__row"><dt>COD handling fee</dt><dd>${formatPrice(t.codFee)}</dd></div>` : ""}
          <div class="summary__row summary__row--total"><dt>Total</dt><dd>${formatPrice(t.total)}</dd></div>
        </dl>
        <p class="summary__note">Inclusive of GST.${t.remainingForFree > 0 ? ` Add ${formatPrice(t.remainingForFree)} more for free shipping.` : ""}</p>
        <ul class="summary__trust" role="list">
          <li>${icon("truck")}Delivery in about ${cfg.shipping.processingDays[0] + days[0]}–${cfg.shipping.processingDays[1] + days[1]} business days${st ? ` to ${escapeHtml(st)}` : ""}</li>
          <li>${icon("returns")}${cfg.returns.windowDays}-day returns on unworn pairs</li>
          <li>${icon("lock")}We never ask for or store card details on this site</li>
        </ul>
      </aside>`;
    const mobileTotal = $("#checkout-mobile-total");
    if (mobileTotal) mobileTotal.innerHTML = `<span>${plural(t.count, "item", "items")} · View order summary</span><strong>${formatPrice(t.total)}</strong>`;
    updateCodAvailability(t);
  }

  function updateCodAvailability(t) {
    const cod = form.querySelector('input[value="cod"]');
    if (!cod) return;
    const card = cod.closest(".option-card");
    const desc = $(".option-card__desc", card);
    const tooHigh = t.subtotal + t.shipping > cfg.cod.maxOrder;
    cod.disabled = tooHigh || !cfg.cod.enabled;
    card.style.opacity = cod.disabled ? "0.5" : "";
    card.style.cursor = cod.disabled ? "not-allowed" : "";
    desc.textContent = tooHigh
      ? `Not available for orders above ${formatPrice(cfg.cod.maxOrder)}.`
      : `Pay in cash when your order arrives. A ${formatPrice(cfg.cod.fee)} handling fee applies.`;
    if (cod.disabled && cod.checked) cod.checked = false;
  }

  /* ---------- Validation extras ---------- */
  function validatePinState() {
    const pin = form.elements.pin;
    const st = stateSelect.value;
    if (!/^[1-9]\d{5}$/.test(pin.value.trim()) || !st) return true;
    const allowed = (STATES.find(([s]) => s === st) || [])[1] || "";
    if (allowed.includes(pin.value.trim()[0])) return true;
    setFieldState(pin, `This PIN code doesn't match ${st}. Please check the PIN code or state.`);
    return false;
  }

  function validatePayment() {
    const group = $("#payment-options");
    const err = $("#payment-error");
    const ok = Boolean(selectedPayment());
    group.classList.toggle("is-invalid", !ok);
    err.textContent = ok ? "" : "Please choose a payment method.";
    err.style.display = ok ? "none" : "flex";
    return ok;
  }

  /* ---------- Saved details (this device only, opt-in) ---------- */
  const SAVE_FIELDS = ["fullName", "email", "phone", "house", "street", "area", "landmark", "city", "state", "pin"];

  function loadDetails() {
    try {
      const saved = JSON.parse(localStorage.getItem(DETAILS_KEY) || "null");
      if (!saved) return;
      SAVE_FIELDS.forEach((k) => {
        if (saved[k] && form.elements[k]) form.elements[k].value = saved[k];
      });
      form.elements.saveDetails.checked = true;
    } catch {
      /* ignore corrupt data */
    }
  }

  function persistDetails() {
    try {
      if (form.elements.saveDetails.checked) {
        localStorage.setItem(DETAILS_KEY, JSON.stringify(Object.fromEntries(SAVE_FIELDS.map((k) => [k, form.elements[k].value.trim()]))));
      } else {
        localStorage.removeItem(DETAILS_KEY);
      }
    } catch {
      /* storage unavailable */
    }
  }

  /* ---------- Payment integration point ---------- */
  function loadRazorpaySdk() {
    if (typeof window.Razorpay === "function") return Promise.resolve(window.Razorpay);
    return new Promise((resolve, reject) => {
      const existing = document.querySelector('script[src*="checkout.razorpay.com/v1/checkout.js"]');
      if (existing) {
        existing.addEventListener("load", () => {
          if (typeof window.Razorpay === "function") resolve(window.Razorpay);
          else reject(new Error("Razorpay Checkout failed to initialise."));
        }, { once: true });
        existing.addEventListener("error", () => reject(new Error("Could not load Razorpay Checkout.")), { once: true });
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => {
        if (typeof window.Razorpay === "function") resolve(window.Razorpay);
        else reject(new Error("Razorpay Checkout failed to initialise."));
      };
      script.onerror = () => reject(new Error("Could not load Razorpay Checkout."));
      document.head.appendChild(script);
    });
  }

  async function postJson(url, payload) {
    let response;
    try {
      response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      throw new Error("Could not reach the payment server. Please check your connection and try again.");
    }
    const body = await response.json().catch(() => ({}));
    if (!response.ok || body.status === "error") {
      throw new Error(body?.error?.message || "The payment request could not be completed.");
    }
    return body;
  }

  function showPaidDialog(order, verification) {
    orderCompleted = true;
    Cart.clear();
    const a = order.address;
    const lines = order.items.map((i) => `• ${i.name} — ${i.color}, ${i.size} × ${i.qty} = ${formatPrice(i.price * i.qty)}`);
    const mailBody = [
      "Hello, my online payment has been completed for this order:",
      "",
      `Razorpay Order ID: ${verification.orderId}`,
      `Razorpay Payment ID: ${verification.paymentId}`,
      "",
      ...lines,
      "",
      `Total paid: ${formatPrice(order.totals.total)} (${PAYMENT_LABELS[order.payment]})`,
      "",
      `Name: ${order.contact.name}`,
      `Phone: ${order.contact.phone}`,
      `Deliver to: ${formatAddress({ ...a, line2: [a.line2, a.landmark && `Near ${a.landmark}`].filter(Boolean).join(", ") })}`,
    ].join("\n");
    const mailto = `mailto:${cfg.contact.email}?subject=${encodeURIComponent(`Paid order ${verification.orderId} — ${order.contact.name}`)}&body=${encodeURIComponent(mailBody)}`;

    $("#checkout-dialog-title").textContent = "Payment confirmed";
    $("#checkout-dialog-body").innerHTML = `
      <div class="notice notice--success" role="status">
        ${icon("check")}
        <div>
          <strong>Payment received — thank you for your order!</strong>
          <p>Your payment has been verified. Reference ID: <code>${escapeHtml(verification.paymentId)}</code></p>
        </div>
      </div>
      <div>
        <p class="eyebrow">Order summary</p>
        <dl class="summary__rows" style="margin-top:var(--s-3)">
          <div class="summary__row"><dt>Order ID</dt><dd><code>${escapeHtml(verification.orderId)}</code></dd></div>
          <div class="summary__row"><dt>Deliver to</dt><dd>${escapeHtml(order.contact.name)}<br><span class="muted" style="font-weight:500">${escapeHtml(formatAddress(a))}</span></dd></div>
          <div class="summary__row"><dt>Payment method</dt><dd>${PAYMENT_LABELS[order.payment]}</dd></div>
          <div class="summary__row"><dt>Items</dt><dd>${plural(order.totals.count, "item", "items")}</dd></div>
          <div class="summary__row summary__row--total"><dt>Amount paid</dt><dd>${formatPrice(order.totals.total)}</dd></div>
        </dl>
      </div>
      <p class="small muted">You can also send a copy of these order details to our support team if needed.</p>`;
    const mailBtn = $("#checkout-dialog-mail");
    mailBtn.textContent = "Send order copy via email";
    mailBtn.href = mailto;
    const closeBtn = $("[data-dialog-close]:not(.icon-btn)", dialog);
    if (closeBtn) closeBtn.textContent = "Continue shopping";
    dialog.showModal();
  }

  async function startPayment(order) {
    if (order.payment === "cod") {
      showResult(order);
      return;
    }
    if (cfg.payments.provider !== "razorpay" || !cfg.payments.apiBaseUrl) {
      throw new Error(`Payment provider "${cfg.payments.provider}" is not configured.`);
    }

    const baseUrl = cfg.payments.apiBaseUrl.replace(/\/+$/, "");
    const orderData = await postJson(`${baseUrl}/razorpay/store/order`, {
      items: order.items.map((i) => ({ id: i.id, color: i.color, size: i.size, qty: i.qty })),
      contact: order.contact,
      address: order.address,
      paymentMethod: order.payment,
    });

    const RazorpayCtor = await loadRazorpaySdk();

    await new Promise((resolve, reject) => {
      let settled = false;
      const rzp = new RazorpayCtor({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: cfg.name,
        description: `${cfg.name} Footwear Order`,
        order_id: orderData.orderId,
        prefill: orderData.prefill || {
          name: order.contact.name,
          email: order.contact.email,
          contact: order.contact.phone.replace(/\s+/g, ""),
        },
        notes: { source: "fy_store" },
        theme: { color: "#111111" },
        handler: async (response) => {
          if (settled) return;
          settled = true;
          try {
            const verification = await postJson(`${baseUrl}/razorpay/store/verify`, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            showPaidDialog(order, verification);
            resolve();
          } catch (err) {
            reject(err);
          }
        },
        modal: {
          ondismiss: () => {
            if (settled) return;
            settled = true;
            reject(new Error("Payment checkout was closed before completion. Your bag is still saved."));
          },
        },
      });

      rzp.on("payment.failed", (resp) => {
        if (settled) return;
        settled = true;
        reject(new Error(resp?.error?.description || "Payment failed. Please try again or choose another method."));
      });

      rzp.open();
    });
  }

  /* ---------- Submit ---------- */
  function buildOrder() {
    const f = form.elements;
    const t = Cart.totals(selectedPayment());
    return {
      contact: { name: f.fullName.value.trim(), email: f.email.value.trim(), phone: `+91 ${normalisePhone(f.phone.value)}` },
      address: {
        line1: f.house.value.trim(),
        line2: [f.street.value.trim(), f.area.value.trim()].filter(Boolean).join(", "),
        landmark: f.landmark.value.trim(),
        city: f.city.value.trim(),
        state: f.state.value,
        pin: f.pin.value.trim(),
        country: "India",
      },
      payment: selectedPayment(),
      items: Cart.items().map((l) => ({ id: l.id, name: `${l.product.brand} ${l.product.name}`, color: l.color, size: `UK ${l.size}`, qty: l.qty, price: l.unitPrice })),
      totals: t,
    };
  }

  function showResult(order) {
    const a = order.address;
    const lines = order.items.map((i) => `• ${i.name} — ${i.color}, ${i.size} × ${i.qty} = ${formatPrice(i.price * i.qty)}`);
    const mailBody = [
      "Hello, I'd like to place this order:",
      "",
      ...lines,
      "",
      `Total: ${formatPrice(order.totals.total)} (${PAYMENT_LABELS[order.payment]})`,
      "",
      `Name: ${order.contact.name}`,
      `Phone: ${order.contact.phone}`,
      `Deliver to: ${formatAddress({ ...a, line2: [a.line2, a.landmark && `Near ${a.landmark}`].filter(Boolean).join(", ") })}`,
    ].join("\n");
    const mailto = `mailto:${cfg.contact.email}?subject=${encodeURIComponent(`Order request — ${order.contact.name}`)}&body=${encodeURIComponent(mailBody)}`;

    const isCod = cfg.payments.enabled && order.payment === "cod";
    const noticeTitle = isCod
      ? "Cash on Delivery — confirm your order by email."
      : "Online checkout isn't live yet — no order has been placed.";
    const noticeBody = isCod
      ? "COD orders are confirmed directly by our team after checking availability at your PIN code. Your bag is saved on this device."
      : "Payments aren't connected on this site, so you have not been charged and nothing has been reserved. Your bag is saved on this device.";

    $("#checkout-dialog-title").textContent = isCod ? "Confirm COD order" : "Order review";
    $("#checkout-dialog-body").innerHTML = `
      <div class="notice notice--info" role="status">
        ${icon("info")}
        <div>
          <strong>${noticeTitle}</strong>
          <p>${noticeBody}</p>
        </div>
      </div>
      <div>
        <p class="eyebrow">Your details look good</p>
        <dl class="summary__rows" style="margin-top:var(--s-3)">
          <div class="summary__row"><dt>Deliver to</dt><dd>${escapeHtml(order.contact.name)}<br><span class="muted" style="font-weight:500">${escapeHtml(formatAddress(a))}</span></dd></div>
          <div class="summary__row"><dt>Payment method</dt><dd>${PAYMENT_LABELS[order.payment]}</dd></div>
          <div class="summary__row"><dt>Items</dt><dd>${plural(order.totals.count, "item", "items")}</dd></div>
          <div class="summary__row summary__row--total"><dt>Order total</dt><dd>${formatPrice(order.totals.total)}</dd></div>
        </dl>
      </div>
      <p class="small muted">Want this order? Email it to us and our team will reply with availability and payment options — the order details are filled in for you.</p>`;
    const mailBtn = $("#checkout-dialog-mail");
    mailBtn.textContent = "Email this order to us";
    mailBtn.href = mailto;
    const closeBtn = $("[data-dialog-close]:not(.icon-btn)", dialog);
    if (closeBtn) closeBtn.textContent = "Back to checkout";
    dialog.showModal();
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const errorBox = $("#checkout-errors");
    errorBox.hidden = true;

    const fieldsOk = validateForm(form);
    const pinOk = validatePinState();
    const payOk = validatePayment();
    if (!fieldsOk || !pinOk || !payOk) {
      const count = $$(".field.is-invalid", form).length + (payOk ? 0 : 1);
      SC.showFormNotice(errorBox, { type: "error", title: `Please fix ${plural(count, "field", "fields")} to continue.`, body: "Fields that need attention are highlighted below." });
      if (fieldsOk && !pinOk) form.elements.pin.focus();
      else if (fieldsOk && pinOk && !payOk) $('input[name="payment"]:not(:disabled)', form).focus();
      return;
    }

    persistDetails();
    const order = buildOrder();
    const btn = $("#place-order");

    if (cfg.payments.enabled) {
      btn.classList.add("is-loading");
      try {
        await startPayment(order);
      } catch (err) {
        SC.showFormNotice(errorBox, { type: "error", title: "Payment couldn't be started.", body: escapeHtml(err.message) });
      } finally {
        btn.classList.remove("is-loading");
      }
      return;
    }
    showResult(order);
  });

  /* ---------- Events ---------- */
  attachLiveValidation(form);
  form.elements.pin.addEventListener("blur", () => {
    if (validateField(form.elements.pin)) validatePinState();
  });
  stateSelect.addEventListener("change", () => {
    if (form.elements.pin.value) {
      if (validateField(form.elements.pin)) validatePinState();
    }
    renderSummary();
  });
  form.elements.pin.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "").slice(0, 6);
  });
  form.elements.phone.addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/[^\d\s+-]/g, "");
  });
  $("#payment-options").addEventListener("change", () => {
    validatePayment();
    renderSummary();
  });
  $$("[data-dialog-close]", dialog).forEach((b) => b.addEventListener("click", () => {
    dialog.close();
    if (orderCompleted) location.href = "shop.html";
  }));
  dialog.addEventListener("close", () => {
    if (orderCompleted) location.href = "shop.html";
  });
  document.addEventListener("cart:change", () => {
    if (!Cart.count() && !orderCompleted) location.reload();
    else if (!orderCompleted) renderSummary();
  });

  loadDetails();
  renderSummary();
})();
