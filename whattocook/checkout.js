// Track checkout page visit
trackVisit("checkout");

const urlParams = new URLSearchParams(window.location.search);
const initialPlanId = urlParams.get("plan") || SAAS_PLANS[0].id;
const initialUtm = urlParams.get("utm_source");

// DOM Elements
const planSelect = document.getElementById("plan-select");
const qtyInput = document.getElementById("qty-input");
const qtyHint = document.getElementById("qty-hint");
const methodSelect = document.getElementById("payment-method-select");
const buyerNameInput = document.getElementById("buyer-name");
const nameHint = document.getElementById("name-hint");
const buyerWaInput = document.getElementById("buyer-wa");
const waHint = document.getElementById("wa-hint");
const buyerEmailInput = document.getElementById("buyer-email");
const channelSelect = document.getElementById("channel-select");
const step1Error = document.getElementById("step1-error");

const senderNameInput = document.getElementById("sender-name");
const senderHint = document.getElementById("sender-hint");
const paidAmountInput = document.getElementById("paid-amount");
const amountHint = document.getElementById("amount-hint");
const proofFileInput = document.getElementById("proof-file");
const step3Error = document.getElementById("step3-error");

const summaryPlanName = document.getElementById("summary-plan-name");
const summaryPlanDesc = document.getElementById("summary-plan-desc");
const summaryFeatures = document.getElementById("summary-features");
const summaryUnitPrice = document.getElementById("summary-unit-price");
const summaryQty = document.getElementById("summary-qty");
const summaryTotal = document.getElementById("summary-total");

const instructionBox = document.getElementById("payment-instruction-box");
const finalReceiptBox = document.getElementById("final-receipt-box");
const waConfirmLink = document.getElementById("wa-confirm-link");

const openInsightBtn = document.getElementById("open-insight-btn");
const insightModal = document.getElementById("insight-modal");
const insightContent = document.getElementById("insight-content");
const closeInsightBtn = document.getElementById("close-insight-btn");
const viewInsightAfterOrderBtn = document.getElementById("view-insight-after-order-btn");

const checkoutState = {
  step: 1,
  orderCode: generateOrderCode(),
  planId: initialPlanId,
  qty: 1,
  methodId: PAYMENT_METHODS[0].id,
  buyerName: "",
  buyerWa: "",
  buyerEmail: "",
  channel: initialUtm || "instagram",
  senderName: "",
  paidAmount: 0,
  proofFileName: "",
  recorded: false
};

function generateOrderCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `WTC-DEMO-${num}`;
}

function getSelectedPlan() {
  return SAAS_PLANS.find((p) => p.id === checkoutState.planId) || SAAS_PLANS[0];
}

function getSelectedMethod() {
  return PAYMENT_METHODS.find((m) => m.id === checkoutState.methodId) || PAYMENT_METHODS[0];
}

/**
 * Strict character filter: letters & spaces only, or digits only.
 * Shows immediate inline feedback if disallowed characters were typed/pasted.
 */
function bindStrictInput(inputEl, hintEl, mode, defaultHint) {
  inputEl.addEventListener("input", () => {
    const raw = inputEl.value;
    let filtered = raw;
    let warnText = "";

    if (mode === "letters") {
      filtered = raw.replace(/[^a-zA-Z\s]/g, "");
      if (filtered !== raw) {
        warnText = "Ditolak: kolom ini hanya menerima huruf (tanpa angka/simbol).";
      }
    } else if (mode === "numbers") {
      filtered = raw.replace(/\D/g, "");
      if (filtered !== raw) {
        warnText = "Ditolak: kolom ini hanya menerima angka.";
      }
    }

    if (filtered !== raw) {
      inputEl.value = filtered;
      hintEl.textContent = warnText;
      hintEl.classList.add("hint-error");
    } else {
      hintEl.textContent = defaultHint;
      hintEl.classList.remove("hint-error");
    }
  });
}

