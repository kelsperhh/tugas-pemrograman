/* ==========================================================================
   DailyEase — Manual Checkout Flow (Mode Demo — Bukan Pembayaran Sungguhan)
   ========================================================================== */

(function () {
  'use strict';

  const { SAAS_PLANS, formatRupiah, getPlanPrice } = window.DailyEasePlans;

  const state = {
    step: 1,
    planId: 'mahasiswa',
    billing: 'bulanan',
    orderId: 'DE-DEMO-' + String(Math.floor(100000 + Math.random() * 900000)),
    paymentMethod: 'Transfer Bank [REKENING]',
    buyer: {
      name: '',
      email: '',
      whatsapp: ''
    },
    proofFileName: '',
    proofNote: ''
  };

  function showStep(stepNum) {
    state.step = stepNum;
    [1, 2, 3, 4].forEach((n) => {
      const section = document.getElementById(`step${n}`);
      const pill = document.getElementById(`pill-step-${n}`);
      if (section) section.classList.toggle('hidden', n !== stepNum);
      if (pill) {
        pill.classList.remove('active', 'done');
        if (n < stepNum) pill.classList.add('done');
        if (n === stepNum) pill.classList.add('active');
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateSummary() {
    const plan = SAAS_PLANS[state.planId] || SAAS_PLANS.mahasiswa;
    const price = getPlanPrice(state.planId, state.billing);
    const formattedPrice = formatRupiah(price);

    document.getElementById('summaryPlanName').textContent = plan.name;
    document.getElementById('summaryBilling').textContent =
      state.billing === 'tahunan' ? 'Tahunan (Hemat 20%)' : 'Bulanan';
    document.getElementById('summaryPrice').textContent = formattedPrice;

    const featuresEl = document.getElementById('summaryFeatures');
    featuresEl.innerHTML = plan.features
      .map((f) => `<li>${escapeHtml(f)}</li>`)
      .join('');

    const bankAmt = document.getElementById('bankAmountDisplay');
    const qrisAmt = document.getElementById('qrisAmountDisplay');
    if (bankAmt) bankAmt.textContent = formattedPrice;
    if (qrisAmt) qrisAmt.textContent = formattedPrice;

    updateWhatsappLink();
  }

  function updateWhatsappLink() {
    const waBtn = document.getElementById('waConfirmBtn');
    if (!waBtn) return;
    const plan = SAAS_PLANS[state.planId] || SAAS_PLANS.mahasiswa;
    const price = formatRupiah(getPlanPrice(state.planId, state.billing));
    const text = [
      `Halo Tim DailyEase, saya ingin konfirmasi pembayaran (Mode Demo):`,
      `- ID Pesanan: ${state.orderId}`,
      `- Nama: ${state.buyer.name || '-'}`,
      `- Email: ${state.buyer.email || '-'}`,
      `- Paket: ${plan.name} (${state.billing})`,
      `- Nominal: ${price}`,
      `- Metode: ${state.paymentMethod}`,
      `- Catatan: ${state.proofNote || '-'}`
    ].join('\n');

    waBtn.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  function setError(id, msg) {
    const el = document.getElementById(id);
    if (!el) return;
    if (msg) {
      el.textContent = msg;
      el.classList.remove('hidden');
    } else {
      el.textContent = '';
      el.classList.add('hidden');
    }
  }

  function initFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get('plan');
    const billingParam = params.get('billing');

    if (planParam && SAAS_PLANS[planParam]) {
      state.planId = planParam;
    }
    if (billingParam === 'bulanan' || billingParam === 'tahunan') {
      state.billing = billingParam;
    }

    const planSelect = document.getElementById('planSelect');
    const billingSelect = document.getElementById('billingSelect');
    if (planSelect) planSelect.value = state.planId;
    if (billingSelect) billingSelect.value = state.billing;
  }

  function init() {
    initFromQuery();
    updateSummary();

    document.addEventListener('input', (e) => {
      const rule = e.target && e.target.dataset && e.target.dataset.inputType;
      if (rule === 'letters') {
        const cleaned = e.target.value.replace(/[^a-zA-Z\s]/g, '');
        if (cleaned !== e.target.value) e.target.value = cleaned;
      } else if (rule === 'numbers') {
        const cleaned = e.target.value.replace(/\D/g, '');
        if (cleaned !== e.target.value) e.target.value = cleaned;
      }
    });

    document.getElementById('orderIdDisplay').textContent = state.orderId;

    document.getElementById('planSelect').addEventListener('change', (e) => {
      state.planId = e.target.value;
      updateSummary();
    });

    document.getElementById('billingSelect').addEventListener('change', (e) => {
      state.billing = e.target.value;
      updateSummary();
    });

    document.getElementById('buyerForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('buyerName').value.trim();
      const email = document.getElementById('buyerEmail').value.trim();
      const whatsapp = document.getElementById('buyerWhatsapp').value.trim();

      let valid = true;
      if (name.length < 2) {
        setError('errName', 'Masukkan nama lengkap minimal 2 karakter.');
        valid = false;
      } else {
        setError('errName', '');
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError('errEmail', 'Masukkan alamat email yang valid.');
        valid = false;
      } else {
        setError('errEmail', '');
      }

      const digits = whatsapp.replace(/\D/g, '');
      if (digits.length < 9) {
        setError('errWhatsapp', 'Masukkan nomor WhatsApp yang valid (minimal 9 digit).');
        valid = false;
      } else {
        setError('errWhatsapp', '');
      }

      if (!valid) return;

      state.buyer = { name, email, whatsapp };
      updateWhatsappLink();
      showStep(2);
    });

    const tabBank = document.getElementById('tabBank');
    const tabQris = document.getElementById('tabQris');
    const panelBank = document.getElementById('panelBank');
    const panelQris = document.getElementById('panelQris');

    tabBank.addEventListener('click', () => {
      state.paymentMethod = 'Transfer Bank [REKENING]';
      tabBank.classList.add('active');
      tabQris.classList.remove('active');
      tabBank.setAttribute('aria-selected', 'true');
      tabQris.setAttribute('aria-selected', 'false');
      panelBank.classList.remove('hidden');
      panelQris.classList.add('hidden');
      updateWhatsappLink();
    });

    tabQris.addEventListener('click', () => {
      state.paymentMethod = 'QRIS [QRIS]';
      tabQris.classList.add('active');
      tabBank.classList.remove('active');
      tabQris.setAttribute('aria-selected', 'true');
      tabBank.setAttribute('aria-selected', 'false');
      panelQris.classList.remove('hidden');
      panelBank.classList.add('hidden');
      updateWhatsappLink();
    });

    document.getElementById('backToStep1').addEventListener('click', () => showStep(1));
    document.getElementById('toStep3').addEventListener('click', () => showStep(3));

    document.getElementById('proofFile').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      const preview = document.getElementById('proofFilePreview');
      if (file) {
        state.proofFileName = file.name;
        preview.textContent = `File dipilih: ${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`;
      } else {
        state.proofFileName = '';
        preview.textContent = '';
      }
    });

    document.getElementById('proofNote').addEventListener('input', (e) => {
      state.proofNote = e.target.value.trim();
      updateWhatsappLink();
    });

    document.getElementById('backToStep2').addEventListener('click', () => showStep(2));

    document.getElementById('proofForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const note = document.getElementById('proofNote').value.trim();
      state.proofNote = note;
      const price = getPlanPrice(state.planId, state.billing);

      if (price > 0 && !state.proofFileName && !note) {
        setError(
          'errProof',
          'Silakan unggah bukti transfer atau tulis catatan referensi pembayaran terlebih dahulu.'
        );
        return;
      }
      setError('errProof', '');

      const plan = SAAS_PLANS[state.planId] || SAAS_PLANS.mahasiswa;
      document.getElementById('finalOrderId').textContent = state.orderId;
      document.getElementById('finalName').textContent = state.buyer.name;
      document.getElementById('finalContact').textContent =
        `${state.buyer.email} / ${state.buyer.whatsapp}`;
      document.getElementById('finalPlan').textContent =
        `${plan.name} (${state.billing === 'tahunan' ? 'Tahunan' : 'Bulanan'})`;
      document.getElementById('finalTotal').textContent = formatRupiah(price);

      const proofParts = [state.paymentMethod];
      if (state.proofFileName) proofParts.push(`File: ${state.proofFileName}`);
      if (state.proofNote) proofParts.push(`Catatan: ${state.proofNote}`);
      document.getElementById('finalProof').textContent = proofParts.join(' • ');

      showStep(4);
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
