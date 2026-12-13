/* =========================================================
   PlantPal — Logika Aplikasi Utama
   ========================================================= */

(function () {
  "use strict";

  // State aplikasi
  const state = {
    plants: [],
    currentPage: "beranda",
    plantSearch: "",
    plantTypeFilter: "semua",
    plantStatusFilter: "semua",
    plantSortFilter: "jadwal",
    scheduleFilter: "semua",
    scheduleTypeFilter: "semua",
    tipsCategory: "semua",
    tipsSearch: "",
    editingPlantId: null,
    detailPlantId: null,
    deletingPlantId: null,
    pendingPhotoData: "",
    activeOrder: null
  };

  const PAGE_TITLES = {
    beranda: "Beranda",
    tanaman: "Tanaman Saya",
    jadwal: "Jadwal Penyiraman",
    tips: "Tips Perawatan Tanaman",
    paket: "Paket & Langganan"
  };

  const SAAS_PLANS = {
    "pro-bulanan": {
      id: "pro-bulanan",
      name: "PlantPal Pro Bulanan",
      price: 29000,
      priceLabel: "Rp 29.000 / bulan"
    },
    "pro-tahunan": {
      id: "pro-tahunan",
      name: "PlantPal Pro Tahunan",
      price: 249000,
      priceLabel: "Rp 249.000 / tahun"
    },
    "ebook-panduan": {
      id: "ebook-panduan",
      name: "E-Book Panduan Tanaman Pemula",
      price: 15000,
      priceLabel: "Rp 15.000 (Sekali Bayar)"
    }
  };

  const ANALYTICS_STORAGE_KEY = "plantpal_analytics_v1";

  // Referensi DOM utama
  const dom = {
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebar-backdrop"),
    openSidebarBtn: document.getElementById("open-sidebar-btn"),
    closeSidebarBtn: document.getElementById("close-sidebar-btn"),
    pageTitle: document.getElementById("page-title"),
    todayDateLabel: document.getElementById("today-date-label"),

    // Navigasi
    navLinks: document.querySelectorAll(".nav-link"),
    mobileNavBtns: document.querySelectorAll(".mobile-nav-btn"),
    pageSections: document.querySelectorAll(".page-section"),
    navCountPlants: document.getElementById("nav-count-plants"),
    navCountDue: document.getElementById("nav-count-due"),
    mobileDueDot: document.getElementById("mobile-due-dot"),
    sidebarStatusText: document.getElementById("sidebar-status-text"),

    // Beranda
    welcomeTimeChip: document.getElementById("welcome-time-chip"),
    welcomeHeading: document.getElementById("welcome-heading"),
    welcomeMessage: document.getElementById("welcome-message"),
    statTotalPlants: document.getElementById("stat-total-plants"),
    statDueToday: document.getElementById("stat-due-today"),
    statOverdue: document.getElementById("stat-overdue"),
    statNextDate: document.getElementById("stat-next-date"),
    statNextPlant: document.getElementById("stat-next-plant"),
    dashboardDueList: document.getElementById("dashboard-due-list"),
    dashboardUpcomingList: document.getElementById("dashboard-upcoming-list"),
    dashboardTipPreview: document.getElementById("dashboard-tip-preview"),

    // Tanaman Saya
    plantSearchInput: document.getElementById("plant-search-input"),
    plantTypeFilter: document.getElementById("plant-type-filter"),
    plantStatusFilter: document.getElementById("plant-status-filter"),
    plantSortFilter: document.getElementById("plant-sort-filter"),
    plantsGrid: document.getElementById("plants-grid"),

    // Jadwal Penyiraman
    scheduleTabs: document.querySelectorAll("[data-schedule-filter]"),
    scheduleTypeFilter: document.getElementById("schedule-type-filter"),
    tabCountAll: document.getElementById("tab-count-all"),
    tabCountOverdue: document.getElementById("tab-count-overdue"),
    tabCountToday: document.getElementById("tab-count-today"),
    tabCountUpcoming: document.getElementById("tab-count-upcoming"),
    scheduleList: document.getElementById("schedule-list"),

    // Tips Perawatan
    tipsSearchInput: document.getElementById("tips-search-input"),
    tipsCategorySelect: document.getElementById("tips-category-select"),
    tipCategoryTabs: document.querySelectorAll("[data-tip-category]"),
    tipsGrid: document.getElementById("tips-grid"),

    // Modal Form Tambah / Edit
    plantFormModal: document.getElementById("plant-form-modal"),
    plantFormTitle: document.getElementById("plant-form-title"),
    plantFormSubtitle: document.getElementById("plant-form-subtitle"),
    plantForm: document.getElementById("plant-form"),
    plantIdInput: document.getElementById("plant-id-input"),
    plantNameInput: document.getElementById("plant-name-input"),
    plantTypeInput: document.getElementById("plant-type-input"),
    plantFrequencyInput: document.getElementById("plant-frequency-input"),
    plantLocationInput: document.getElementById("plant-location-input"),
    plantAddedInput: document.getElementById("plant-added-input"),
    plantWateredInput: document.getElementById("plant-watered-input"),
    plantPhotoInput: document.getElementById("plant-photo-input"),
    plantNotesInput: document.getElementById("plant-notes-input"),
    photoPreviewImg: document.getElementById("photo-preview-img"),
    photoPreviewPlaceholder: document.getElementById("photo-preview-placeholder"),
    removePhotoBtn: document.getElementById("remove-photo-btn"),
    submitFormBtn: document.getElementById("submit-form-btn"),

    // Error Form
    errorName: document.getElementById("error-name"),
    errorType: document.getElementById("error-type"),
    errorFrequency: document.getElementById("error-frequency"),
    errorAdded: document.getElementById("error-added"),
    errorWatered: document.getElementById("error-watered"),
    errorPhoto: document.getElementById("error-photo"),

    // Modal Detail
    plantDetailModal: document.getElementById("plant-detail-modal"),
    detailStatusBadge: document.getElementById("detail-status-badge"),
    detailPlantName: document.getElementById("detail-plant-name"),
    detailPlantType: document.getElementById("detail-plant-type"),
    detailMedia: document.getElementById("detail-media"),
    detailAddedDate: document.getElementById("detail-added-date"),
    detailFrequency: document.getElementById("detail-frequency"),
    detailLastWatered: document.getElementById("detail-last-watered"),
    detailNextWater: document.getElementById("detail-next-water"),
    detailLocation: document.getElementById("detail-location"),
    detailNotes: document.getElementById("detail-notes"),
    detailEditBtn: document.getElementById("detail-edit-btn"),
    detailDeleteBtn: document.getElementById("detail-delete-btn"),
    detailWaterBtn: document.getElementById("detail-water-btn"),

    // Checkout & Analitik
    checkoutModal: document.getElementById("checkout-modal"),
    checkoutForm: document.getElementById("checkout-form"),
    checkoutPlanSelect: document.getElementById("checkout-plan-select"),
    checkoutSummaryPlan: document.getElementById("checkout-summary-plan"),
    checkoutSummaryPrice: document.getElementById("checkout-summary-price"),
    checkoutNameInput: document.getElementById("checkout-name-input"),
    checkoutPhoneInput: document.getElementById("checkout-phone-input"),
    checkoutEmailInput: document.getElementById("checkout-email-input"),
    checkoutMethodSelect: document.getElementById("checkout-method-select"),
    errorCheckoutName: document.getElementById("error-checkout-name"),
    errorCheckoutPhone: document.getElementById("error-checkout-phone"),
    errorCheckoutEmail: document.getElementById("error-checkout-email"),
    checkoutInstructionStep: document.getElementById("checkout-instruction-step"),
    instrOrderId: document.getElementById("instr-order-id"),
    instrPlanName: document.getElementById("instr-plan-name"),
    instrAmount: document.getElementById("instr-amount"),
    instrTransferBox: document.getElementById("instr-transfer-box"),
    instrQrisBox: document.getElementById("instr-qris-box"),
    paymentConfirmForm: document.getElementById("payment-confirm-form"),
    confirmSenderInput: document.getElementById("confirm-sender-input"),
    confirmAmountInput: document.getElementById("confirm-amount-input"),
    errorConfirmSender: document.getElementById("error-confirm-sender"),
    errorConfirmAmount: document.getElementById("error-confirm-amount"),
    checkoutReceivedStep: document.getElementById("checkout-received-step"),
    receivedOrderId: document.getElementById("received-order-id"),
    receivedPlanName: document.getElementById("received-plan-name"),
    analyticsVisits: document.getElementById("analytics-visits"),
    analyticsSourceHint: document.getElementById("analytics-source-hint"),
    analyticsCtaClicks: document.getElementById("analytics-cta-clicks"),
    analyticsCheckoutStarts: document.getElementById("analytics-checkout-starts"),
    analyticsPurchases: document.getElementById("analytics-purchases"),
    analyticsOrdersList: document.getElementById("analytics-orders-list"),

    // Modal Konfirmasi Hapus
    deleteConfirmModal: document.getElementById("delete-confirm-modal"),
    deleteConfirmMessage: document.getElementById("delete-confirm-message"),
    confirmDeleteBtn: document.getElementById("confirm-delete-btn"),

    // Toast
    toastContainer: document.getElementById("toast-container")
  };

  /* =========================================================
     Utilitas Tampilan & Keamanan Teks
     ========================================================= */

  function escapeHTML(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getStatusClass(status) {
    if (status === "terlambat") return "status-overdue";
    if (status === "hari-ini") return "status-today";
    return "status-upcoming";
  }

  function renderPlantMedia(plant) {
    if (plant.photo) {
      return `<img src="${escapeHTML(plant.photo)}" alt="Foto ${escapeHTML(plant.name)}" loading="lazy" />`;
    }
    return getPlantIllustrationSVG(plant.type);
  }

  function showToast(message, variant = "success") {
    const toast = document.createElement("div");
    toast.className = `toast ${variant === "warning" ? "toast-warning" : ""}`;
    toast.textContent = message;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  }

  function getGreetingByHour() {
    const hour = new Date().getHours();
    if (hour < 11) return "Selamat Pagi";
    if (hour < 15) return "Selamat Siang";
    if (hour < 18) return "Selamat Sore";
    return "Selamat Malam";
  }

  function getTipCategoryIconSVG(category) {
    switch (category) {
      case "Penyiraman":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3.5C12 3.5 6 10.4 6 14.5a6 6 0 0 0 12 0c0-4.1-6-11-6-11z" stroke-linejoin="round"/></svg>`;
      case "Sinar Matahari":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" stroke-linecap="round"/></svg>`;
      case "Tanah":
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 17h18M5 20h14M12 17V9m0 0c0-3 2.5-5 5.5-5 0 3-2.2 5-5.5 5zm0 2c0-2.5-2-4.5-5-4.5 0 2.5 2 4.5 5 4.5z" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
      default:
        return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6m-5 3h4M12 3a6 6 0 0 0-3.8 10.6c.7.6 1.2 1.4 1.3 2.4h5c.1-1 .6-1.8 1.3-2.4A6 6 0 0 0 12 3z" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    }
  }

  /* =========================================================
     Navigasi Halaman & Sidebar Mobile
     ========================================================= */

  function navigateTo(page) {
    if (!PAGE_TITLES[page]) {
      page = "beranda";
    }
    state.currentPage = page;

    dom.pageSections.forEach((section) => {
      section.classList.toggle("active", section.id === `page-${page}`);
    });

    dom.navLinks.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === page);
    });

    dom.mobileNavBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.page === page);
    });

    dom.pageTitle.textContent = PAGE_TITLES[page];
    if (window.location.hash !== `#${page}`) {
      history.replaceState(null, "", `#${page}`);
    }
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openMobileSidebar() {
    dom.sidebar.classList.add("open");
    dom.sidebarBackdrop.classList.add("open");
  }

  function closeMobileSidebar() {
    dom.sidebar.classList.remove("open");
    dom.sidebarBackdrop.classList.remove("open");
  }

  /* =========================================================
     Render Seluruh Bagian Aplikasi
     ========================================================= */

  function getPlantsWithInfo() {
    return state.plants.map((plant) => ({
      plant,
      info: getWateringInfo(plant)
    }));
  }

  function renderAll() {
    dom.todayDateLabel.textContent = formatTodayHeaderID();
    const enriched = getPlantsWithInfo();

    renderSidebarCounts(enriched);
    renderDashboard(enriched);
    renderMyPlants(enriched);
    renderSchedule(enriched);
    renderTips();
  }

  function renderSidebarCounts(enriched) {
    const total = enriched.length;
    const needWaterCount = enriched.filter(
      (item) => item.info.status === "terlambat" || item.info.status === "hari-ini"
    ).length;

    dom.navCountPlants.textContent = total;
    if (needWaterCount > 0) {
      dom.navCountDue.textContent = needWaterCount;
      dom.navCountDue.hidden = false;
      dom.mobileDueDot.hidden = false;
      dom.sidebarStatusText.textContent = `Ada ${needWaterCount} tanaman yang perlu disiram hari ini atau sudah terlambat.`;
    } else if (total > 0) {
      dom.navCountDue.hidden = true;
      dom.mobileDueDot.hidden = true;
      dom.sidebarStatusText.textContent = "Semua tanaman sudah terawat sesuai jadwal. Kerja bagus!";
    } else {
      dom.navCountDue.hidden = true;
      dom.mobileDueDot.hidden = true;
      dom.sidebarStatusText.textContent = "Belum ada tanaman tercatat. Yuk tambahkan tanaman pertamamu!";
    }
  }

  function renderDashboard(enriched) {
    const overdueItems = enriched
      .filter((item) => item.info.status === "terlambat")
      .sort((a, b) => a.info.daysRemaining - b.info.daysRemaining);

    const todayItems = enriched.filter((item) => item.info.status === "hari-ini");

    const upcomingItems = enriched
      .filter((item) => item.info.status === "mendatang")
      .sort((a, b) => a.info.daysRemaining - b.info.daysRemaining);

    const attentionItems = [...overdueItems, ...todayItems];

    // Sambutan ramah
    const greeting = getGreetingByHour();
    dom.welcomeTimeChip.textContent = `${greeting} • Sahabat PlantPal`;

    if (enriched.length === 0) {
      dom.welcomeHeading.textContent = `${greeting}! Mari Mulai Merawat Tanaman`;
      dom.welcomeMessage.textContent =
        "Tambahkan tanaman pertamamu agar PlantPal bisa membantu mengingatkan jadwal penyiramannya secara otomatis.";
    } else if (overdueItems.length > 0) {
      dom.welcomeHeading.textContent = `${greeting}! Ada Tanaman yang Menunggu Air`;
      dom.welcomeMessage.textContent =
        `Hari ini ada ${todayItems.length} tanaman dijadwalkan disiram dan ${overdueItems.length} tanaman terlambat disiram. Yuk beri mereka perhatian sebentar!`;
    } else if (todayItems.length > 0) {
      dom.welcomeHeading.textContent = `${greeting}! Waktunya Menyiram Hari Ini`;
      dom.welcomeMessage.textContent =
        `Ada ${todayItems.length} tanaman yang perlu disiram hari ini agar tetap segar dan tumbuh subur.`;
    } else {
      dom.welcomeHeading.textContent = `${greeting}! Semua Tanaman Terlihat Segar`;
      dom.welcomeMessage.textContent =
        "Belum ada tanaman yang harus disiram hari ini. Kamu bisa mengecek jadwal mendatang atau membaca tips perawatan.";
    }

    // Kartu statistik
    dom.statTotalPlants.textContent = enriched.length;
    dom.statDueToday.textContent = todayItems.length;
    dom.statOverdue.textContent = overdueItems.length;

    const nextCandidate = [...todayItems, ...upcomingItems].sort(
      (a, b) => a.info.daysRemaining - b.info.daysRemaining
    )[0];

    if (nextCandidate) {
      dom.statNextDate.textContent =
        nextCandidate.info.daysRemaining === 0
          ? "Hari Ini"
          : formatDateID(nextCandidate.info.nextWaterDate);
      dom.statNextPlant.textContent = `${nextCandidate.plant.name} (${nextCandidate.info.scheduleHint})`;
    } else if (overdueItems.length > 0) {
      dom.statNextDate.textContent = "Segera";
      dom.statNextPlant.textContent = `${overdueItems[0].plant.name} (${overdueItems[0].info.scheduleHint})`;
    } else {
      dom.statNextDate.textContent = "—";
      dom.statNextPlant.textContent = "Belum ada jadwal";
    }

    // Daftar perlu disiram hari ini & terlambat
    if (attentionItems.length === 0) {
      dom.dashboardDueList.innerHTML = `
        <div class="empty-state empty-state-compact">
          <div class="empty-state-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h4>Semua Sudah Disiram</h4>
          <p>Tidak ada tanaman yang terlambat atau perlu disiram hari ini.</p>
        </div>`;
    } else {
      dom.dashboardDueList.innerHTML = attentionItems
        .map(
          ({ plant, info }) => `
            <div class="mini-plant-item">
              <div class="mini-plant-left">
                <div class="mini-thumb">${renderPlantMedia(plant)}</div>
                <div class="mini-plant-meta">
                  <strong>${escapeHTML(plant.name)}</strong>
                  <span>${escapeHTML(info.scheduleHint)} • ${escapeHTML(plant.type)}</span>
                </div>
              </div>
              <div class="mini-plant-right">
                <span class="status-badge ${getStatusClass(info.status)}">${escapeHTML(info.shortBadgeText)}</span>
                <button class="btn btn-water btn-sm" type="button" data-action="water" data-id="${escapeHTML(plant.id)}">
                  Sudah Disiram
                </button>
              </div>
            </div>`
        )
        .join("");
    }

    // Daftar jadwal penyiraman berikutnya
    if (upcomingItems.length === 0) {
      dom.dashboardUpcomingList.innerHTML = `
        <div class="empty-state empty-state-compact">
          <div class="empty-state-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="3"/>
              <path d="M16 2v4M8 2v4M3 10h18" stroke-linecap="round"/>
            </svg>
          </div>
          <h4>Belum Ada Jadwal Mendatang</h4>
          <p>Tanaman yang baru disiram atau dijadwalkan untuk beberapa hari ke depan akan tampil di sini.</p>
        </div>`;
    } else {
      dom.dashboardUpcomingList.innerHTML = upcomingItems
        .slice(0, 4)
        .map(
          ({ plant, info }) => `
            <div class="mini-plant-item">
              <div class="mini-plant-left">
                <div class="mini-thumb">${renderPlantMedia(plant)}</div>
                <div class="mini-plant-meta">
                  <strong>${escapeHTML(plant.name)}</strong>
                  <span>${formatDateID(info.nextWaterDate)} (${escapeHTML(info.scheduleHint)})</span>
                </div>
              </div>
              <div class="mini-plant-right">
                <button class="btn btn-outline btn-sm" type="button" data-action="detail" data-id="${escapeHTML(plant.id)}">
                  Detail
                </button>
              </div>
            </div>`
        )
        .join("");
    }

    // Sorotan tips di beranda (berganti berdasarkan tanggal hari ini)
    const dayIndex = new Date().getDate() % PLANT_CARE_TIPS.length;
    const tip = PLANT_CARE_TIPS[dayIndex];
    dom.dashboardTipPreview.innerHTML = `
      <div class="tip-banner-content">
        <span class="tip-banner-cat">${escapeHTML(tip.category)}</span>
        <strong>${escapeHTML(tip.title)}</strong>
        <p>${escapeHTML(tip.summary)}</p>
      </div>
      <button class="btn btn-soft btn-sm" type="button" data-goto="tips">
        Pelajari Tips
      </button>`;
  }

  function renderMyPlants(enriched) {
    const query = state.plantSearch.trim().toLowerCase();
    const filtered = enriched.filter(({ plant, info }) => {
      const matchQuery =
        !query ||
        plant.name.toLowerCase().includes(query) ||
        plant.type.toLowerCase().includes(query);
      const matchType =
        state.plantTypeFilter === "semua" || plant.type === state.plantTypeFilter;
      const matchStatus =
        state.plantStatusFilter === "semua" || info.status === state.plantStatusFilter;
      return matchQuery && matchType && matchStatus;
    });

    filtered.sort((a, b) => {
      if (state.plantSortFilter === "nama-asc") {
        return a.plant.name.localeCompare(b.plant.name, "id");
      }
      if (state.plantSortFilter === "nama-desc") {
        return b.plant.name.localeCompare(a.plant.name, "id");
      }
      if (state.plantSortFilter === "terbaru") {
        return diffDaysISO(a.plant.addedDate, b.plant.addedDate);
      }
      return a.info.daysRemaining - b.info.daysRemaining;
    });

    if (filtered.length === 0) {
      const isEmptyAll = enriched.length === 0;
      dom.plantsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <div class="empty-state-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 21v-9m0 0c0-4.5 3.5-7.5 8-7.5 0 4.5-3.2 7.5-8 7.5zm0 3c0-4-3-7-7.5-7 0 4.2 3 7 7.5 7z" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h4>${isEmptyAll ? "Belum Ada Tanaman Tersimpan" : "Tanaman Tidak Ditemukan"}</h4>
          <p>${
            isEmptyAll
              ? "Yuk tambahkan tanaman pertamamu agar mudah dipantau penyiramannya."
              : "Coba ubah kata kunci pencarian atau filter jenis dan status tanaman."
          }</p>
          ${
            isEmptyAll
              ? `<button class="btn btn-primary" type="button" data-action="open-add">+ Tambah Tanaman</button>`
              : `<button class="btn btn-outline" type="button" data-action="reset-plant-filters">Reset Filter</button>`
          }
        </div>`;
      return;
    }

    dom.plantsGrid.innerHTML = filtered
      .map(
        ({ plant, info }) => `
          <article class="plant-card">
            <div class="plant-card-media" data-action="detail" data-id="${escapeHTML(plant.id)}" title="Klik untuk melihat detail">
              ${renderPlantMedia(plant)}
              <div class="plant-card-badge-wrap">
                <span class="status-badge ${getStatusClass(info.status)}">${escapeHTML(info.shortBadgeText)}</span>
              </div>
            </div>

            <div class="plant-card-body">
              <div class="plant-card-title-row">
                <h3>${escapeHTML(plant.name)}</h3>
                <span class="plant-type-tag">${escapeHTML(plant.type)}</span>
              </div>

              <div class="plant-meta-list">
                <div class="plant-meta-row">
                  <span>Frekuensi siram</span>
                  <strong>Setiap ${Number(plant.wateringFrequency)} hari</strong>
                </div>
                <div class="plant-meta-row">
                  <span>Terakhir disiram</span>
                  <strong>${formatDateID(plant.lastWateredDate)}</strong>
                </div>
                <div class="plant-meta-row">
                  <span>Jadwal berikutnya</span>
                  <strong>${formatDateID(info.nextWaterDate)}</strong>
                </div>
                <div class="plant-meta-row">
                  <span>Ditambahkan</span>
                  <strong>${formatDateID(plant.addedDate)}</strong>
                </div>
              </div>

              <div class="plant-card-actions">
                <button class="btn btn-soft btn-sm btn-detail" type="button" data-action="detail" data-id="${escapeHTML(plant.id)}">
                  Detail
                </button>
                <button class="btn btn-outline btn-sm" type="button" data-action="edit" data-id="${escapeHTML(plant.id)}">
                  Edit
                </button>
                <button class="btn btn-danger-soft btn-sm" type="button" data-action="delete" data-id="${escapeHTML(plant.id)}">
                  Hapus
                </button>
              </div>
            </div>
          </article>`
      )
      .join("");
  }

  function renderSchedule(enriched) {
    const overdueCount = enriched.filter((i) => i.info.status === "terlambat").length;
    const todayCount = enriched.filter((i) => i.info.status === "hari-ini").length;
    const upcomingCount = enriched.filter((i) => i.info.status === "mendatang").length;

    dom.tabCountAll.textContent = enriched.length;
    dom.tabCountOverdue.textContent = overdueCount;
    dom.tabCountToday.textContent = todayCount;
    dom.tabCountUpcoming.textContent = upcomingCount;

    dom.scheduleTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.scheduleFilter === state.scheduleFilter);
    });

    const sorted = [...enriched].sort((a, b) => a.info.daysRemaining - b.info.daysRemaining);
    const filtered = sorted.filter((item) => {
      const matchStatus =
        state.scheduleFilter === "semua" || item.info.status === state.scheduleFilter;
      const matchType =
        state.scheduleTypeFilter === "semua" || item.plant.type === state.scheduleTypeFilter;
      return matchStatus && matchType;
    });

    if (filtered.length === 0) {
      dom.scheduleList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 3.5C12 3.5 6 10.4 6 14.5a6 6 0 0 0 12 0c0-4.1-6-11-6-11z" stroke-linejoin="round"/>
            </svg>
          </div>
          <h4>Tidak Ada Jadwal di Kategori Ini</h4>
          <p>${
            enriched.length === 0
              ? "Tambahkan tanaman terlebih dahulu untuk melihat jadwal penyiraman otomatis."
              : "Semua tanaman pada kategori filter ini sudah tertangani dengan baik."
          }</p>
        </div>`;
      return;
    }

    dom.scheduleList.innerHTML = filtered
      .map(({ plant, info }) => {
        const cardBorderClass =
          info.status === "terlambat"
            ? "schedule-card-overdue"
            : info.status === "hari-ini"
            ? "schedule-card-today"
            : "schedule-card-upcoming";

        return `
          <article class="schedule-card ${cardBorderClass}">
            <div class="schedule-left">
              <div class="schedule-thumb">${renderPlantMedia(plant)}</div>
              <div class="schedule-info">
                <div class="schedule-title-row">
                  <h3>${escapeHTML(plant.name)}</h3>
                  <span class="status-badge ${getStatusClass(info.status)}">${escapeHTML(info.statusLabel)}</span>
                </div>
                <div class="schedule-dates">
                  <span>Terakhir disiram: <strong>${formatDateID(plant.lastWateredDate)}</strong></span>
                  <span>Jadwal berikutnya: <strong>${formatDateID(info.nextWaterDate)}</strong> (${escapeHTML(info.scheduleHint)})</span>
                </div>
              </div>
            </div>

            <div class="schedule-controls">
              <div class="frequency-editor" aria-label="Atur frekuensi penyiraman">
                <label>Frekuensi:</label>
                <button
                  class="freq-step-btn"
                  type="button"
                  data-action="freq-down"
                  data-id="${escapeHTML(plant.id)}"
                  aria-label="Kurangi frekuensi hari"
                >
                  −
                </button>
                <span class="freq-value">${Number(plant.wateringFrequency)} hari</span>
                <button
                  class="freq-step-btn"
                  type="button"
                  data-action="freq-up"
                  data-id="${escapeHTML(plant.id)}"
                  aria-label="Tambah frekuensi hari"
                >
                  +
                </button>
              </div>

              <button
                class="btn btn-water"
                type="button"
                data-action="water"
                data-id="${escapeHTML(plant.id)}"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2">
                  <path d="M20 6L9 17l-5-5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <span>Sudah Disiram</span>
              </button>
            </div>
          </article>`;
      })
      .join("");
  }

  function renderTips() {
    const query = state.tipsSearch.trim().toLowerCase();

    if (dom.tipsCategorySelect) {
      dom.tipsCategorySelect.value = state.tipsCategory;
    }
    dom.tipCategoryTabs.forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.tipCategory === state.tipsCategory);
    });

    const filteredTips = PLANT_CARE_TIPS.filter((tip) => {
      const matchCategory =
        state.tipsCategory === "semua" || tip.category === state.tipsCategory;
      const matchQuery =
        !query ||
        tip.title.toLowerCase().includes(query) ||
        tip.summary.toLowerCase().includes(query) ||
        tip.category.toLowerCase().includes(query);
      return matchCategory && matchQuery;
    });

    if (filteredTips.length === 0) {
      dom.tipsGrid.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <h4>Tips Tidak Ditemukan</h4>
          <p>Coba gunakan kata kunci lain seperti "air", "cahaya", "pot", atau "daun".</p>
        </div>`;
      return;
    }

    dom.tipsGrid.innerHTML = filteredTips
      .map(
        (tip) => `
          <article class="tip-card">
            <div class="tip-card-top">
              <div class="tip-icon-box">${getTipCategoryIconSVG(tip.category)}</div>
              <span class="tip-category-pill">${escapeHTML(tip.category)}</span>
            </div>
            <h3>${escapeHTML(tip.title)}</h3>
            <p class="tip-summary">${escapeHTML(tip.summary)}</p>
            <div class="tip-points">
              <p class="tip-point-do"><strong>Lakukan:</strong> ${escapeHTML(tip.doText)}</p>
              <p class="tip-point-avoid"><strong>Hindari:</strong> ${escapeHTML(tip.avoidText)}</p>
            </div>
          </article>`
      )
      .join("");
  }

  /* =========================================================
     Aksi CRUD & Penyiraman Tanaman
     ========================================================= */

  function findPlantById(id) {
    return state.plants.find((plant) => plant.id === id) || null;
  }

  function markPlantAsWatered(id) {
    const plant = findPlantById(id);
    if (!plant) return;

    const today = getTodayISO();
    const alreadyToday = plant.lastWateredDate === today;
    plant.lastWateredDate = today;

    savePlants(state.plants);
    renderAll();

    // Perbarui modal detail jika sedang terbuka untuk tanaman ini
    if (!dom.plantDetailModal.hidden && state.detailPlantId === id) {
      openDetailModal(id);
    }

    const updatedInfo = getWateringInfo(plant);
    if (alreadyToday) {
      showToast(
        `${plant.name} sudah dicatat disiram hari ini. Jadwal berikutnya: ${formatDateID(updatedInfo.nextWaterDate)}.`
      );
    } else {
      showToast(
        `${plant.name} ditandai sudah disiram! Jadwal berikutnya: ${formatDateID(updatedInfo.nextWaterDate)}.`
      );
    }
  }

  function adjustPlantFrequency(id, delta) {
    const plant = findPlantById(id);
    if (!plant) return;

    const nextFrequency = Math.min(90, Math.max(1, Number(plant.wateringFrequency) + delta));
    if (nextFrequency === Number(plant.wateringFrequency)) return;

    plant.wateringFrequency = nextFrequency;
    savePlants(state.plants);
    renderAll();

    const updatedInfo = getWateringInfo(plant);
    showToast(
      `Frekuensi ${plant.name} diubah menjadi setiap ${nextFrequency} hari (berikutnya: ${formatDateID(updatedInfo.nextWaterDate)}).`
    );
  }

  /* =========================================================
     Modal Tambah / Edit Tanaman + Validasi Form
     ========================================================= */

  function clearFormErrors() {
    [
      [dom.plantNameInput, dom.errorName],
      [dom.plantTypeInput, dom.errorType],
      [dom.plantFrequencyInput, dom.errorFrequency],
      [dom.plantAddedInput, dom.errorAdded],
      [dom.plantWateredInput, dom.errorWatered]
    ].forEach(([input, errorEl]) => {
      input.classList.remove("input-invalid");
      errorEl.textContent = "";
    });
    dom.errorPhoto.textContent = "";
  }

  function updatePhotoPreview(photoData) {
    state.pendingPhotoData = photoData || "";
    if (state.pendingPhotoData) {
      dom.photoPreviewImg.src = state.pendingPhotoData;
      dom.photoPreviewImg.hidden = false;
      dom.photoPreviewPlaceholder.hidden = true;
      dom.removePhotoBtn.hidden = false;
    } else {
      dom.photoPreviewImg.src = "";
      dom.photoPreviewImg.hidden = true;
      dom.photoPreviewPlaceholder.hidden = false;
      dom.removePhotoBtn.hidden = true;
    }
  }

  function openPlantFormModal(plantId = null) {
    clearFormErrors();
    dom.plantPhotoInput.value = "";
    const today = getTodayISO();

    if (plantId) {
      const plant = findPlantById(plantId);
      if (!plant) return;
      state.editingPlantId = plant.id;
      dom.plantFormTitle.textContent = "Edit Data Tanaman";
      dom.plantFormSubtitle.textContent = "Perbarui informasi atau jadwal penyiraman tanaman Anda.";
      dom.submitFormBtn.textContent = "Simpan Perubahan";

      dom.plantIdInput.value = plant.id;
      dom.plantNameInput.value = plant.name;
      dom.plantTypeInput.value = plant.type;
      dom.plantFrequencyInput.value = plant.wateringFrequency;
      if (dom.plantLocationInput) {
        dom.plantLocationInput.value = plant.location || "";
      }
      dom.plantAddedInput.value = plant.addedDate;
      dom.plantWateredInput.value = plant.lastWateredDate;
      dom.plantNotesInput.value = plant.notes || "";
      updatePhotoPreview(plant.photo || "");
    } else {
      state.editingPlantId = null;
      dom.plantFormTitle.textContent = "Tambah Tanaman Baru";
      dom.plantFormSubtitle.textContent =
        "Lengkapi informasi tanaman agar jadwal penyiraman terhitung otomatis.";
      dom.submitFormBtn.textContent = "Simpan Tanaman";

      dom.plantForm.reset();
      dom.plantIdInput.value = "";
      dom.plantFrequencyInput.value = "3";
      if (dom.plantLocationInput) {
        dom.plantLocationInput.value = "";
      }
      dom.plantAddedInput.value = today;
      dom.plantWateredInput.value = today;
      updatePhotoPreview("");
    }

    dom.plantAddedInput.max = today;
    dom.plantWateredInput.max = today;
    dom.plantFormModal.hidden = false;
    dom.plantNameInput.focus();
  }

  function closePlantFormModal() {
    dom.plantFormModal.hidden = true;
    state.editingPlantId = null;
  }

  function validatePlantForm() {
    clearFormErrors();
    let isValid = true;
    const today = getTodayISO();

    const name = dom.plantNameInput.value.trim();
    const type = dom.plantTypeInput.value.trim();
    const frequencyRaw = dom.plantFrequencyInput.value.trim();
    const frequency = Number(frequencyRaw);
    const addedDate = dom.plantAddedInput.value;
    const lastWateredDate = dom.plantWateredInput.value;

    if (!name || name.length < 2) {
      dom.plantNameInput.classList.add("input-invalid");
      dom.errorName.textContent = "Nama tanaman wajib diisi (minimal 2 karakter).";
      isValid = false;
    }

    if (!type) {
      dom.plantTypeInput.classList.add("input-invalid");
      dom.errorType.textContent = "Silakan pilih jenis tanaman terlebih dahulu.";
      isValid = false;
    }

    if (!frequencyRaw || !Number.isInteger(frequency) || frequency < 1 || frequency > 90) {
      dom.plantFrequencyInput.classList.add("input-invalid");
      dom.errorFrequency.textContent = "Masukkan angka bulat antara 1 sampai 90 hari.";
      isValid = false;
    }

    if (!addedDate) {
      dom.plantAddedInput.classList.add("input-invalid");
      dom.errorAdded.textContent = "Tanggal ditambahkan wajib diisi.";
      isValid = false;
    } else if (diffDaysISO(today, addedDate) > 0) {
      dom.plantAddedInput.classList.add("input-invalid");
      dom.errorAdded.textContent = "Tanggal ditambahkan tidak boleh melebihi hari ini.";
      isValid = false;
    }

    if (!lastWateredDate) {
      dom.plantWateredInput.classList.add("input-invalid");
      dom.errorWatered.textContent = "Tanggal terakhir disiram wajib diisi.";
      isValid = false;
    } else if (diffDaysISO(today, lastWateredDate) > 0) {
      dom.plantWateredInput.classList.add("input-invalid");
      dom.errorWatered.textContent = "Tanggal terakhir disiram tidak boleh di masa depan.";
      isValid = false;
    }

    return isValid;
  }

  function handlePlantFormSubmit(event) {
    event.preventDefault();
    if (!validatePlantForm()) {
      showToast("Mohon periksa kembali data formulir yang masih kurang tepat.", "warning");
      return;
    }

    const payload = {
      name: dom.plantNameInput.value.trim(),
      type: dom.plantTypeInput.value,
      wateringFrequency: Number(dom.plantFrequencyInput.value),
      location: dom.plantLocationInput ? dom.plantLocationInput.value : "",
      addedDate: dom.plantAddedInput.value,
      lastWateredDate: dom.plantWateredInput.value,
      photo: state.pendingPhotoData,
      notes: dom.plantNotesInput.value.trim()
    };

    if (state.editingPlantId) {
      const target = findPlantById(state.editingPlantId);
      if (target) {
        Object.assign(target, payload);
        if (!savePlants(state.plants)) {
          showToast("Gagal menyimpan perubahan. Coba gunakan foto berukuran lebih kecil.", "warning");
          return;
        }
        showToast(`Data tanaman "${target.name}" berhasil diperbarui.`);
      }
    } else {
      const newPlant = {
        id: `plt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        ...payload
      };
      state.plants.unshift(newPlant);
      if (!savePlants(state.plants)) {
        state.plants.shift();
        showToast("Penyimpanan browser penuh. Coba hapus foto atau gunakan ukuran lebih kecil.", "warning");
        return;
      }
      showToast(`Tanaman "${newPlant.name}" berhasil ditambahkan!`);
    }

    closePlantFormModal();
    renderAll();
  }

  /* =========================================================
     Modal Detail & Konfirmasi Hapus
     ========================================================= */

  function openDetailModal(plantId) {
    const plant = findPlantById(plantId);
    if (!plant) return;

    state.detailPlantId = plant.id;
    const info = getWateringInfo(plant);

    dom.detailStatusBadge.className = `status-badge ${getStatusClass(info.status)}`;
    dom.detailStatusBadge.textContent = info.statusLabel;
    dom.detailPlantName.textContent = plant.name;
    dom.detailPlantType.textContent = plant.type;
    dom.detailMedia.innerHTML = renderPlantMedia(plant);
    dom.detailAddedDate.textContent = formatDateID(plant.addedDate);
    dom.detailFrequency.textContent = `Setiap ${Number(plant.wateringFrequency)} hari sekali`;
    dom.detailLastWatered.textContent = formatDateID(plant.lastWateredDate);
    dom.detailNextWater.textContent = `${formatDateID(info.nextWaterDate)} (${info.scheduleHint})`;
    if (dom.detailLocation) {
      dom.detailLocation.textContent = plant.location || "Belum ditentukan";
    }
    dom.detailNotes.textContent =
      plant.notes || "Belum ada catatan perawatan khusus untuk tanaman ini.";

    dom.plantDetailModal.hidden = false;
  }

  function closeDetailModal() {
    dom.plantDetailModal.hidden = true;
    state.detailPlantId = null;
  }

  function openDeleteConfirmModal(plantId) {
    const plant = findPlantById(plantId);
    if (!plant) return;

    state.deletingPlantId = plant.id;
    dom.deleteConfirmMessage.textContent = `Apakah Anda yakin ingin menghapus "${plant.name}"? Data tanaman dan jadwal penyiramannya akan dihapus permanen.`;
    dom.deleteConfirmModal.hidden = false;
  }

  function closeDeleteConfirmModal() {
    dom.deleteConfirmModal.hidden = true;
    state.deletingPlantId = null;
  }

  function confirmDeletePlant() {
    if (!state.deletingPlantId) return;
    const target = findPlantById(state.deletingPlantId);
    if (!target) {
      closeDeleteConfirmModal();
      return;
    }

    const removedName = target.name;
    state.plants = state.plants.filter((plant) => plant.id !== state.deletingPlantId);
    savePlants(state.plants);

    if (state.detailPlantId === state.deletingPlantId) {
      closeDetailModal();
    }
    closeDeleteConfirmModal();
    renderAll();
    showToast(`Tanaman "${removedName}" telah dihapus.`);
  }

  /* =========================================================
     Event Listeners
     ========================================================= */

  function bindEvents() {
    // Navigasi Sidebar & Bottom Nav
    dom.navLinks.forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.page));
    });
    dom.mobileNavBtns.forEach((btn) => {
      btn.addEventListener("click", () => navigateTo(btn.dataset.page));
    });

    // Brand ke Beranda
    document.querySelector('[data-nav="beranda"]').addEventListener("click", (e) => {
      e.preventDefault();
      navigateTo("beranda");
    });

    // Sidebar mobile toggle
    dom.openSidebarBtn.addEventListener("click", openMobileSidebar);
    dom.closeSidebarBtn.addEventListener("click", closeMobileSidebar);
    dom.sidebarBackdrop.addEventListener("click", closeMobileSidebar);

    // Tombol-tombol Tambah Tanaman
    ["sidebar-add-btn", "topbar-add-btn", "welcome-add-plant-btn", "my-plants-add-btn"].forEach(
      (btnId) => {
        const el = document.getElementById(btnId);
        if (el) {
          el.addEventListener("click", () => {
            closeMobileSidebar();
            openPlantFormModal();
          });
        }
      }
    );

    // Tombol Beranda ke Jadwal
    document.getElementById("sidebar-go-schedule").addEventListener("click", () => {
      navigateTo("jadwal");
    });
    document.getElementById("welcome-check-schedule-btn").addEventListener("click", () => {
      navigateTo("jadwal");
    });

    // Delegasi tombol shortcut [data-goto]
    document.body.addEventListener("click", (event) => {
      const gotoBtn = event.target.closest("[data-goto]");
      if (gotoBtn) {
        navigateTo(gotoBtn.dataset.goto);
        return;
      }

      const actionEl = event.target.closest("[data-action]");
      if (!actionEl) return;

      const action = actionEl.dataset.action;
      const id = actionEl.dataset.id;

      if (action === "water") {
        markPlantAsWatered(id);
      } else if (action === "detail") {
        openDetailModal(id);
      } else if (action === "edit") {
        openPlantFormModal(id);
      } else if (action === "delete") {
        openDeleteConfirmModal(id);
      } else if (action === "freq-down") {
        adjustPlantFrequency(id, -1);
      } else if (action === "freq-up") {
        adjustPlantFrequency(id, 1);
      } else if (action === "open-add") {
        openPlantFormModal();
      } else if (action === "reset-plant-filters") {
        state.plantSearch = "";
        state.plantTypeFilter = "semua";
        state.plantStatusFilter = "semua";
        state.plantSortFilter = "jadwal";
        dom.plantSearchInput.value = "";
        dom.plantTypeFilter.value = "semua";
        dom.plantStatusFilter.value = "semua";
        if (dom.plantSortFilter) dom.plantSortFilter.value = "jadwal";
        renderMyPlants(getPlantsWithInfo());
      } else if (action === "select-plan") {
        const planId = actionEl.dataset.plan || "pro-bulanan";
        recordCtaClick(`pilih_paket_${planId}`);
        openCheckoutModal(planId);
      }
    });

    // Pencarian & Filter Halaman Tanaman Saya
    dom.plantSearchInput.addEventListener("input", (e) => {
      state.plantSearch = e.target.value;
      renderMyPlants(getPlantsWithInfo());
    });
    dom.plantTypeFilter.addEventListener("change", (e) => {
      state.plantTypeFilter = e.target.value;
      renderMyPlants(getPlantsWithInfo());
    });
    dom.plantStatusFilter.addEventListener("change", (e) => {
      state.plantStatusFilter = e.target.value;
      renderMyPlants(getPlantsWithInfo());
    });
    if (dom.plantSortFilter) {
      dom.plantSortFilter.addEventListener("change", (e) => {
        state.plantSortFilter = e.target.value;
        renderMyPlants(getPlantsWithInfo());
      });
    }

    // Filter Tab & Dropdown Jadwal Penyiraman
    dom.scheduleTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.scheduleFilter = tab.dataset.scheduleFilter;
        renderSchedule(getPlantsWithInfo());
      });
    });
    if (dom.scheduleTypeFilter) {
      dom.scheduleTypeFilter.addEventListener("change", (e) => {
        state.scheduleTypeFilter = e.target.value;
        renderSchedule(getPlantsWithInfo());
      });
    }

    // Pencarian & Filter Tips
    dom.tipsSearchInput.addEventListener("input", (e) => {
      state.tipsSearch = e.target.value;
      renderTips();
    });
    if (dom.tipsCategorySelect) {
      dom.tipsCategorySelect.addEventListener("change", (e) => {
        state.tipsCategory = e.target.value;
        renderTips();
      });
    }
    dom.tipCategoryTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        state.tipsCategory = tab.dataset.tipCategory;
        renderTips();
      });
    });

    // Form Tambah / Edit Tanaman
    dom.plantForm.addEventListener("submit", handlePlantFormSubmit);
    document.getElementById("close-form-modal").addEventListener("click", closePlantFormModal);
    document.getElementById("cancel-form-btn").addEventListener("click", closePlantFormModal);

    dom.plantPhotoInput.addEventListener("change", async (e) => {
      const file = e.target.files[0];
      dom.errorPhoto.textContent = "";
      if (!file) return;

      try {
        const compressedDataUrl = await readAndResizePhoto(file);
        updatePhotoPreview(compressedDataUrl);
      } catch (err) {
        dom.errorPhoto.textContent = err.message;
        dom.plantPhotoInput.value = "";
      }
    });

    dom.removePhotoBtn.addEventListener("click", () => {
      dom.plantPhotoInput.value = "";
      updatePhotoPreview("");
    });

    // Modal Detail
    document.getElementById("close-detail-modal").addEventListener("click", closeDetailModal);
    dom.detailWaterBtn.addEventListener("click", () => {
      if (state.detailPlantId) markPlantAsWatered(state.detailPlantId);
    });
    dom.detailEditBtn.addEventListener("click", () => {
      const targetId = state.detailPlantId;
      closeDetailModal();
      if (targetId) openPlantFormModal(targetId);
    });
    dom.detailDeleteBtn.addEventListener("click", () => {
      const targetId = state.detailPlantId;
      if (targetId) openDeleteConfirmModal(targetId);
    });

    // Modal Konfirmasi Hapus
    document.getElementById("close-delete-modal").addEventListener("click", closeDeleteConfirmModal);
    document.getElementById("cancel-delete-btn").addEventListener("click", closeDeleteConfirmModal);
    dom.confirmDeleteBtn.addEventListener("click", confirmDeletePlant);

    // Tutup modal saat klik area backdrop atau tekan tombol Escape
    [dom.plantFormModal, dom.plantDetailModal, dom.deleteConfirmModal, dom.checkoutModal].forEach((overlay) => {
      if (!overlay) return;
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
          overlay.hidden = true;
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeMobileSidebar();
        closePlantFormModal();
        closeDetailModal();
        closeDeleteConfirmModal();
        closeCheckoutModal();
      }
    });

    // Checkout & Analitik
    if (dom.checkoutPlanSelect) {
      dom.checkoutPlanSelect.addEventListener("change", updateCheckoutSummary);
    }
    if (dom.checkoutForm) {
      dom.checkoutForm.addEventListener("submit", handleCheckoutFormSubmit);
    }
    if (dom.paymentConfirmForm) {
      dom.paymentConfirmForm.addEventListener("submit", handlePaymentConfirmSubmit);
    }
    const closeCheckoutBtn = document.getElementById("close-checkout-modal");
    const cancelCheckoutBtn = document.getElementById("cancel-checkout-btn");
    const backToCheckoutBtn = document.getElementById("back-to-checkout-btn");
    const confirmViaWaBtn = document.getElementById("confirm-via-wa-btn");
    const closeReceivedBtn = document.getElementById("close-received-btn");
    const resetAnalyticsBtn = document.getElementById("reset-analytics-btn");

    if (closeCheckoutBtn) closeCheckoutBtn.addEventListener("click", closeCheckoutModal);
    if (cancelCheckoutBtn) cancelCheckoutBtn.addEventListener("click", closeCheckoutModal);
    if (closeReceivedBtn) closeReceivedBtn.addEventListener("click", closeCheckoutModal);
    if (backToCheckoutBtn) {
      backToCheckoutBtn.addEventListener("click", () => {
        dom.checkoutInstructionStep.hidden = true;
        dom.checkoutForm.hidden = false;
      });
    }
    if (confirmViaWaBtn) {
      confirmViaWaBtn.addEventListener("click", handleConfirmViaWhatsApp);
    }
    if (resetAnalyticsBtn) {
      resetAnalyticsBtn.addEventListener("click", () => {
        const fresh = { visits: 1, ctaClicks: 0, checkoutStarts: 0, purchases: 0, lastSource: getTrafficSource(), orders: [] };
        saveAnalytics(fresh);
        renderAnalytics();
        showToast("Data analitik kunjungan berhasil direset.");
      });
    }

    // Terapkan pembatasan karakter huruf-saja & angka-saja pada input/query
    document.querySelectorAll("[data-input-mode]").forEach((inputEl) => {
      bindInputFilter(inputEl, inputEl.dataset.inputMode);
    });
  }

  /* =========================================================
     Pembatasan Input: Huruf Saja & Angka Saja
     ========================================================= */

  let lastInputWarnTime = 0;

  function sanitizeByMode(value, mode) {
    if (mode === "alpha") {
      return value.replace(/[^a-zA-Z\s]/g, "");
    }
    if (mode === "numeric") {
      return value.replace(/[^0-9]/g, "");
    }
    return value;
  }

  function warnBlockedInput(mode) {
    const now = Date.now();
    if (now - lastInputWarnTime < 1800) return;
    lastInputWarnTime = now;
    showToast(
      mode === "alpha"
        ? "Kolom ini hanya menerima huruf dan spasi."
        : "Kolom ini hanya menerima angka (0–9).",
      "warning"
    );
  }

  function bindInputFilter(inputEl, mode) {
    if (!inputEl || (mode !== "alpha" && mode !== "numeric")) return;

    inputEl.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const allowedControlKeys = [
        "Backspace",
        "Delete",
        "Tab",
        "Escape",
        "Enter",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Home",
        "End"
      ];
      if (allowedControlKeys.includes(e.key)) return;

      const isValidChar =
        mode === "alpha" ? /^[a-zA-Z\s]$/.test(e.key) : /^[0-9]$/.test(e.key);

      if (!isValidChar) {
        e.preventDefault();
        warnBlockedInput(mode);
      }
    });

    inputEl.addEventListener("input", () => {
      const cleaned = sanitizeByMode(inputEl.value, mode);
      if (inputEl.value !== cleaned) {
        inputEl.value = cleaned;
        warnBlockedInput(mode);
      }
    });
  }

  /* =========================================================
     Analitik Kunjungan, Klik, & Pembelian (LocalStorage)
     ========================================================= */

  function getTrafficSource() {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get("utm_source");
    if (utmSource) return utmSource;
    if (document.referrer) {
      try {
        return new URL(document.referrer).hostname;
      } catch (e) {
        return "referral";
      }
    }
    return "langsung";
  }

  function loadAnalytics() {
    try {
      const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          visits: Number(parsed.visits) || 0,
          ctaClicks: Number(parsed.ctaClicks) || 0,
          checkoutStarts: Number(parsed.checkoutStarts) || 0,
          purchases: Number(parsed.purchases) || 0,
          lastSource: parsed.lastSource || "langsung",
          orders: Array.isArray(parsed.orders) ? parsed.orders : []
        };
      }
    } catch (err) {
      // Abaikan error penyimpanan
    }
    return {
      visits: 0,
      ctaClicks: 0,
      checkoutStarts: 0,
      purchases: 0,
      lastSource: getTrafficSource(),
      orders: []
    };
  }

  function saveAnalytics(data) {
    try {
      localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      // Abaikan error penyimpanan
    }
  }

  function recordVisit() {
    const data = loadAnalytics();
    data.visits += 1;
    data.lastSource = getTrafficSource();
    saveAnalytics(data);
  }

  function recordCtaClick() {
    const data = loadAnalytics();
    data.ctaClicks += 1;
    saveAnalytics(data);
    renderAnalytics();
  }

  function recordCheckoutStart() {
    const data = loadAnalytics();
    data.checkoutStarts += 1;
    saveAnalytics(data);
    renderAnalytics();
  }

  function recordPurchase(order) {
    const data = loadAnalytics();
    data.purchases += 1;
    data.orders.unshift(order);
    if (data.orders.length > 10) data.orders = data.orders.slice(0, 10);
    saveAnalytics(data);
    renderAnalytics();
  }

  function renderAnalytics() {
    if (!dom.analyticsVisits) return;
    const data = loadAnalytics();
    dom.analyticsVisits.textContent = data.visits;
    dom.analyticsSourceHint.textContent = `Sumber terakhir: ${data.lastSource}`;
    dom.analyticsCtaClicks.textContent = data.ctaClicks;
    dom.analyticsCheckoutStarts.textContent = data.checkoutStarts;
    dom.analyticsPurchases.textContent = data.purchases;

    if (!dom.analyticsOrdersList) return;
    if (data.orders.length === 0) {
      dom.analyticsOrdersList.innerHTML =
        '<p class="analytics-empty">Belum ada pesanan demo yang tercatat.</p>';
      return;
    }

    dom.analyticsOrdersList.innerHTML = data.orders
      .map(
        (order) => `
        <div class="analytics-order-item">
          <div>
            <strong>${escapeHTML(order.orderId)} — ${escapeHTML(order.planName)}</strong>
            <small>${escapeHTML(order.buyerName)} (${escapeHTML(order.methodLabel)})</small>
          </div>
          <span class="order-status-pill">${escapeHTML(order.status)}</span>
        </div>`
      )
      .join("");
  }

  /* =========================================================
     Checkout Manual di Dalam Website (Opsi 2 - Mode Demo)
     ========================================================= */

  function formatRupiah(amount) {
    return `Rp ${Number(amount || 0).toLocaleString("id-ID")}`;
  }

  function updateCheckoutSummary() {
    if (!dom.checkoutPlanSelect) return;
    const plan = SAAS_PLANS[dom.checkoutPlanSelect.value] || SAAS_PLANS["pro-bulanan"];
    dom.checkoutSummaryPlan.textContent = plan.name;
    dom.checkoutSummaryPrice.textContent = plan.priceLabel;
  }

  function clearCheckoutErrors() {
    [
      [dom.checkoutNameInput, dom.errorCheckoutName],
      [dom.checkoutPhoneInput, dom.errorCheckoutPhone],
      [dom.checkoutEmailInput, dom.errorCheckoutEmail],
      [dom.confirmSenderInput, dom.errorConfirmSender],
      [dom.confirmAmountInput, dom.errorConfirmAmount]
    ].forEach(([input, errorEl]) => {
      if (input) input.classList.remove("input-invalid");
      if (errorEl) errorEl.textContent = "";
    });
  }

  function openCheckoutModal(planId = "pro-bulanan") {
    if (!dom.checkoutModal) return;
    clearCheckoutErrors();
    dom.checkoutForm.reset();
    dom.paymentConfirmForm.reset();
    dom.checkoutPlanSelect.value = SAAS_PLANS[planId] ? planId : "pro-bulanan";
    updateCheckoutSummary();

    dom.checkoutForm.hidden = false;
    dom.checkoutInstructionStep.hidden = true;
    dom.checkoutReceivedStep.hidden = true;
    dom.checkoutModal.hidden = false;
    recordCheckoutStart();
    dom.checkoutNameInput.focus();
  }

  function closeCheckoutModal() {
    if (!dom.checkoutModal) return;
    dom.checkoutModal.hidden = true;
  }

  function handleCheckoutFormSubmit(event) {
    event.preventDefault();
    clearCheckoutErrors();

    const name = dom.checkoutNameInput.value.trim();
    const phone = dom.checkoutPhoneInput.value.trim();
    const email = dom.checkoutEmailInput.value.trim();
    const method = dom.checkoutMethodSelect.value;
    const plan = SAAS_PLANS[dom.checkoutPlanSelect.value] || SAAS_PLANS["pro-bulanan"];

    let isValid = true;
    if (!name || name.length < 2) {
      dom.checkoutNameInput.classList.add("input-invalid");
      dom.errorCheckoutName.textContent = "Nama lengkap wajib diisi (hanya huruf).";
      isValid = false;
    }
    if (!phone || phone.length < 9) {
      dom.checkoutPhoneInput.classList.add("input-invalid");
      dom.errorCheckoutPhone.textContent = "Nomor WhatsApp wajib diisi minimal 9 digit angka.";
      isValid = false;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      dom.checkoutEmailInput.classList.add("input-invalid");
      dom.errorCheckoutEmail.textContent = "Masukkan alamat email yang valid.";
      isValid = false;
    }

    if (!isValid) {
      showToast("Mohon lengkapi data pembeli dengan benar.", "warning");
      return;
    }

    recordCtaClick();

    const orderId = `PP-DEMO-${String(Date.now()).slice(-6)}`;
    state.activeOrder = {
      orderId,
      planId: plan.id,
      planName: plan.name,
      price: plan.price,
      buyerName: name,
      phone,
      email,
      method,
      methodLabel: method === "qris" ? "QRIS ([QRIS])" : "Transfer Bank ([REKENING])",
      status: "Menunggu Konfirmasi Pembayaran"
    };

    dom.instrOrderId.textContent = orderId;
    dom.instrPlanName.textContent = plan.name;
    dom.instrAmount.textContent = formatRupiah(plan.price);
    dom.instrTransferBox.hidden = method !== "transfer";
    dom.instrQrisBox.hidden = method !== "qris";

    dom.confirmSenderInput.value = name;
    dom.confirmAmountInput.value = String(plan.price);

    dom.checkoutForm.hidden = true;
    dom.checkoutInstructionStep.hidden = false;
  }

  function handlePaymentConfirmSubmit(event) {
    event.preventDefault();
    clearCheckoutErrors();
    if (!state.activeOrder) return;

    const sender = dom.confirmSenderInput.value.trim();
    const amountRaw = dom.confirmAmountInput.value.trim();
    let isValid = true;

    if (!sender || sender.length < 2) {
      dom.confirmSenderInput.classList.add("input-invalid");
      dom.errorConfirmSender.textContent = "Nama pengirim wajib diisi (hanya huruf).";
      isValid = false;
    }
    if (!amountRaw || Number(amountRaw) <= 0) {
      dom.confirmAmountInput.classList.add("input-invalid");
      dom.errorConfirmAmount.textContent = "Nominal transfer wajib diisi dengan angka.";
      isValid = false;
    }

    if (!isValid) return;

    const completedOrder = {
      ...state.activeOrder,
      senderName: sender,
      transferAmount: Number(amountRaw),
      status: "Menunggu Konfirmasi Pembayaran",
      createdAt: new Date().toISOString()
    };

    recordPurchase(completedOrder);

    dom.receivedOrderId.textContent = completedOrder.orderId;
    dom.receivedPlanName.textContent = completedOrder.planName;

    dom.checkoutInstructionStep.hidden = true;
    dom.checkoutReceivedStep.hidden = false;
    showToast("Pesanan demo diterima dengan status Menunggu Konfirmasi Pembayaran.");
  }

  function handleConfirmViaWhatsApp() {
    if (!state.activeOrder) return;
    recordCtaClick();
    const message = `Halo tim PlantPal, saya ingin konfirmasi pembayaran (Mode Demo) untuk pesanan ${state.activeOrder.orderId} - Paket ${state.activeOrder.planName} sebesar ${formatRupiah(state.activeOrder.price)} atas nama ${state.activeOrder.buyerName}.`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  /* =========================================================
     Inisialisasi Aplikasi
     ========================================================= */

  function init() {
    state.plants = loadPlants();
    recordVisit();
    bindEvents();
    renderAll();
    renderAnalytics();

    const hashPage = window.location.hash.replace("#", "");
    if (PAGE_TITLES[hashPage]) {
      navigateTo(hashPage);
    }
  }

  init();
})();