function populateDropdowns() {
  planSelect.innerHTML = SAAS_PLANS.map(
    (plan) =>
      `<option value="${plan.id}">${plan.name} — ${formatRupiah(plan.price)} (${plan.period})</option>`
  ).join("");

  if (SAAS_PLANS.some((p) => p.id === checkoutState.planId)) {
    planSelect.value = checkoutState.planId;
  } else {
    checkoutState.planId = SAAS_PLANS[0].id;
    planSelect.value = checkoutState.planId;
  }

  methodSelect.innerHTML = PAYMENT_METHODS.map(
    (m) => `<option value="${m.id}">${m.label}</option>`
  ).join("");
  methodSelect.value = checkoutState.methodId;

  if (
    initialUtm &&
    Array.from(channelSelect.options).some((opt) => opt.value === initialUtm.toLowerCase())
  ) {
    channelSelect.value = initialUtm.toLowerCase();
    checkoutState.channel = initialUtm.toLowerCase();
  }
}

function updateSummary() {
  const plan = getSelectedPlan();
  const total = plan.price * checkoutState.qty;

  summaryPlanName.textContent = plan.name;
  summaryPlanDesc.textContent = plan.description;
  summaryFeatures.innerHTML = plan.features.map((f) => `<li>✓ ${f}</li>`).join("");
  summaryUnitPrice.textContent = formatRupiah(plan.price);
  summaryQty.textContent = `${checkoutState.qty} (${plan.period})`;
  summaryTotal.textContent = formatRupiah(total);
}

function goToStep(stepNumber) {
  checkoutState.step = stepNumber;

  for (let i = 1; i <= 4; i++) {
    const section = document.getElementById(`step-${i}`);
    if (section) section.hidden = i !== stepNumber;
  }

  document.querySelectorAll("[data-step-indicator]").forEach((el) => {
    const n = Number(el.dataset.stepIndicator);
    el.classList.toggle("active", n === stepNumber);
    el.classList.toggle("completed", n < stepNumber);
  });

  if (stepNumber === 2) renderInstructions();
  if (stepNumber === 3) prepareStep3();
  if (stepNumber === 4) renderReceipt();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function buildDemoQrisSvg() {
  // Deterministic 15x15 visual QR-style matrix (strictly decorative Mode Demo placeholder)
  const size = 15;
  const cells = [
    "111110101011111",
    "100010010010001",
    "101010111010101",
    "100010100010001",
    "111110101011111",
    "000000110100000",
    "101101101011011",
    "010100000001010",
    "110110101110101",
    "000000011001010",
    "111110100110111",
    "100010111010001",
    "101010010111010",
    "100010101000101",
    "111110110110111"
  ];

  const rects = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (cells[r][c] === "1") {
        rects.push(`<rect x="${c * 10 + 10}" y="${r * 10 + 10}" width="10" height="10" rx="1.5" fill="#1f1a17" />`);
      }
    }
  }

  return `
    <svg viewBox="0 0 170 170" width="190" height="190" role="img" aria-label="Ilustrasi QRIS Mode Demo Placeholder">
      <rect width="170" height="170" rx="12" fill="#ffffff" />
      ${rects.join("")}
      <rect x="52" y="70" width="66" height="30" rx="6" fill="#fff3cd" stroke="#b86e00" stroke-width="1.5" />
      <text x="85" y="89" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#664d03">QRIS DEMO</text>
    </svg>
  `;
}

