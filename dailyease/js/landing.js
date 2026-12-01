/* ==========================================================================
   DailyEase — Landing Page Logic (Pricing Toggle, FAQ, Mobile Nav)
   ========================================================================== */

(function () {
  'use strict';

  const { SAAS_PLANS, formatRupiah, getPlanPrice, getBillingLabel } = window.DailyEasePlans;
  let currentBilling = 'bulanan';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderPricing() {
    const grid = document.getElementById('pricingGrid');
    if (!grid) return;

    const planOrder = ['gratis', 'mahasiswa', 'keluarga'];
    grid.innerHTML = planOrder
      .map((id) => {
        const plan = SAAS_PLANS[id];
        const price = getPlanPrice(id, currentBilling);
        const periodLabel = price === 0 ? 'Gratis tanpa batas waktu' : getBillingLabel(currentBilling);
        const checkoutUrl = `checkout.html?plan=${encodeURIComponent(id)}&billing=${encodeURIComponent(currentBilling)}`;

        return `
          <article class="pricing-card ${plan.featured ? 'featured' : ''}">
            ${plan.featured ? `<span class="popular-pill">${escapeHtml(plan.badge)}</span>` : ''}
            <h3 class="plan-name">${escapeHtml(plan.name)}</h3>
            <p class="plan-desc">${escapeHtml(plan.tagline)}</p>
            <div class="plan-price">${formatRupiah(price)}</div>
            <div class="plan-period">${escapeHtml(periodLabel)}</div>
            <ul class="plan-features">
              ${plan.features.map((f) => `<li><span>✅</span><span>${escapeHtml(f)}</span></li>`).join('')}
            </ul>
            <a
              href="${checkoutUrl}"
              class="btn ${plan.featured ? 'btn-primary' : 'btn-outline-primary'} btn-block"
            >
              Pilih Paket
            </a>
          </article>
        `;
      })
      .join('');
  }

  function init() {
    const yearEl = document.getElementById('yearNow');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const navToggle = document.getElementById('navToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    if (navToggle && mobileMenu) {
      navToggle.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
      });
      mobileMenu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
          mobileMenu.classList.remove('open');
          navToggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    const billingToggle = document.getElementById('billingToggle');
    if (billingToggle) {
      billingToggle.addEventListener('click', () => {
        const isAnnual = currentBilling === 'tahunan';
        currentBilling = isAnnual ? 'bulanan' : 'tahunan';
        billingToggle.setAttribute('aria-checked', String(!isAnnual));
        renderPricing();
      });
    }

    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (item) item.classList.toggle('open');
      });
    });

    renderPricing();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
