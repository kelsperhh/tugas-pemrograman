/* ==========================================================================
   ReceiptBox — Manual Checkout Flow Controller (Mode Demo)
   ========================================================================== */

(function () {
  'use strict';

  const { SAAS_PLANS, formatRupiah, getPlanPrice } = window.ReceiptBoxPlans;
  const Analytics = window.ReceiptBoxAnalytics;
  const MAX_PROOF_SIZE = 2 * 1024 * 1024;

  const state = {
    step: 1,
    planId: 'pro',
    billing: 'bulanan',
    orderId: 'RB-DEMO-' + String(Math.floor(100000 + Math.random() * 900000)),
    paymentMethod: 'Transfer Bank [REKENING]',
    buyer: {
      name: '',
      email: '',
      whatsapp: ''
    },
    proofFileName: '',
    proofNote: ''
  };

  const dom = {
    planSelect: document.getElementById('planSelect'),
    billingSelect: document.getElementById('billingSelect'),
    buyerForm: document.getElementById('buyerForm'),
    buyerName: document.getElementById('buyerName'),
    buyerEmail: document.getElementById('buyerEmail'),
    buyerWhatsapp: document.getElementById('buyerWhatsapp'),
    errBuyerName: document.getElementById('errBuyerName'),
    errBuyerEmail: document.getElementById('errBuyerEmail'),
    errBuyerWhatsapp: document.getElementById('errBuyerWhatsapp'),

    orderIdDisplay: document.getElementById('orderIdDisplay'),
    tabBank: document.getElementById('tabBank'),
    tabQris: document.getElementById('tabQris'),
    panelBank: document.getElementById('panelBank'),
    panelQris: document.getElementById('panelQris'),
    bankAmountDisplay: document.getElementById('bankAmountDisplay'),
    qrisOrderIdDisplay: document.getElementById('qrisOrderIdDisplay'),
    qrisAmountDisplay: document.getElementById('qrisAmountDisplay'),
    backToStep1Btn: document.getElementById('backToStep1Btn'),
    toStep3Btn: document.getElementById('toStep3Btn'),

    proofForm: document.getElementById('proofForm'),
    proofFile: document.getElementById('proofFile'),
    proofFileInfo: document.getElementById('proofFileInfo'),
    errProofFile: document.getElementById('errProofFile'),
    proofNote: document.getElementById('proofNote'),
    waConfirmBtn: document.getElementById('waConfirmBtn'),
    backToStep2Btn: document.getElementById('backToStep2Btn'),

    doneOrderId: document.getElementById('doneOrderId'),
    doneBuyerName: document.getElementById('doneBuyerName'),
    donePlan: document.getElementById('donePlan'),
    doneAmount: document.getElementById('doneAmount'),
    doneMethod: document.getElementById('doneMethod'),
    doneProof: document.getElementById('doneProof'),

    summaryPlanName: document.getElementById('summaryPlanName'),
    summaryBilling: document.getElementById('summaryBilling'),
    summaryPrice: document.getElementById('summaryPrice'),
    summaryFeatures: document.getElementById('summaryFeatures')
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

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

  function setError(el, msg) {
    if (!el) return;
    if (msg) {
      el.textContent = msg;
      el.classList.remove('hidden');
    } else {
      el.textContent = '';
      el.classList.add('hidden');
    }
  }

  function updateSummary() {
    const plan = SAAS_PLANS[state.planId] || SAAS_PLANS.pro;
    const price = getPlanPrice(state.planId, state.billing);
    const formatted = formatRupiah(price);

    dom.summaryPlanName.textContent = plan.name;
    dom.summaryBilling.textContent =
      state.billing === 'tahunan' ? 'Tahunan (Hemat 20%)' : 'Bulanan';
    dom.summaryPrice.textContent = formatted;
    dom.summaryFeatures.innerHTML = plan.features
      .map((f) => `<li>${escapeHtml(f)}</li>`)
      .join('');

    dom.bankAmountDisplay.textContent = formatted;
    dom.qrisAmountDisplay.textContent = formatted;
    updateWhatsappLink();
  }

  function updateWhatsappLink() {
    const plan = SAAS_PLANS[state.planId] || SAAS_PLANS.pro;
    const price = formatRupiah(getPlanPrice(state.planId, state.billing));
    const text = [
      'Halo Tim ReceiptBox, saya ingin konfirmasi pembayaran (Mode Demo):',
      `- ID Pesanan: ${state.orderId}`,
      `- Nama: ${state.buyer.name || '-'}`,
      `- Email: ${state.buyer.email || '-'}`,
      `- Paket: ${plan.name} (${state.billing})`,
      `- Nominal: ${price}`,
      `- Metode: ${state.paymentMethod}`,
      `- Catatan: ${state.proofNote || '-'}`
    ].join('\n');

    dom.waConfirmBtn.href = `https://wa.me/?text=${encodeURIComponent(text)}`;
  }

  function initFromQuery() {
    const params = new URLSearchParams(window.location.search || '');
    const planParam = params.get('plan');
    const billingParam = params.get('billing');

    if (planParam && SAAS_PLANS[planParam]) {
      state.planId = planParam;
    }
    if (billingParam === 'bulanan' || billingParam === 'tahunan') {
      state.billing = billingParam;
    }

    dom.planSelect.value = state.planId;
    dom.billingSelect.value = state.billing;
    dom.orderIdDisplay.textContent = state.orderId;
    if (dom.qrisOrderIdDisplay) {
      dom.qrisOrderIdDisplay.textContent = state.orderId;
    }
  }

  function bindEvents() {
    // Strict letter-only input for buyerName
    dom.buyerName.addEventListener('input', () => {
      const cleaned = dom.buyerName.value.replace(/[^a-zA-Z\u00C0-\u024F\s]/g, '');
      if (cleaned !== dom.buyerName.value) {
        dom.buyerName.value = cleaned;
      }
    });

    // Strict digit-only input for buyerWhatsapp
    dom.buyerWhatsapp.addEventListener('input', () => {
      const cleaned = dom.buyerWhatsapp.value.replace(/[^0-9]/g, '');
      if (cleaned !== dom.buyerWhatsapp.value) {
        dom.buyerWhatsapp.value = cleaned;
      }
    });

    dom.planSelect.addEventListener('change', (e) => {
      state.planId = e.target.value;
      updateSummary();
    });

    dom.billingSelect.addEventListener('change', (e) => {
      state.billing = e.target.value;
      updateSummary();
    });

    dom.buyerForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;

      const name = dom.buyerName.value.trim();
      const email = dom.buyerEmail.value.trim();
      const wa = dom.buyerWhatsapp.value.trim();

      if (!name || !/^[a-zA-Z\u00C0-\u024F\s]{2,}$/.test(name)) {
        setError(dom.errBuyerName, 'Nama lengkap wajib diisi dan hanya boleh berisi huruf dan spasi.');
        valid = false;
      } else {
        setError(dom.errBuyerName, '');
      }

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setError(dom.errBuyerEmail, 'Masukkan alamat email yang valid.');
        valid = false;
      } else {
        setError(dom.errBuyerEmail, '');
      }

      if (!wa || !/^[0-9]{9,15}$/.test(wa)) {
        setError(dom.errBuyerWhatsapp, 'Nomor WhatsApp hanya boleh berisi 9–15 digit angka.');
        valid = false;
      } else {
        setError(dom.errBuyerWhatsapp, '');
      }

      if (!valid) return;

      state.buyer = { name, email, whatsapp: wa };
      updateWhatsappLink();
      showStep(2);
    });

    dom.tabBank.addEventListener('click', () => {
      state.paymentMethod = 'Transfer Bank [REKENING]';
      dom.tabBank.classList.add('active');
      dom.tabQris.classList.remove('active');
      dom.tabBank.setAttribute('aria-selected', 'true');
      dom.tabQris.setAttribute('aria-selected', 'false');
      dom.panelBank.classList.remove('hidden');
      dom.panelQris.classList.add('hidden');
      updateWhatsappLink();
    });

    dom.tabQris.addEventListener('click', () => {
      state.paymentMethod = 'QRIS [QRIS]';
      dom.tabQris.classList.add('active');
      dom.tabBank.classList.remove('active');
      dom.tabQris.setAttribute('aria-selected', 'true');
      dom.tabBank.setAttribute('aria-selected', 'false');
      dom.panelQris.classList.remove('hidden');
      dom.panelBank.classList.add('hidden');
      updateWhatsappLink();
    });

    dom.backToStep1Btn.addEventListener('click', () => showStep(1));
    dom.toStep3Btn.addEventListener('click', () => showStep(3));
    dom.backToStep2Btn.addEventListener('click', () => showStep(2));

    dom.proofFile.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      setError(dom.errProofFile, '');
      if (!file) {
        state.proofFileName = '';
        dom.proofFileInfo.textContent = 'Belum ada file dipilih.';
        return;
      }
      if (file.size > MAX_PROOF_SIZE) {
        dom.proofFile.value = '';
        state.proofFileName = '';
        setError(dom.errProofFile, 'Ukuran file bukti maksimal 2 MB.');
        return;
      }
      state.proofFileName = file.name;
      dom.proofFileInfo.textContent = `File dipilih: ${file.name}`;
    });

    dom.proofNote.addEventListener('input', () => {
      state.proofNote = dom.proofNote.value.trim();
      updateWhatsappLink();
    });

    dom.proofForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.proofNote = dom.proofNote.value.trim();

      const plan = SAAS_PLANS[state.planId] || SAAS_PLANS.pro;
      const amount = getPlanPrice(state.planId, state.billing);
      const proofSummary = [
        state.proofFileName ? `File: ${state.proofFileName}` : '',
        state.proofNote ? `Catatan: ${state.proofNote}` : ''
      ]
        .filter(Boolean)
        .join(' | ') || 'Konfirmasi tanpa lampiran (Mode Demo)';

      if (Analytics) {
        Analytics.saveOrder({
          orderId: state.orderId,
          planId: state.planId,
          planName: plan.name,
          billing: state.billing,
          amount,
          buyerName: state.buyer.name,
          buyerEmail: state.buyer.email,
          buyerWhatsapp: state.buyer.whatsapp,
          paymentMethod: state.paymentMethod,
          proofSummary
        });
      }

      dom.doneOrderId.textContent = state.orderId;
      dom.doneBuyerName.textContent = `${state.buyer.name} (${state.buyer.email})`;
      dom.donePlan.textContent = `${plan.name} — ${state.billing === 'tahunan' ? 'Tahunan' : 'Bulanan'}`;
      dom.doneAmount.textContent = formatRupiah(amount);
      dom.doneMethod.textContent = state.paymentMethod;
      dom.doneProof.textContent = proofSummary;

      showStep(4);
    });
  }

  function init() {
    initFromQuery();
    updateSummary();
    bindEvents();
    if (Analytics) {
      Analytics.trackPageVisit('checkout.html');
    }
  }

  init();
})();