function renderInstructions() {
  const plan = getSelectedPlan();
  const method = getSelectedMethod();
  const total = plan.price * checkoutState.qty;

  const qrisVisualHtml =
    method.id === "qris-tim"
      ? `
        <div class="qris-demo-card">
          <div class="qris-demo-header">
            <span class="qris-logo-text">QRIS</span>
            <span class="demo-pill-inline">MODE DEMO • PLACEHOLDER</span>
          </div>
          <p class="qris-merchant"><strong>[MERCHANT TIM WHATTOCOOK]</strong></p>
          <p class="qris-nmid">NMID: [PLACEHOLDER-DEMO-0000]</p>
          <div class="qris-svg-frame">
            ${buildDemoQrisSvg()}
          </div>
          <p class="qris-caption">
            ⚠️ Ilustrasi QRIS placeholder untuk simulasi demo (bukan QRIS pembayaran sungguhan).
          </p>
        </div>
      `
      : "";

  instructionBox.innerHTML = `
    <div class="instruction-header">
      <div>
        <span class="card-category">Kode Pesanan</span>
        <div class="order-code-text">${checkoutState.orderCode}</div>
      </div>
      <div style="text-align:right;">
        <span class="card-category">Total Transfer</span>
        <div class="order-code-text" style="color:var(--primary);">${formatRupiah(total)}</div>
      </div>
    </div>

    ${qrisVisualHtml}

    <div class="placeholder-card">
      <div class="placeholder-badge">PLACEHOLDER PEMBAYARAN RESMI TIM (MODE DEMO)</div>
      <p><strong>Metode:</strong> ${method.label}</p>
      <p><strong>Tujuan:</strong> ${method.accountTitle}</p>
      <p><strong>Nomor / Kode:</strong> <code>${method.accountNumber}</code></p>
      <p><strong>Penerima:</strong> ${method.accountOwner}</p>
      <p><strong>Paket:</strong> ${plan.name} (&times;${checkoutState.qty})</p>
    </div>

    <ol class="steps-list" style="margin-top:1rem;">
      ${method.instructions.map((step) => `<li>${step}</li>`).join("")}
    </ol>
  `;
}

function prepareStep3() {
  const plan = getSelectedPlan();
  const total = plan.price * checkoutState.qty;

  if (!senderNameInput.value) {
    senderNameInput.value = checkoutState.buyerName;
  }
  if (!paidAmountInput.value) {
    paidAmountInput.value = String(total);
  }

  const waMessage = `Halo tim WhatToCook, saya ingin konfirmasi pesanan paket ${plan.name} seharga ${formatRupiah(total)} (Kode: ${checkoutState.orderCode}, Mode Demo).`;
  waConfirmLink.href = `https://wa.me/?text=${encodeURIComponent(waMessage)}`;
}

function renderReceipt() {
  const plan = getSelectedPlan();
  const method = getSelectedMethod();
  const total = plan.price * checkoutState.qty;

  if (!checkoutState.recorded) {
    trackPurchase({
      orderCode: checkoutState.orderCode,
      planName: plan.name,
      total,
      channel: checkoutState.channel,
      methodLabel: method.label
    });
    checkoutState.recorded = true;
  }

  finalReceiptBox.innerHTML = `
    <div class="receipt-row"><span>Kode Pesanan</span><strong>${checkoutState.orderCode}</strong></div>
    <div class="receipt-row"><span>Status</span><strong style="color:var(--amber);">Menunggu Konfirmasi Pembayaran</strong></div>
    <div class="receipt-row"><span>Paket SaaS</span><strong>${plan.name} (&times;${checkoutState.qty})</strong></div>
    <div class="receipt-row"><span>Nama Pembeli</span><strong>${escapeInsightHtml(checkoutState.buyerName)}</strong></div>
    <div class="receipt-row"><span>WhatsApp</span><strong>${escapeInsightHtml(checkoutState.buyerWa)}</strong></div>
    <div class="receipt-row"><span>Metode</span><strong>${method.label}</strong></div>
    <div class="receipt-row"><span>Pengirim &amp; Nominal</span><strong>${escapeInsightHtml(checkoutState.senderName)} • ${formatRupiah(checkoutState.paidAmount)}</strong></div>
    <div class="receipt-row"><span>Bukti Bayar</span><strong>${escapeInsightHtml(checkoutState.proofFileName || "Konfirmasi Form Demo")}</strong></div>
    <div class="receipt-row"><span>Total Tagihan</span><strong style="color:var(--primary);">${formatRupiah(total)}</strong></div>
  `;
}

// Bind strict validation rules
bindStrictInput(buyerNameInput, nameHint, "letters", "Hanya huruf dan spasi yang diperbolehkan.");
bindStrictInput(buyerWaInput, waHint, "numbers", "Hanya angka (10–14 digit).");
bindStrictInput(qtyInput, qtyHint, "numbers", "Hanya angka (1–12).");
bindStrictInput(senderNameInput, senderHint, "letters", "Hanya huruf dan spasi.");
bindStrictInput(paidAmountInput, amountHint, "numbers", "Hanya angka (tanpa titik/koma).");

