/* ==========================================================================
   DailyEase — Full 8-Module Web App Logic (HTML/CSS/JS + localStorage)
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'dailyease_app_state_v1';

  const CARE_GUIDES = [
    {
      id: 'care-1',
      symbol: '🫧',
      category: 'Simbol Label Pakaian',
      title: 'Cuci Tangan / Air Dingin (30°C)',
      desc: 'Gunakan air dingin atau maksimal 30°C dengan putaran lembut. Cocok untuk bahan rajut, sutra, dan kaus sablon.'
    },
    {
      id: 'care-2',
      symbol: '🚫',
      category: 'Simbol Label Pakaian',
      title: 'Jangan Gunakan Pemutih (Do Not Bleach)',
      desc: 'Hindari cairan pemutih berklorin agar warna kain tidak pudar dan serat pakaian tidak cepat rapuh.'
    },
    {
      id: 'care-3',
      symbol: '🧺',
      category: 'Simbol Label Pakaian',
      title: 'Keringkan Datar / Jemur Teduh (Dry Flat)',
      desc: 'Jangan diperas terlalu kuat atau digantung saat basah berat; letakkan mendatar agar bentuk pakaian tidak melar.'
    },
    {
      id: 'care-4',
      symbol: '♨️',
      category: 'Simbol Label Pakaian',
      title: 'Setrika Suhu Rendah (110°C)',
      desc: 'Gunakan suhu rendah tanpa uap berlebih, atau balik pakaian saat menyetrika bahan poliester dan nilon.'
    },
    {
      id: 'care-5',
      symbol: '👟',
      category: 'Perawatan Sepatu & Tas',
      title: 'Sepatu Kanvas & Suede',
      desc: 'Sikat kering debu terlebih dahulu. Untuk bahan suede, gunakan sikat lembut dan hindari merendam langsung di air.'
    },
    {
      id: 'care-6',
      symbol: '💻',
      category: 'Perawatan Elektronik',
      title: 'Laptop & Kipas Pendingin',
      desc: 'Bersihkan ventilasi debu tiap 3–6 bulan, hindari menaruh laptop di atas kasur agar aliran udara tetap lancar.'
    }
  ];

  // ---------- Date & Escape Helpers ----------
  function getTodayISO(offsetDays = 0) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offsetDays);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function getDiffDays(dateISO) {
    const parts = String(dateISO).split('-');
    if (parts.length !== 3) return 0;
    const target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((target.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
  }

  function getFoodStatus(diffDays) {
    if (diffDays < 0) {
      return { key: 'expired', label: 'Kedaluwarsa', badge: 'badge-danger', text: `Lewat ${Math.abs(diffDays)} hari` };
    }
    if (diffDays <= 3) {
      const tag = diffDays === 0 ? 'Hari ini' : `H-${diffDays}`;
      return { key: 'warn', label: 'Segera Kedaluwarsa', badge: 'badge-warn', text: tag };
    }
    return { key: 'safe', label: 'Segar', badge: 'badge-safe', text: `${diffDays} hari lagi` };
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ---------- Default Seed State ----------
  function getDefaultState() {
    return {
      foods: [
        { id: 'f-1', name: 'Susu UHT Full Cream 1L', category: 'Susu & Olahan', expiry: getTodayISO(1) },
        { id: 'f-2', name: 'Bayam Segar 1 Ikat', category: 'Sayur & Buah', expiry: getTodayISO(3) },
        { id: 'f-3', name: 'Telur Ayam 10 Butir', category: 'Daging & Protein', expiry: getTodayISO(10) },
        { id: 'f-4', name: 'Roti Tawar Gandum', category: 'Bumbu & Kering', expiry: getTodayISO(-1) }
      ],
      maintenances: [
        { id: 'm-1', item: 'Motor Harian', task: 'Servis & Ganti Oli Mesin', due: getTodayISO(2), interval: 'Bulanan' },
        { id: 'm-2', item: 'AC Kamar Kos', task: 'Cuci Filter & Cek Freon', due: getTodayISO(14), interval: '3 Bulanan' }
      ],
      packings: [
        { id: 'p-1', trip: 'Kuliah & Kerja', item: 'Charger Laptop & Kabel Type-C', checked: true },
        { id: 'p-2', trip: 'Kuliah & Kerja', item: 'Kartu Identitas / KTM', checked: true },
        { id: 'p-3', trip: 'Kuliah & Kerja', item: 'Obat Pribadi & Plester', checked: false },
        { id: 'p-4', trip: 'Liburan Akhir Pekan', item: 'Powerbank 10.000mAh', checked: false }
      ],
      pickups: [
        { id: 'pk-1', item: 'Laundry Sepatu Sneakers', location: 'ShoesClean Jl. Merdeka', date: getTodayISO(0), time: '17:00', status: 'Siap Diambil' },
        { id: 'pk-2', item: 'Permak Celana Bahan', location: 'Penjahit Rapi Dekat Kos', date: getTodayISO(3), time: '15:00', status: 'Menunggu' }
      ],
      profiles: [
        {
          id: 'pr-1',
          name: 'Laptop Kerja 14"',
          category: 'Elektronik',
          buyDate: getTodayISO(-180),
          warranty: 'Garansi Resmi 2 Tahun',
          notes: 'Bersihkan kipas tiap 6 bulan, hindari menaruh di kasur.'
        },
        {
          id: 'pr-2',
          name: 'Jaket Denim Favorit',
          category: 'Pakaian & Sepatu',
          buyDate: getTodayISO(-90),
          warranty: 'Tidak ada',
          notes: 'Cuci air dingin 30°C, jangan pakai pemutih, jemur teduh.'
        }
      ],
      savedCareIds: ['care-1', 'care-2'],
      history: [
        { id: 'h-1', module: 'Food Expiry', title: 'Yogurt Plain 250ml dikonsumsi tepat waktu', date: getTodayISO(-1) },
        { id: 'h-2', module: 'Maintenance', title: 'Galon Dispenser dibersihkan', date: getTodayISO(-2) }
      ]
    };
  }

  let state = loadState();
  let currentFoodFilter = 'all';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const def = getDefaultState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(def));
        return def;
      }
      const parsed = JSON.parse(raw);
      return { ...getDefaultState(), ...parsed };
    } catch (e) {
      return getDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function addHistory(moduleName, title) {
    state.history.unshift({
      id: 'h-' + Date.now(),
      module: moduleName,
      title,
      date: getTodayISO(0)
    });
  }

  // ---------- Tab Navigation ----------
  function switchTab(tabName) {
    const validTabs = ['dashboard', 'food', 'maintenance', 'packing', 'care', 'pickup', 'profile', 'history'];
    const target = validTabs.includes(tabName) ? tabName : 'dashboard';

    document.querySelectorAll('.app-nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === target);
    });
    document.querySelectorAll('.app-panel').forEach((panel) => {
      panel.classList.toggle('active', panel.id === `panel-${target}`);
    });
  }

  // ---------- Render Functions ----------
  function renderDashboard() {
    const foodSaved = state.history.filter((h) => h.module === 'Food Expiry').length;
    const maintDone = state.history.filter((h) => h.module === 'Maintenance').length;
    const pickupDone = state.history.filter((h) => h.module === 'Pickup Reminder').length;
    const totalPack = state.packings.length;
    const checkedPack = state.packings.filter((p) => p.checked).length;
    const packPct = totalPack === 0 ? 0 : Math.round((checkedPack / totalPack) * 100);

    document.getElementById('ovFoodSaved').textContent = String(foodSaved);
    document.getElementById('ovMaintDone').textContent = String(maintDone);
    document.getElementById('ovPackProgress').textContent = `${packPct}%`;
    document.getElementById('ovPickupDone').textContent = String(pickupDone);

    const priorities = [];

    state.foods.forEach((f) => {
      const diff = getDiffDays(f.expiry);
      if (diff <= 3) {
        const st = getFoodStatus(diff);
        priorities.push({
          sort: diff,
          title: f.name,
          sub: `Food Expiry • ${f.category}`,
          badge: st.badge,
          badgeText: `${st.label} (${st.text})`,
          tab: 'food'
        });
      }
    });

    state.maintenances.forEach((m) => {
      const diff = getDiffDays(m.due);
      if (diff <= 7) {
        priorities.push({
          sort: diff,
          title: `${m.item} — ${m.task}`,
          sub: `Maintenance • Siklus ${m.interval}`,
          badge: diff < 0 ? 'badge-danger' : 'badge-warn',
          badgeText: diff < 0 ? `Lewat ${Math.abs(diff)} hari` : diff === 0 ? 'Jatuh tempo hari ini' : `${diff} hari lagi`,
          tab: 'maintenance'
        });
      }
    });

    state.pickups.forEach((pk) => {
      const diff = getDiffDays(pk.date);
      if (diff <= 3) {
        priorities.push({
          sort: diff,
          title: pk.item,
          sub: `Pickup • ${pk.location} (${pk.time})`,
          badge: pk.status === 'Siap Diambil' ? 'badge-primary' : 'badge-warn',
          badgeText: pk.status,
          tab: 'pickup'
        });
      }
    });

    priorities.sort((a, b) => a.sort - b.sort);

    const priorityEl = document.getElementById('priorityList');
    if (priorities.length === 0) {
      priorityEl.innerHTML = '<div class="empty-state">Semua prioritas mendesak beres! Gunakan Quick Add untuk menambah catatan baru.</div>';
    } else {
      priorityEl.innerHTML = priorities
        .slice(0, 6)
        .map(
          (p) => `
          <div class="inventory-item">
            <div>
              <div class="inventory-item-title">${escapeHtml(p.title)}</div>
              <div class="inventory-item-sub">${escapeHtml(p.sub)}</div>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              <span class="badge ${p.badge}">${escapeHtml(p.badgeText)}</span>
              <button type="button" class="btn btn-secondary btn-sm" data-goto-tab="${p.tab}">Buka</button>
            </div>
          </div>
        `
        )
        .join('');
    }
  }

  function renderFoods() {
    const listEl = document.getElementById('foodList');
    const enriched = state.foods
      .map((f) => ({ ...f, diff: getDiffDays(f.expiry), st: getFoodStatus(getDiffDays(f.expiry)) }))
      .sort((a, b) => a.diff - b.diff);

    const filtered =
      currentFoodFilter === 'all' ? enriched : enriched.filter((f) => f.st.key === currentFoodFilter);

    if (filtered.length === 0) {
      listEl.innerHTML = '<div class="empty-state">Belum ada item makanan pada filter ini.</div>';
      return;
    }

    listEl.innerHTML = filtered
      .map(
        (f) => `
        <div class="inventory-item">
          <div>
            <div class="inventory-item-title">${escapeHtml(f.name)}</div>
            <div class="inventory-item-sub">${escapeHtml(f.category)} • Exp: ${escapeHtml(f.expiry)}</div>
          </div>
          <div class="inventory-item-actions">
            <span class="badge ${f.st.badge}">${f.st.label} • ${f.st.text}</span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-outline-primary btn-sm" data-food-consume="${escapeHtml(f.id)}">✓ Dikonsumsi</button>
              <button type="button" class="btn btn-secondary btn-sm" data-food-del="${escapeHtml(f.id)}">Hapus</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  function renderMaintenances() {
    const listEl = document.getElementById('maintList');
    if (state.maintenances.length === 0) {
      listEl.innerHTML = '<div class="empty-state">Belum ada jadwal perawatan barang.</div>';
      return;
    }

    const sorted = [...state.maintenances].sort((a, b) => getDiffDays(a.due) - getDiffDays(b.due));
    listEl.innerHTML = sorted
      .map((m) => {
        const diff = getDiffDays(m.due);
        const badge = diff < 0 ? 'badge-danger' : diff <= 3 ? 'badge-warn' : 'badge-safe';
        const label = diff < 0 ? `Terlewat ${Math.abs(diff)} hari` : diff === 0 ? 'Hari ini' : `${diff} hari lagi`;
        return `
          <div class="inventory-item">
            <div>
              <div class="inventory-item-title">${escapeHtml(m.item)} — ${escapeHtml(m.task)}</div>
              <div class="inventory-item-sub">Tenggat: ${escapeHtml(m.due)} • Siklus: ${escapeHtml(m.interval)}</div>
            </div>
            <div class="inventory-item-actions">
              <span class="badge ${badge}">${label}</span>
              <div style="display:flex; gap:6px;">
                <button type="button" class="btn btn-outline-primary btn-sm" data-maint-done="${escapeHtml(m.id)}">✓ Selesai Dirawat</button>
                <button type="button" class="btn btn-secondary btn-sm" data-maint-del="${escapeHtml(m.id)}">Hapus</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderPackings() {
    const listEl = document.getElementById('packList');
    const checkedCount = state.packings.filter((p) => p.checked).length;
    document.getElementById('packSummaryBadge').textContent = `${checkedCount}/${state.packings.length} Dikemas`;

    if (state.packings.length === 0) {
      listEl.innerHTML = '<div class="empty-state">Belum ada barang di daftar bawaan.</div>';
      return;
    }

    listEl.innerHTML = state.packings
      .map(
        (p) => `
        <div class="checklist-row ${p.checked ? 'checked' : ''}">
          <label class="checklist-left">
            <input type="checkbox" data-pack-toggle="${escapeHtml(p.id)}" ${p.checked ? 'checked' : ''} />
            <div>
              <div class="checklist-label" style="font-weight:700; font-size:0.95rem;">${escapeHtml(p.item)}</div>
              <div style="font-size:0.78rem; color:var(--text-light);">${escapeHtml(p.trip)}</div>
            </div>
          </label>
          <button type="button" class="btn btn-secondary btn-sm" data-pack-del="${escapeHtml(p.id)}">Hapus</button>
        </div>
      `
      )
      .join('');
  }

  function renderCareGuides() {
    const query = (document.getElementById('careSearch').value || '').toLowerCase().trim();
    const cat = document.getElementById('careCategory').value;
    const grid = document.getElementById('careGrid');

    const filtered = CARE_GUIDES.filter((g) => {
      const matchQuery =
        !query ||
        g.title.toLowerCase().includes(query) ||
        g.desc.toLowerCase().includes(query) ||
        g.category.toLowerCase().includes(query);
      const matchCat =
        cat === 'all' ||
        (cat === 'saved' ? state.savedCareIds.includes(g.id) : g.category === cat);
      return matchQuery && matchCat;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '<div class="empty-state">Panduan tidak ditemukan pada filter ini.</div>';
      return;
    }

    grid.innerHTML = filtered
      .map((g) => {
        const isSaved = state.savedCareIds.includes(g.id);
        return `
          <article class="card">
            <div style="display:flex; gap:12px; align-items:flex-start;">
              <div class="care-symbol-badge" aria-hidden="true">${g.symbol}</div>
              <div style="flex:1;">
                <div style="font-size:0.78rem; font-weight:700; color:var(--primary);">${escapeHtml(g.category)}</div>
                <h3 class="card-title" style="margin:2px 0 6px; font-size:1.05rem;">${escapeHtml(g.title)}</h3>
                <p style="margin:0 0 12px; font-size:0.9rem; color:var(--text-muted);">${escapeHtml(g.desc)}</p>
                <button type="button" class="btn ${isSaved ? 'btn-primary' : 'btn-outline-primary'} btn-sm" data-care-save="${g.id}">
                  ${isSaved ? '★ Tersimpan' : '☆ Simpan Panduan'}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderPickups() {
    const listEl = document.getElementById('pickupList');
    if (state.pickups.length === 0) {
      listEl.innerHTML = '<div class="empty-state">Tidak ada jadwal pengambilan barang/jasa.</div>';
      return;
    }

    listEl.innerHTML = state.pickups
      .map(
        (pk) => `
        <div class="inventory-item">
          <div>
            <div class="inventory-item-title">${escapeHtml(pk.item)}</div>
            <div class="inventory-item-sub">📍 ${escapeHtml(pk.location)} • ${escapeHtml(pk.date)} (${escapeHtml(pk.time)})</div>
          </div>
          <div class="inventory-item-actions">
            <span class="badge ${pk.status === 'Siap Diambil' ? 'badge-primary' : 'badge-warn'}">${escapeHtml(pk.status)}</span>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn btn-outline-primary btn-sm" data-pickup-done="${escapeHtml(pk.id)}">✓ Sudah Diambil</button>
              <button type="button" class="btn btn-secondary btn-sm" data-pickup-del="${escapeHtml(pk.id)}">Hapus</button>
            </div>
          </div>
        </div>
      `
      )
      .join('');
  }

  function renderProfiles() {
    const listEl = document.getElementById('profileList');
    if (state.profiles.length === 0) {
      listEl.innerHTML = '<div class="empty-state">Belum ada profil barang pribadi tersimpan.</div>';
      return;
    }

    listEl.innerHTML = state.profiles
      .map(
        (pr) => `
        <div class="inventory-item">
          <div>
            <div class="inventory-item-title">${escapeHtml(pr.name)} <span class="badge badge-primary">${escapeHtml(pr.category)}</span></div>
            <div class="inventory-item-sub">Beli: ${escapeHtml(pr.buyDate)} • Garansi: ${escapeHtml(pr.warranty || '-')}</div>
            ${pr.notes ? `<div style="font-size:0.84rem; color:var(--text-muted); margin-top:4px;">📝 ${escapeHtml(pr.notes)}</div>` : ''}
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-prof-del="${escapeHtml(pr.id)}">Hapus</button>
        </div>
      `
      )
      .join('');
  }

  function renderHistory() {
    const listEl = document.getElementById('historyList');
    if (state.history.length === 0) {
      listEl.innerHTML = '<div class="empty-state">Belum ada riwayat aktivitas selesai.</div>';
      return;
    }

    listEl.innerHTML = state.history
      .map(
        (h) => `
        <div class="inventory-item">
          <div>
            <div class="inventory-item-title">${escapeHtml(h.title)}</div>
            <div class="inventory-item-sub">${escapeHtml(h.module)} • Selesai pada ${escapeHtml(h.date)}</div>
          </div>
          <span class="badge badge-safe">Selesai</span>
        </div>
      `
      )
      .join('');
  }

  function renderAll() {
    saveState();
    renderDashboard();
    renderFoods();
    renderMaintenances();
    renderPackings();
    renderCareGuides();
    renderPickups();
    renderProfiles();
    renderHistory();
  }

  // ---------- Initialize Events ----------
  function init() {
    // Default form dates
    document.getElementById('quickDate').value = getTodayISO(2);
    document.getElementById('foodExpiry').value = getTodayISO(3);
    document.getElementById('maintDue').value = getTodayISO(7);
    document.getElementById('pickupDate').value = getTodayISO(1);
    document.getElementById('profBuyDate').value = getTodayISO(0);

    // Hash routing (e.g. app.html#food)
    if (window.location.hash) {
      switchTab(window.location.hash.replace('#', ''));
    }

    // Tab clicks
    document.querySelectorAll('.app-nav-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        switchTab(tab);
        window.history.replaceState(null, '', `#${tab}`);
      });
    });

    // Reset all sample data
    document.getElementById('resetAllBtn').addEventListener('click', () => {
      state = getDefaultState();
      renderAll();
    });

    // Quick Add Form
    document.getElementById('quickAddForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const type = document.getElementById('quickType').value;
      const title = document.getElementById('quickTitle').value.trim();
      const date = document.getElementById('quickDate').value;
      const extra = document.getElementById('quickExtra').value.trim();
      if (!title || !date) return;

      if (type === 'food') {
        state.foods.push({ id: 'f-' + Date.now(), name: title, category: extra || 'Lainnya', expiry: date });
      } else if (type === 'maintenance') {
        state.maintenances.push({ id: 'm-' + Date.now(), item: title, task: extra || 'Perawatan Rutin', due: date, interval: 'Sekali' });
      } else if (type === 'pickup') {
        state.pickups.push({ id: 'pk-' + Date.now(), item: title, location: extra || 'Lokasi Jasa', date, time: '16:00', status: 'Menunggu' });
      }

      document.getElementById('quickTitle').value = '';
      document.getElementById('quickExtra').value = '';
      renderAll();
    });

    // Food Form & Filter
    document.getElementById('foodForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('foodName').value.trim();
      const category = document.getElementById('foodCategory').value;
      const expiry = document.getElementById('foodExpiry').value;
      if (!name || !expiry) return;
      state.foods.push({ id: 'f-' + Date.now(), name, category, expiry });
      document.getElementById('foodName').value = '';
      renderAll();
    });

    document.getElementById('foodFilterBar').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-food-filter]');
      if (!btn) return;
      currentFoodFilter = btn.dataset.foodFilter;
      document.querySelectorAll('#foodFilterBar .filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderFoods();
    });

    // Maintenance Form
    document.getElementById('maintForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const item = document.getElementById('maintItem').value.trim();
      const task = document.getElementById('maintTask').value.trim();
      const due = document.getElementById('maintDue').value;
      const interval = document.getElementById('maintInterval').value;
      if (!item || !task || !due) return;
      state.maintenances.push({ id: 'm-' + Date.now(), item, task, due, interval });
      document.getElementById('maintItem').value = '';
      document.getElementById('maintTask').value = '';
      renderAll();
    });

    // Packing Form & Reuse
    document.getElementById('packForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const trip = document.getElementById('packTrip').value;
      const item = document.getElementById('packItem').value.trim();
      if (!item) return;
      state.packings.push({ id: 'p-' + Date.now(), trip, item, checked: false });
      document.getElementById('packItem').value = '';
      renderAll();
    });

    document.getElementById('reuseChecklistBtn').addEventListener('click', () => {
      state.packings = state.packings.map((p) => ({ ...p, checked: false }));
      renderAll();
    });

    // Product Care Search & Filter
    document.getElementById('careSearch').addEventListener('input', renderCareGuides);
    document.getElementById('careCategory').addEventListener('change', renderCareGuides);

    // Pickup Form
    document.getElementById('pickupForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const item = document.getElementById('pickupItem').value.trim();
      const location = document.getElementById('pickupLocation').value.trim();
      const date = document.getElementById('pickupDate').value;
      const time = document.getElementById('pickupTime').value;
      if (!item || !location || !date) return;
      state.pickups.push({ id: 'pk-' + Date.now(), item, location, date, time, status: 'Siap Diambil' });
      document.getElementById('pickupItem').value = '';
      document.getElementById('pickupLocation').value = '';
      renderAll();
    });

    // Profile Form
    document.getElementById('profileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('profName').value.trim();
      const category = document.getElementById('profCategory').value;
      const buyDate = document.getElementById('profBuyDate').value;
      const warranty = document.getElementById('profWarranty').value.trim();
      const notes = document.getElementById('profNotes').value.trim();
      if (!name || !buyDate) return;
      state.profiles.push({ id: 'pr-' + Date.now(), name, category, buyDate, warranty, notes });
      document.getElementById('profName').value = '';
      document.getElementById('profWarranty').value = '';
      document.getElementById('profNotes').value = '';
      renderAll();
    });

    // Clear History
    document.getElementById('clearHistoryBtn').addEventListener('click', () => {
      state.history = [];
      renderAll();
    });

    // Global Event Delegation for List Actions
    document.addEventListener('click', (e) => {
      const gotoBtn = e.target.closest('[data-goto-tab]');
      if (gotoBtn) {
        switchTab(gotoBtn.dataset.gotoTab);
        return;
      }

      const foodConsume = e.target.closest('[data-food-consume]');
      if (foodConsume) {
        const id = foodConsume.dataset.foodConsume;
        const target = state.foods.find((f) => f.id === id);
        if (target) {
          addHistory('Food Expiry', `${target.name} dikonsumsi tepat waktu`);
          state.foods = state.foods.filter((f) => f.id !== id);
          renderAll();
        }
        return;
      }

      const foodDel = e.target.closest('[data-food-del]');
      if (foodDel) {
        state.foods = state.foods.filter((f) => f.id !== foodDel.dataset.foodDel);
        renderAll();
        return;
      }

      const maintDone = e.target.closest('[data-maint-done]');
      if (maintDone) {
        const id = maintDone.dataset.maintDone;
        const target = state.maintenances.find((m) => m.id === id);
        if (target) {
          addHistory('Maintenance', `${target.item}: ${target.task} selesai`);
          state.maintenances = state.maintenances.filter((m) => m.id !== id);
          renderAll();
        }
        return;
      }

      const maintDel = e.target.closest('[data-maint-del]');
      if (maintDel) {
        state.maintenances = state.maintenances.filter((m) => m.id !== maintDel.dataset.maintDel);
        renderAll();
        return;
      }

      const packDel = e.target.closest('[data-pack-del]');
      if (packDel) {
        state.packings = state.packings.filter((p) => p.id !== packDel.dataset.packDel);
        renderAll();
        return;
      }

      const careSave = e.target.closest('[data-care-save]');
      if (careSave) {
        const id = careSave.dataset.careSave;
        if (state.savedCareIds.includes(id)) {
          state.savedCareIds = state.savedCareIds.filter((c) => c !== id);
        } else {
          state.savedCareIds.push(id);
        }
        renderAll();
        return;
      }

      const pickupDone = e.target.closest('[data-pickup-done]');
      if (pickupDone) {
        const id = pickupDone.dataset.pickupDone;
        const target = state.pickups.find((pk) => pk.id === id);
        if (target) {
          addHistory('Pickup Reminder', `${target.item} diambil dari ${target.location}`);
          state.pickups = state.pickups.filter((pk) => pk.id !== id);
          renderAll();
        }
        return;
      }

      const pickupDel = e.target.closest('[data-pickup-del]');
      if (pickupDel) {
        state.pickups = state.pickups.filter((pk) => pk.id !== pickupDel.dataset.pickupDel);
        renderAll();
        return;
      }

      const profDel = e.target.closest('[data-prof-del]');
      if (profDel) {
        state.profiles = state.profiles.filter((pr) => pr.id !== profDel.dataset.profDel);
        renderAll();
      }
    });

    // Checkbox change for Packing Checklist
    document.addEventListener('change', (e) => {
      if (e.target.matches('input[data-pack-toggle]')) {
        const id = e.target.dataset.packToggle;
        state.packings = state.packings.map((p) =>
          p.id === id ? { ...p, checked: e.target.checked } : p
        );
        renderAll();
      }
    });

    renderAll();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
