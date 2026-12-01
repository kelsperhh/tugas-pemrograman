/* ==========================================================================
   ReceiptBox — Dashboard UI, Validation, Search, Filter & Modal Controller
   ========================================================================== */

(function () {
  'use strict';

  const Storage = window.ReceiptBoxStorage;
  const EXPIRING_SOON_DAYS = 30;
  const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

  const state = {
    receipts: [],
    filter: 'all',
    searchQuery: '',
    sortBy: 'newest',
    pendingImageData: '',
    pendingImageName: '',
    pendingImageSize: 0,
    activeDetailId: null,
    confirmCallback: null
  };

  // ---------- DOM Elements ----------
  const dom = {
    sidebar: document.getElementById('sidebar'),
    sidebarBackdrop: document.getElementById('sidebarBackdrop'),
    sidebarToggleBtn: document.getElementById('sidebarToggleBtn'),
    sidebarCloseBtn: document.getElementById('sidebarCloseBtn'),
    quickAddBtn: document.getElementById('quickAddBtn'),
    resetDemoBtn: document.getElementById('resetDemoBtn'),
    storageUsageText: document.getElementById('storageUsageText'),
    storageUsageBar: document.getElementById('storageUsageBar'),

    navCountAll: document.getElementById('navCountAll'),
    navCountActive: document.getElementById('navCountActive'),
    navCountExpiring: document.getElementById('navCountExpiring'),
    navCountExpired: document.getElementById('navCountExpired'),

    statTotalReceipts: document.getElementById('statTotalReceipts'),
    statReceiptSubtext: document.getElementById('statReceiptSubtext'),
    statTotalSpending: document.getElementById('statTotalSpending'),
    statSpendingSubtext: document.getElementById('statSpendingSubtext'),
    statActiveWarranties: document.getElementById('statActiveWarranties'),
    statWarrantySubtext: document.getElementById('statWarrantySubtext'),

    addReceiptSection: document.getElementById('addReceiptSection'),
    receiptForm: document.getElementById('receiptForm'),
    formAlert: document.getElementById('formAlert'),
    itemName: document.getElementById('itemName'),
    storeName: document.getElementById('storeName'),
    purchaseDate: document.getElementById('purchaseDate'),
    itemPrice: document.getElementById('itemPrice'),
    warrantyEndDate: document.getElementById('warrantyEndDate'),
    itemNotes: document.getElementById('itemNotes'),
    clearFormBtn: document.getElementById('clearFormBtn'),

    uploadDropzone: document.getElementById('uploadDropzone'),
    receiptImage: document.getElementById('receiptImage'),
    imagePreviewWrap: document.getElementById('imagePreviewWrap'),
    imagePreview: document.getElementById('imagePreview'),
    imageFileName: document.getElementById('imageFileName'),
    imageFileSize: document.getElementById('imageFileSize'),
    removeImageBtn: document.getElementById('removeImageBtn'),

    receiptListSection: document.getElementById('receiptListSection'),
    listSubtitle: document.getElementById('listSubtitle'),
    sortSelect: document.getElementById('sortSelect'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    warrantyFilterBar: document.getElementById('warrantyFilterBar'),
    filterCountAll: document.getElementById('filterCountAll'),
    filterCountActive: document.getElementById('filterCountActive'),
    filterCountExpiring: document.getElementById('filterCountExpiring'),
    filterCountExpired: document.getElementById('filterCountExpired'),
    receiptList: document.getElementById('receiptList'),

    detailModal: document.getElementById('detailModal'),
    detailModalTitle: document.getElementById('detailModalTitle'),
    detailWarrantyBadge: document.getElementById('detailWarrantyBadge'),
    detailItemName: document.getElementById('detailItemName'),
    detailStoreName: document.getElementById('detailStoreName'),
    detailPurchaseDate: document.getElementById('detailPurchaseDate'),
    detailPrice: document.getElementById('detailPrice'),
    detailWarrantyDate: document.getElementById('detailWarrantyDate'),
    detailWarrantyCountdown: document.getElementById('detailWarrantyCountdown'),
    detailNotes: document.getElementById('detailNotes'),
    detailImage: document.getElementById('detailImage'),
    detailNoImage: document.getElementById('detailNoImage'),
    closeDetailModalBtn: document.getElementById('closeDetailModalBtn'),
    detailCloseFooterBtn: document.getElementById('detailCloseFooterBtn'),
    detailDeleteBtn: document.getElementById('detailDeleteBtn'),

    confirmModal: document.getElementById('confirmModal'),
    confirmModalTitle: document.getElementById('confirmModalTitle'),
    confirmModalMessage: document.getElementById('confirmModalMessage'),
    closeConfirmModalBtn: document.getElementById('closeConfirmModalBtn'),
    confirmCancelBtn: document.getElementById('confirmCancelBtn'),
    confirmAcceptBtn: document.getElementById('confirmAcceptBtn'),

    toastContainer: document.getElementById('toastContainer')
  };

  // ---------- Security & Formatting Helpers ----------
  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatRupiah(amount) {
    const num = Number(amount) || 0;
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function formatBytes(bytes) {
    if (!bytes || bytes < 1024) return `${bytes || 0} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function getTodayISO() {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function formatDateID(isoDate) {
    if (!isoDate) return '-';
    const parts = String(isoDate).split('-');
    if (parts.length !== 3) return isoDate;
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(date.getTime())) return isoDate;
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  function getDiffDaysFromToday(isoDate) {
    if (!isoDate) return null;
    const parts = String(isoDate).split('-');
    if (parts.length !== 3) return null;
    const target = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (Number.isNaN(target.getTime())) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return Math.round((target.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
  }

  function getWarrantyInfo(warrantyEndDate) {
    if (!warrantyEndDate) {
      return {
        status: 'none',
        label: 'Tanpa Garansi',
        badgeClass: 'status-none',
        countdownText: 'Tidak ada masa garansi',
        diffDays: null
      };
    }

    const diffDays = getDiffDaysFromToday(warrantyEndDate);
    if (diffDays === null) {
      return {
        status: 'none',
        label: 'Tanpa Garansi',
        badgeClass: 'status-none',
        countdownText: 'Tanggal tidak valid',
        diffDays: null
      };
    }

    if (diffDays < 0) {
      return {
        status: 'expired',
        label: 'Kedaluwarsa',
        badgeClass: 'status-expired',
        countdownText: `Berakhir ${Math.abs(diffDays)} hari lalu`,
        diffDays
      };
    }

    if (diffDays <= EXPIRING_SOON_DAYS) {
      const countdownText =
        diffDays === 0 ? 'Berakhir hari ini' : `Sisa ${diffDays} hari lagi`;
      return {
        status: 'expiring',
        label: 'Segera Berakhir',
        badgeClass: 'status-expiring',
        countdownText,
        diffDays
      };
    }

    return {
      status: 'active',
      label: 'Aktif',
      badgeClass: 'status-active',
      countdownText: `Sisa ${diffDays} hari lagi`,
      diffDays
    };
  }

  // ---------- Toast & Modal Utilities ----------
  function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
    dom.toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3200);
  }

  function openConfirmModal(title, message, onConfirm) {
    dom.confirmModalTitle.textContent = title;
    dom.confirmModalMessage.textContent = message;
    state.confirmCallback = onConfirm;
    dom.confirmModal.classList.remove('hidden');
    dom.confirmAcceptBtn.focus();
  }

  function closeConfirmModal() {
    dom.confirmModal.classList.add('hidden');
    state.confirmCallback = null;
  }

  function openDetailModal(id) {
    const receipt = state.receipts.find((item) => item.id === id);
    if (!receipt) return;

    state.activeDetailId = receipt.id;
    const warranty = getWarrantyInfo(receipt.warrantyEndDate);

    dom.detailModalTitle.textContent = receipt.itemName;
    dom.detailWarrantyBadge.className = `status-badge ${warranty.badgeClass}`;
    dom.detailWarrantyBadge.textContent = warranty.label;

    dom.detailItemName.textContent = receipt.itemName;
    dom.detailStoreName.textContent = receipt.storeName;
    dom.detailPurchaseDate.textContent = formatDateID(receipt.purchaseDate);
    dom.detailPrice.textContent = formatRupiah(receipt.price);
    dom.detailWarrantyDate.textContent = receipt.warrantyEndDate
      ? formatDateID(receipt.warrantyEndDate)
      : 'Tidak ada';
    dom.detailWarrantyCountdown.textContent = warranty.countdownText;
    dom.detailNotes.textContent = receipt.notes || 'Tidak ada catatan tambahan.';

    if (receipt.imageData) {
      dom.detailImage.src = receipt.imageData;
      dom.detailImage.alt = `Foto struk ${receipt.itemName}`;
      dom.detailImage.classList.remove('hidden');
      dom.detailNoImage.classList.add('hidden');
    } else {
      dom.detailImage.removeAttribute('src');
      dom.detailImage.classList.add('hidden');
      dom.detailNoImage.classList.remove('hidden');
    }

    dom.detailModal.classList.remove('hidden');
    dom.closeDetailModalBtn.focus();
  }

  function closeDetailModal() {
    dom.detailModal.classList.add('hidden');
    state.activeDetailId = null;
  }

  // ---------- Mobile Sidebar ----------
  function openSidebar() {
    dom.sidebar.classList.add('open');
    dom.sidebarBackdrop.classList.add('open');
  }

  function closeSidebar() {
    dom.sidebar.classList.remove('open');
    dom.sidebarBackdrop.classList.remove('open');
  }

  // ---------- Form Validation & Image Handling ----------
  function setFieldError(inputEl, errorElId, message) {
    const errorEl = document.getElementById(errorElId);
    if (inputEl) {
      inputEl.classList.toggle('is-invalid', Boolean(message));
    }
    if (errorEl) {
      if (message) {
        errorEl.textContent = message;
        errorEl.classList.remove('hidden');
      } else {
        errorEl.textContent = '';
        errorEl.classList.add('hidden');
      }
    }
  }

  function setFormAlert(message) {
    if (!message) {
      dom.formAlert.textContent = '';
      dom.formAlert.classList.add('hidden');
      return;
    }
    dom.formAlert.textContent = message;
    dom.formAlert.classList.remove('hidden');
  }

  function clearPendingImage() {
    state.pendingImageData = '';
    state.pendingImageName = '';
    state.pendingImageSize = 0;
    dom.receiptImage.value = '';
    dom.imagePreview.removeAttribute('src');
    dom.imagePreviewWrap.classList.add('hidden');
    dom.uploadDropzone.classList.remove('hidden');
    setFieldError(null, 'errReceiptImage', '');
  }

  function processImageFile(file) {
    setFieldError(null, 'errReceiptImage', '');
    setFormAlert('');

    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      clearPendingImage();
      setFieldError(
        null,
        'errReceiptImage',
        'Format file tidak didukung. Gunakan JPG, PNG, WEBP, atau GIF.'
      );
      return;
    }

    if (file.size > Storage.MAX_IMAGE_SIZE_BYTES) {
      clearPendingImage();
      setFieldError(
        null,
        'errReceiptImage',
        `Ukuran foto terlalu besar (${formatBytes(file.size)}). Maksimal 1,5 MB.`
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = function (event) {
      const result = event.target && event.target.result;
      if (typeof result !== 'string') {
        setFieldError(null, 'errReceiptImage', 'Gagal membaca file gambar.');
        return;
      }
      state.pendingImageData = result;
      state.pendingImageName = file.name;
      state.pendingImageSize = file.size;

      dom.imagePreview.src = result;
      dom.imageFileName.textContent = file.name;
      dom.imageFileSize.textContent = formatBytes(file.size);
      dom.imagePreviewWrap.classList.remove('hidden');
      dom.uploadDropzone.classList.add('hidden');
    };

    reader.onerror = function () {
      setFieldError(null, 'errReceiptImage', 'Terjadi kesalahan saat membaca gambar.');
    };

    reader.readAsDataURL(file);
  }

  function resetReceiptForm() {
    dom.receiptForm.reset();
    dom.purchaseDate.value = getTodayISO();
    setFormAlert('');
    setFieldError(dom.itemName, 'errItemName', '');
    setFieldError(dom.storeName, 'errStoreName', '');
    setFieldError(dom.purchaseDate, 'errPurchaseDate', '');
    setFieldError(dom.itemPrice, 'errItemPrice', '');
    setFieldError(dom.warrantyEndDate, 'errWarrantyEndDate', '');
    clearPendingImage();
  }

  function validateForm() {
    let valid = true;
    setFormAlert('');

    const itemName = dom.itemName.value.trim();
    const storeName = dom.storeName.value.trim();
    const purchaseDate = dom.purchaseDate.value;
    const priceRaw = dom.itemPrice.value.trim();
    const priceNum = Number(priceRaw);
    const warrantyEndDate = dom.warrantyEndDate.value;

    if (!itemName) {
      setFieldError(dom.itemName, 'errItemName', 'Nama barang wajib diisi.');
      valid = false;
    } else if (itemName.length < 2) {
      setFieldError(dom.itemName, 'errItemName', 'Nama barang minimal 2 karakter.');
      valid = false;
    } else {
      setFieldError(dom.itemName, 'errItemName', '');
    }

    if (!storeName) {
      setFieldError(dom.storeName, 'errStoreName', 'Nama toko wajib diisi.');
      valid = false;
    } else {
      setFieldError(dom.storeName, 'errStoreName', '');
    }

    if (!purchaseDate) {
      setFieldError(dom.purchaseDate, 'errPurchaseDate', 'Tanggal pembelian wajib diisi.');
      valid = false;
    } else {
      setFieldError(dom.purchaseDate, 'errPurchaseDate', '');
    }

    if (priceRaw === '' || Number.isNaN(priceNum) || priceNum < 0) {
      setFieldError(dom.itemPrice, 'errItemPrice', 'Masukkan harga yang valid (minimal Rp 0).');
      valid = false;
    } else {
      setFieldError(dom.itemPrice, 'errItemPrice', '');
    }

    if (warrantyEndDate && purchaseDate && warrantyEndDate < purchaseDate) {
      setFieldError(
        dom.warrantyEndDate,
        'errWarrantyEndDate',
        'Tanggal berakhir garansi tidak boleh lebih awal dari tanggal pembelian.'
      );
      valid = false;
    } else {
      setFieldError(dom.warrantyEndDate, 'errWarrantyEndDate', '');
    }

    return valid;
  }

  // ---------- Filtering, Sorting & Rendering ----------
  function computeStatusCounts(receipts) {
    const counts = {
      all: receipts.length,
      active: 0,
      expiring: 0,
      expired: 0,
      none: 0,
      withImage: 0,
      totalSpending: 0
    };

    receipts.forEach((item) => {
      counts.totalSpending += Number(item.price) || 0;
      if (item.imageData) counts.withImage += 1;
      const w = getWarrantyInfo(item.warrantyEndDate);
      if (counts[w.status] !== undefined) {
        counts[w.status] += 1;
      }
    });

    return counts;
  }

  function getFilteredAndSortedReceipts() {
    const query = state.searchQuery.trim().toLowerCase();

    const filtered = state.receipts.filter((item) => {
      const warranty = getWarrantyInfo(item.warrantyEndDate);
      if (state.filter !== 'all' && warranty.status !== state.filter) {
        return false;
      }
      if (query && !item.itemName.toLowerCase().includes(query)) {
        return false;
      }
      return true;
    });

    filtered.sort((a, b) => {
      if (state.sortBy === 'oldest') {
        return (a.purchaseDate || '').localeCompare(b.purchaseDate || '');
      }
      if (state.sortBy === 'price-desc') {
        return (Number(b.price) || 0) - (Number(a.price) || 0);
      }
      if (state.sortBy === 'warranty') {
        const wa = a.warrantyEndDate || '9999-12-31';
        const wb = b.warrantyEndDate || '9999-12-31';
        return wa.localeCompare(wb);
      }
      // newest
      const dateCmp = (b.purchaseDate || '').localeCompare(a.purchaseDate || '');
      if (dateCmp !== 0) return dateCmp;
      return (b.createdAt || '').localeCompare(a.createdAt || '');
    });

    return filtered;
  }

  function renderDashboardStats(counts) {
    dom.statTotalReceipts.textContent = String(counts.all);
    dom.statReceiptSubtext.textContent = `${counts.withImage} struk memiliki lampiran foto`;

    dom.statTotalSpending.textContent = formatRupiah(counts.totalSpending);
    dom.statSpendingSubtext.textContent =
      counts.all > 0
        ? `Rata-rata ${formatRupiah(Math.round(counts.totalSpending / counts.all))} per struk`
        : 'Belum ada transaksi tercatat';

    const usableWarrantyCount = counts.active + counts.expiring;
    dom.statActiveWarranties.textContent = String(usableWarrantyCount);
    dom.statWarrantySubtext.textContent = `${counts.active} aman (>30 hr) • ${counts.expiring} segera berakhir • ${counts.expired} kedaluwarsa`;

    dom.navCountAll.textContent = String(counts.all);
    dom.navCountActive.textContent = String(counts.active);
    dom.navCountExpiring.textContent = String(counts.expiring);
    dom.navCountExpired.textContent = String(counts.expired);

    dom.filterCountAll.textContent = String(counts.all);
    dom.filterCountActive.textContent = String(counts.active);
    dom.filterCountExpiring.textContent = String(counts.expiring);
    dom.filterCountExpired.textContent = String(counts.expired);

    const usedBytes = Storage.getStorageUsageBytes();
    const pct = Math.min(
      100,
      Math.round((usedBytes / Storage.ESTIMATED_LOCALSTORAGE_LIMIT_BYTES) * 100)
    );
    dom.storageUsageText.textContent = formatBytes(usedBytes);
    dom.storageUsageBar.style.width = `${Math.max(usedBytes > 0 ? 4 : 0, pct)}%`;
  }

  function syncActiveFilterUI(preferNavKey) {
    document.querySelectorAll('#warrantyFilterBar .filter-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.filter === state.filter);
    });

    const filterNavBtns = document.querySelectorAll('.sidebar-nav .nav-item[data-filter-nav]');
    const mainNavBtns = document.querySelectorAll('.sidebar-nav .nav-item[data-nav]');

    if (preferNavKey === 'dashboard' || (state.filter === 'all' && !preferNavKey && document.querySelector('.sidebar-nav .nav-item[data-nav="dashboard"].active'))) {
      mainNavBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.nav === 'dashboard'));
      filterNavBtns.forEach((btn) => btn.classList.remove('active'));
    } else if (preferNavKey === 'add') {
      mainNavBtns.forEach((btn) => btn.classList.toggle('active', btn.dataset.nav === 'add'));
      filterNavBtns.forEach((btn) => btn.classList.remove('active'));
    } else {
      mainNavBtns.forEach((btn) => btn.classList.remove('active'));
      filterNavBtns.forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filterNav === state.filter);
      });
    }

    const labels = {
      all: 'Menampilkan seluruh struk belanja dan status garansi.',
      active: 'Menampilkan barang dengan garansi aktif (> 30 hari).',
      expiring: 'Menampilkan barang yang garansinya berakhir dalam ≤ 30 hari.',
      expired: 'Menampilkan barang dengan masa garansi sudah berakhir.'
    };
    dom.listSubtitle.textContent = labels[state.filter] || labels.all;
  }

  function renderReceiptList() {
    const items = getFilteredAndSortedReceipts();

    if (items.length === 0) {
      const hasSearchOrFilter = state.searchQuery.trim() !== '' || state.filter !== 'all';
      dom.receiptList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 3h16v18l-2.5-1.5L15 21l-3-1.5L9 21l-2.5-1.5L4 21V3z" />
              <path d="M8 9h8" />
              <path d="M8 13h5" />
            </svg>
          </div>
          <h3>${hasSearchOrFilter ? 'Tidak ada struk yang cocok' : 'Belum ada struk tersimpan'}</h3>
          <p>${
            hasSearchOrFilter
              ? 'Coba ubah kata kunci pencarian nama barang atau pilih filter status garansi lain.'
              : 'Mulai tambahkan struk belanja pertama Anda melalui formulir di samping.'
          }</p>
          ${
            hasSearchOrFilter
              ? '<button type="button" id="emptyResetFilterBtn" class="btn btn-secondary btn-sm">Tampilkan Semua Struk</button>'
              : ''
          }
        </div>
      `;

      const resetBtn = document.getElementById('emptyResetFilterBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.filter = 'all';
          state.searchQuery = '';
          dom.searchInput.value = '';
          dom.clearSearchBtn.classList.add('hidden');
          renderApp();
        });
      }
      return;
    }

    dom.receiptList.innerHTML = items
      .map((item) => {
        const warranty = getWarrantyInfo(item.warrantyEndDate);
        const safeId = escapeHtml(item.id);
        const safeName = escapeHtml(item.itemName);
        const safeStore = escapeHtml(item.storeName);
        const safeNotes = escapeHtml(item.notes);
        const safeDate = escapeHtml(formatDateID(item.purchaseDate));
        const safePrice = escapeHtml(formatRupiah(item.price));
        const safeWarrantyText = item.warrantyEndDate
          ? `${escapeHtml(formatDateID(item.warrantyEndDate))} (${escapeHtml(warranty.countdownText)})`
          : 'Tanpa garansi';

        const thumbHtml = item.imageData
          ? `<img src="${escapeHtml(item.imageData)}" alt="Struk ${safeName}" loading="lazy" />`
          : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
               <path d="M4 3h16v18l-2.5-1.5L15 21l-3-1.5L9 21l-2.5-1.5L4 21V3z" />
               <path d="M8 9h8" />
               <path d="M8 13h6" />
             </svg>`;

        return `
          <article class="receipt-card" data-id="${safeId}">
            <button type="button" class="receipt-thumb" data-action="detail" data-id="${safeId}" aria-label="Lihat detail ${safeName}">
              ${thumbHtml}
            </button>

            <div class="receipt-main">
              <div class="receipt-top">
                <h3 class="receipt-title">${safeName}</h3>
                <span class="status-badge ${warranty.badgeClass}">${escapeHtml(warranty.label)}</span>
              </div>

              <div class="receipt-meta">
                <span class="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  </svg>
                  ${safeStore}
                </span>
                <span class="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4" />
                    <path d="M8 2v4" />
                    <path d="M3 10h18" />
                  </svg>
                  Beli: ${safeDate}
                </span>
                <span class="meta-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  Garansi: ${safeWarrantyText}
                </span>
              </div>

              ${
                item.notes
                  ? `<p class="receipt-note-preview" title="${safeNotes}">${safeNotes}</p>`
                  : ''
              }
            </div>

            <div class="receipt-aside">
              <span class="receipt-price">${safePrice}</span>
              <div class="receipt-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-action="detail" data-id="${safeId}">
                  Detail
                </button>
                <button type="button" class="btn btn-danger-soft btn-sm" data-action="delete" data-id="${safeId}" aria-label="Hapus ${safeName}">
                  Hapus
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderApp(preferNavKey) {
    const counts = computeStatusCounts(state.receipts);
    renderDashboardStats(counts);
    syncActiveFilterUI(preferNavKey);
    renderReceiptList();
  }

  // ---------- Actions ----------
  function focusAddForm() {
    closeSidebar();
    syncActiveFilterUI('add');
    dom.addReceiptSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    dom.addReceiptSection.classList.remove('panel-highlight');
    void dom.addReceiptSection.offsetWidth;
    dom.addReceiptSection.classList.add('panel-highlight');
    setTimeout(() => {
      dom.itemName.focus();
    }, 220);
  }

  function setFilter(nextFilter, scrollToList = false, preferNavKey = null) {
    state.filter = nextFilter;
    renderApp(preferNavKey);
    closeSidebar();
    if (scrollToList) {
      dom.receiptListSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function handleDeleteRequest(id) {
    const target = state.receipts.find((item) => item.id === id);
    if (!target) return;

    openConfirmModal(
      'Hapus Struk?',
      `Struk "${target.itemName}" dari ${target.storeName} akan dihapus permanen dari penyimpanan lokal.`,
      () => {
        const result = Storage.deleteReceipt(id);
        if (!result.ok) {
          showToast(result.message, 'error');
          return;
        }
        state.receipts = result.receipts;
        if (state.activeDetailId === id) {
          closeDetailModal();
        }
        renderApp();
        showToast('Struk berhasil dihapus.');
      }
    );
  }

  // ---------- Event Binding ----------
  function bindEvents() {
    dom.sidebarToggleBtn.addEventListener('click', openSidebar);
    dom.sidebarCloseBtn.addEventListener('click', closeSidebar);
    dom.sidebarBackdrop.addEventListener('click', closeSidebar);

    dom.quickAddBtn.addEventListener('click', focusAddForm);

    document.querySelectorAll('.sidebar-nav .nav-item[data-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.nav;
        if (target === 'add') {
          focusAddForm();
        } else {
          state.filter = 'all';
          renderApp('dashboard');
          closeSidebar();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    document.querySelectorAll('.sidebar-nav .nav-item[data-filter-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setFilter(btn.dataset.filterNav, true, 'filter');
      });
    });

    dom.resetDemoBtn.addEventListener('click', () => {
      openConfirmModal(
        'Reset Data Demo?',
        'Semua struk saat ini akan diganti kembali dengan data contoh bawaan ReceiptBox.',
        () => {
          const result = Storage.resetDemoData();
          if (!result.ok) {
            showToast(result.message, 'error');
            return;
          }
          state.receipts = result.receipts;
          state.filter = 'all';
          state.searchQuery = '';
          dom.searchInput.value = '';
          dom.clearSearchBtn.classList.add('hidden');
          closeSidebar();
          renderApp('dashboard');
          showToast('Data demo berhasil dimuat ulang.');
        }
      );
    });

    // Image input & drag-and-drop
    dom.uploadDropzone.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dom.receiptImage.click();
      }
    });

    dom.receiptImage.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      processImageFile(file);
    });

    ['dragenter', 'dragover'].forEach((evtName) => {
      dom.uploadDropzone.addEventListener(evtName, (e) => {
        e.preventDefault();
        dom.uploadDropzone.classList.add('dragover');
      });
    });

    ['dragleave', 'drop'].forEach((evtName) => {
      dom.uploadDropzone.addEventListener(evtName, (e) => {
        e.preventDefault();
        dom.uploadDropzone.classList.remove('dragover');
      });
    });

    dom.uploadDropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
      if (file) {
        processImageFile(file);
      }
    });

    dom.removeImageBtn.addEventListener('click', clearPendingImage);

    // Form submit & clear
    dom.receiptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateForm()) return;

      const result = Storage.addReceipt({
        itemName: dom.itemName.value.trim(),
        storeName: dom.storeName.value.trim(),
        purchaseDate: dom.purchaseDate.value,
        price: Number(dom.itemPrice.value),
        warrantyEndDate: dom.warrantyEndDate.value || '',
        notes: dom.itemNotes.value.trim(),
        imageData: state.pendingImageData,
        imageName: state.pendingImageName
      });

      if (!result.ok) {
        setFormAlert(result.message);
        showToast(result.message, 'error');
        return;
      }

      state.receipts = result.receipts;
      resetReceiptForm();
      renderApp();
      showToast(`Struk "${result.receipt.itemName}" berhasil disimpan.`);
    });

    dom.clearFormBtn.addEventListener('click', resetReceiptForm);

    // Search, Filter & Sort
    dom.searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      dom.clearSearchBtn.classList.toggle('hidden', state.searchQuery.length === 0);
      renderReceiptList();
    });

    dom.clearSearchBtn.addEventListener('click', () => {
      state.searchQuery = '';
      dom.searchInput.value = '';
      dom.clearSearchBtn.classList.add('hidden');
      renderReceiptList();
      dom.searchInput.focus();
    });

    dom.warrantyFilterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      setFilter(btn.dataset.filter, false);
    });

    dom.sortSelect.addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      renderReceiptList();
    });

    // Receipt list item actions (event delegation)
    dom.receiptList.addEventListener('click', (e) => {
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;
      const action = actionEl.dataset.action;
      const id = actionEl.dataset.id;
      if (!id) return;

      if (action === 'detail') {
        openDetailModal(id);
      } else if (action === 'delete') {
        handleDeleteRequest(id);
      }
    });

    // Detail modal events
    dom.closeDetailModalBtn.addEventListener('click', closeDetailModal);
    dom.detailCloseFooterBtn.addEventListener('click', closeDetailModal);
    dom.detailModal.addEventListener('click', (e) => {
      if (e.target === dom.detailModal) closeDetailModal();
    });
    dom.detailDeleteBtn.addEventListener('click', () => {
      if (state.activeDetailId) {
        handleDeleteRequest(state.activeDetailId);
      }
    });

    // Confirm modal events
    dom.closeConfirmModalBtn.addEventListener('click', closeConfirmModal);
    dom.confirmCancelBtn.addEventListener('click', closeConfirmModal);
    dom.confirmModal.addEventListener('click', (e) => {
      if (e.target === dom.confirmModal) closeConfirmModal();
    });
    dom.confirmAcceptBtn.addEventListener('click', () => {
      const cb = state.confirmCallback;
      closeConfirmModal();
      if (typeof cb === 'function') cb();
    });

    // Escape closes active modal or mobile sidebar
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (!dom.confirmModal.classList.contains('hidden')) {
        closeConfirmModal();
      } else if (!dom.detailModal.classList.contains('hidden')) {
        closeDetailModal();
      } else if (dom.sidebar.classList.contains('open')) {
        closeSidebar();
      }
    });
  }

  // ---------- Init ----------
  function init() {
    dom.purchaseDate.value = getTodayISO();
    state.receipts = Storage.loadReceipts();
    bindEvents();
    renderApp('dashboard');
  }

  init();
})();