// Dropdown listeners
planSelect.addEventListener("change", () => {
  checkoutState.planId = planSelect.value;
  updateSummary();
});

methodSelect.addEventListener("change", () => {
  checkoutState.methodId = methodSelect.value;
});

channelSelect.addEventListener("change", () => {
  checkoutState.channel = channelSelect.value;
});

qtyInput.addEventListener("input", () => {
  const num = Number(qtyInput.value);
  checkoutState.qty = num >= 1 && num <= 12 ? num : 1;
  updateSummary();
});

// Step 1 Submit
document.getElementById("buyer-form").addEventListener("submit", (event) => {
  event.preventDefault();
  step1Error.hidden = true;

  const name = buyerNameInput.value.trim();
  const wa = buyerWaInput.value.trim();
  const email = buyerEmailInput.value.trim();
  const qty = Number(qtyInput.value);

  if (qty < 1 || qty > 12 || Number.isNaN(qty)) {
    step1Error.textContent = "Jumlah paket harus berupa angka antara 1 sampai 12.";
    step1Error.hidden = false;
    qtyInput.focus();
    return;
  }

  if (name.length < 3 || /[^a-zA-Z\s]/.test(name)) {
    step1Error.textContent = "Nama lengkap wajib diisi minimal 3 huruf dan hanya boleh berisi huruf.";
    step1Error.hidden = false;
    buyerNameInput.focus();
    return;
  }

  if (wa.length < 10 || wa.length > 14 || /\D/.test(wa)) {
    step1Error.textContent = "Nomor WhatsApp harus berupa angka 10–14 digit.";
    step1Error.hidden = false;
    buyerWaInput.focus();
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    step1Error.textContent = "Masukkan alamat email yang valid.";
    step1Error.hidden = false;
    buyerEmailInput.focus();
    return;
  }

  checkoutState.qty = qty;
  checkoutState.buyerName = name;
  checkoutState.buyerWa = wa;
  checkoutState.buyerEmail = email;
  checkoutState.channel = channelSelect.value;
  checkoutState.methodId = methodSelect.value;

  goToStep(2);
});

document.getElementById("back-to-step1-btn").addEventListener("click", () => goToStep(1));
document.getElementById("go-to-step3-btn").addEventListener("click", () => goToStep(3));
document.getElementById("back-to-step2-btn").addEventListener("click", () => goToStep(2));

// Step 3 Submit
document.getElementById("confirm-form").addEventListener("submit", (event) => {
  event.preventDefault();
  step3Error.hidden = true;

  const sender = senderNameInput.value.trim();
  const amount = Number(paidAmountInput.value.trim());

  if (sender.length < 3 || /[^a-zA-Z\s]/.test(sender)) {
    step3Error.textContent = "Nama pengirim wajib diisi dan hanya boleh berupa huruf.";
    step3Error.hidden = false;
    senderNameInput.focus();
    return;
  }

  if (!amount || amount <= 0 || /\D/.test(paidAmountInput.value.trim())) {
    step3Error.textContent = "Nominal transfer wajib diisi dengan angka yang valid.";
    step3Error.hidden = false;
    paidAmountInput.focus();
    return;
  }

  checkoutState.senderName = sender;
  checkoutState.paidAmount = amount;
  checkoutState.proofFileName = proofFileInput.files?.[0]?.name || "";

  goToStep(4);
});

// Insight modal
function openInsight() {
  renderInsightModal(insightContent);
  insightModal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeInsight() {
  insightModal.hidden = true;
  document.body.style.overflow = "";
}

openInsightBtn.addEventListener("click", openInsight);
viewInsightAfterOrderBtn.addEventListener("click", openInsight);
closeInsightBtn.addEventListener("click", closeInsight);
insightModal.addEventListener("click", (e) => {
  if (e.target === insightModal) closeInsight();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeInsight();
});

// Init
populateDropdowns();
updateSummary();
