/* ==========================================================================
   FreshRemind — Landing Page Interactive Demo, Pricing & FAQ Logic
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_ITEMS_KEY = 'freshremind_demo_items';
  const STORAGE_SAVED_KEY = 'freshremind_saved_amount';

  const { SAAS_PLANS, formatRupiah, getPlanPrice, getBillingLabel } = window.FreshRemindPlans;

  let currentFilter = 'all';
  let currentBilling = 'bulanan';

  // ---------- Date Helpers (Local Calendar Days) ----------
  function getTodayISO(offsetDays = 0) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offsetDays);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function getDiffDays(expiryISO) {
    const parts = String(expiryISO).split('-');
    if (parts.length !== 3) return 0;
    const expiryDate = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const msPerDay = 24 * 60 * 60 * 1000;
    return Math.round((expiryDate.getTime() - today.getTime()) / msPerDay);
  }

  function getStatusInfo(diffDays) {
    if (diffDays < 0) {
      return {
        key: 'expired',
        label: 'Kedaluwarsa',
        badgeClass: 'badge-danger',
        daysText: `Lewat ${Math.abs(diffDays)} hari`
      };
    }
    if (diffDays <= 3) {
      const hLabel = diffDays === 0 ? 'Hari ini!' : `H-${diffDays}`;
      return {
        key: 'warn',
        label: 'Hampir Kedaluwarsa',
        badgeClass: 'badge-warn',
        daysText: `${hLabel} (${diffDays === 0 ? 'Segera habiskan' : `${diffDays} hari lagi`})`
      };
    }
    return {
      key: 'safe',
      label: 'Aman',
      badgeClass: 'badge-safe',
      daysText: `${diffDays} hari lagi`
    };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ---------- Storage Helpers ----------
  function getDefaultItems() {
    return [
      {
        id: 'seed-1',
        name: 'Susu UHT Full Cream 1L',
        category: 'Susu & Olahan',
        location: 'Kulkas',
        expiryDate: getTodayISO(1),
        price: 22000
      },
      {
        id: 'seed-2',
        name: 'Bayam Segar 1 Ikat',
        category: 'Sayur & Buah',
        location: 'Kulkas',
        expiryDate: getTodayISO(3),
        price: 8000
      },
      {
        id: 'seed-3',
        name: 'Telur Ayam 10 Butir',
        category: 'Daging & Protein',
        location: 'Kulkas',
        expiryDate: getTodayISO(10),
        price: 28000
      },
      {
        id: 'seed-4',
        name: 'Roti Tawar Gandum',
        category: 'Makanan Siap Saji',
        location: 'Lemari Kos / Dapur',
        expiryDate: getTodayISO(-1),
        price: 16000
      }
    ];
  }

  function loadItems() {
    try {
      const raw = localStorage.getItem(STORAGE_ITEMS_KEY);
      if (!raw) {
        const defaults = getDefaultItems();
        localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(defaults));
        return defaults;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : getDefaultItems();
    } catch (e) {
      return getDefaultItems();
    }
  }

  function saveItems(items) {
    try {
      localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(items));
    } catch (e) {
      // Ignore storage quota errors in restricted environments
    }
  }

  function loadSavedAmount() {
    try {
      const val = Number(localStorage.getItem(STORAGE_SAVED_KEY));
      return Number.isFinite(val) && val >= 0 ? val : 45000;
    } catch (e) {
      return 45000;
    }
  }

  function saveSavedAmount(amount) {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, String(amount));
    } catch (e) {
      // Ignore
    }
  }

  // ---------- Render Demo Inventory & Reminders ----------
  function renderDemo() {
    const items = loadItems();
    const savedAmount = loadSavedAmount();

    const enriched = items
      .map((item) => {
        const diffDays = getDiffDays(item.expiryDate);
        return {
          ...item,
          diffDays,
          status: getStatusInfo(diffDays)
        };
      })
      .sort((a, b) => a.diffDays - b.diffDays);

    const warnCount = enriched.filter((i) => i.status.key === 'warn').length;
    const expiredCount = enriched.filter((i) => i.status.key === 'expired').length;

    document.getElementById('statTotal').textContent = String(enriched.length);
    document.getElementById('statWarn').textContent = String(warnCount);
    document.getElementById('statExpired').textContent = String(expiredCount);
    document.getElementById('statSaved').textContent = formatRupiah(savedAmount);

    const filtered =
      currentFilter === 'all'
        ? enriched
        : enriched.filter((i) => i.status.key === currentFilter);

    const listEl = document.getElementById('inventoryList');
    if (filtered.length === 0) {
      listEl.innerHTML =
        '<div class="empty-state">Belum ada item pada filter ini. Tambahkan makanan dari form di samping.</div>';
    } else {
      listEl.innerHTML = filtered
        .map((item) => {
          return `
            <div class="inventory-item">
              <div>
                <div class="inventory-item-top">
                  <div>
                    <div class="inventory-item-title">${escapeHtml(item.name)}</div>
                    <div class="inventory-item-sub">
                      ${escapeHtml(item.category)} • ${escapeHtml(item.location)} • Exp: ${escapeHtml(item.expiryDate)} • ${formatRupiah(item.price || 0)}
                    </div>
                  </div>
                </div>
              </div>
              <div class="inventory-item-actions">
                <span class="badge ${item.status.badgeClass}">
                  ${item.status.label} • ${item.status.daysText}
                </span>
                <div style="display: flex; gap: 6px;">
                  <button type="button" class="btn btn-outline-primary btn-sm" data-action="consume" data-id="${escapeHtml(item.id)}">
                    ✓ Dikonsumsi
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm" data-action="delete" data-id="${escapeHtml(item.id)}" aria-label="Hapus ${escapeHtml(item.name)}">
                    Hapus
                  </button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');
    }

    // Render Simulated Reminders
    const reminderListEl = document.getElementById('reminderList');
    const dueReminders = enriched.filter((i) => i.diffDays <= 3);
    if (dueReminders.length === 0) {
      reminderListEl.innerHTML =
        '<li>Semua stok masih aman (&gt; 3 hari). Belum ada pengingat H-3 / H-1 yang aktif saat ini.</li>';
    } else {
      reminderListEl.innerHTML = dueReminders
        .map((item) => {
          if (item.diffDays < 0) {
            return `<li><strong>[Kedaluwarsa]</strong> "${escapeHtml(item.name)}" sudah lewat ${Math.abs(item.diffDays)} hari. Segera cek kondisi &amp; keluarkan dari ${escapeHtml(item.location)}.</li>`;
          }
          const hTag = item.diffDays === 0 ? 'HARI INI' : `H-${item.diffDays}`;
          return `<li><strong>[${hTag}]</strong> "${escapeHtml(item.name)}" di ${escapeHtml(item.location)} perlu segera dikonsumsi agar ${formatRupiah(item.price || 0)} tidak terbuang.</li>`;
        })
        .join('');
    }
  }

  // ---------- Render Pricing Grid ----------
  function renderPricing() {
    const grid = document.getElementById('pricingGrid');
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
              data-select-plan="${escapeHtml(id)}"
            >
              Pilih Paket
            </a>
          </article>
        `;
      })
      .join('');
  }

  // ---------- Event Listeners ----------
  function init() {
    const yearEl = document.getElementById('yearNow');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    // Mobile nav toggle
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

    // Default expiry input (+2 days)
    const expiryInput = document.getElementById('itemExpiry');
    if (expiryInput) {
      expiryInput.value = getTodayISO(2);
    }

    // Demo Form Submit
    const demoForm = document.getElementById('demoForm');
    if (demoForm) {
      demoForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('itemName').value.trim();
        const category = document.getElementById('itemCategory').value;
        const location = document.getElementById('itemLocation').value;
        const expiryDate = document.getElementById('itemExpiry').value;
        const price = Math.max(0, Number(document.getElementById('itemPrice').value) || 0);

        if (!name || !expiryDate) return;

        const items = loadItems();
        items.push({
          id: 'item-' + Date.now(),
          name,
          category,
          location,
          expiryDate,
          price
        });
        saveItems(items);

        document.getElementById('itemName').value = '';
        document.getElementById('itemName').focus();
        renderDemo();
      });
    }

    // Reset Demo Data
    const resetBtn = document.getElementById('resetDemoBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        saveItems(getDefaultItems());
        saveSavedAmount(45000);
        currentFilter = 'all';
        document.querySelectorAll('.filter-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.filter === 'all');
        });
        renderDemo();
      });
    }

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter || 'all';
        document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderDemo();
      });
    });

    // Item Actions (Consume / Delete) via Event Delegation
    const inventoryList = document.getElementById('inventoryList');
    if (inventoryList) {
      inventoryList.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-action]');
        if (!btn) return;
        const action = btn.dataset.action;
        const id = btn.dataset.id;
        const items = loadItems();
        const target = items.find((i) => i.id === id);
        if (!target) return;

        if (action === 'consume') {
          const updatedSaved = loadSavedAmount() + (Number(target.price) || 0);
          saveSavedAmount(updatedSaved);
        }

        const remaining = items.filter((i) => i.id !== id);
        saveItems(remaining);
        renderDemo();
      });
    }

    // Billing Toggle
    const billingToggle = document.getElementById('billingToggle');
    if (billingToggle) {
      billingToggle.addEventListener('click', () => {
        const isAnnual = currentBilling === 'tahunan';
        currentBilling = isAnnual ? 'bulanan' : 'tahunan';
        billingToggle.setAttribute('aria-checked', String(!isAnnual));
        renderPricing();
      });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        if (item) {
          item.classList.toggle('open');
        }
      });
    });

    renderDemo();
    renderPricing();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
