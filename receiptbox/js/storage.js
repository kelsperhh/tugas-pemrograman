/* ==========================================================================
   ReceiptBox — LocalStorage Persistence & Demo Data Module
   All storage keys strictly use the "receiptbox_" prefix.
   ========================================================================== */

(function (global) {
  'use strict';

  const STORAGE_RECEIPTS_KEY = 'receiptbox_receipts_v1';
  const STORAGE_SEEDED_KEY = 'receiptbox_seeded_v1';
  const MAX_IMAGE_SIZE_BYTES = 1.5 * 1024 * 1024; // 1.5 MB
  const ESTIMATED_LOCALSTORAGE_LIMIT_BYTES = 5 * 1024 * 1024; // ~5 MB browser quota

  function getOffsetISO(offsetDays) {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + offsetDays);
    const yyyy = d.getFullYear();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  function createSampleReceiptSvgDataUrl(store, item, priceText, dateText, codeText) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="520" viewBox="0 0 420 520">
      <rect width="420" height="520" fill="#f8fafc"/>
      <rect x="28" y="24" width="364" height="472" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <rect x="28" y="24" width="364" height="72" rx="14" fill="#0f213b"/>
      <rect x="28" y="76" width="364" height="20" fill="#0f213b"/>
      <text x="52" y="60" fill="#ffffff" font-family="Arial, sans-serif" font-size="18" font-weight="700">${store}</text>
      <text x="52" y="82" fill="#93c5fd" font-family="Arial, sans-serif" font-size="12">STRUK DIGITAL RESMI</text>
      <text x="52" y="136" fill="#64748b" font-family="Arial, sans-serif" font-size="12">TANGGAL PEMBELIAN</text>
      <text x="52" y="158" fill="#0f172a" font-family="Arial, sans-serif" font-size="15" font-weight="700">${dateText}</text>
      <line x1="52" y1="180" x2="368" y2="180" stroke="#e2e8f0" stroke-dasharray="6 5"/>
      <text x="52" y="212" fill="#64748b" font-family="Arial, sans-serif" font-size="12">ITEM DIBELI</text>
      <text x="52" y="236" fill="#0f172a" font-family="Arial, sans-serif" font-size="16" font-weight="700">${item}</text>
      <text x="52" y="262" fill="#475569" font-family="Arial, sans-serif" font-size="13">Qty: 1 unit &bull; Garansi Resmi</text>
      <line x1="52" y1="292" x2="368" y2="292" stroke="#e2e8f0" stroke-dasharray="6 5"/>
      <text x="52" y="330" fill="#64748b" font-family="Arial, sans-serif" font-size="12">TOTAL PEMBAYARAN</text>
      <text x="52" y="362" fill="#2563eb" font-family="Arial, sans-serif" font-size="24" font-weight="800">${priceText}</text>
      <rect x="52" y="394" width="316" height="62" rx="8" fill="#eff6ff" stroke="#bfdbfe"/>
      <text x="70" y="422" fill="#1e3a8a" font-family="monospace" font-size="13" font-weight="700">INV: ${codeText}</text>
      <text x="70" y="442" fill="#475569" font-family="Arial, sans-serif" font-size="12">Status: LUNAS &bull; Tersimpan di ReceiptBox</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  const RECEIPT_CATEGORIES = [
    'Elektronik & Gadget',
    'Komputer & Aksesoris',
    'Peralatan Rumah Tangga',
    'Fashion & Aksesoris',
    'Kesehatan & Kecantikan',
    'Lainnya'
  ];

  function getDefaultReceipts() {
    const purchase1 = getOffsetISO(-120);
    const purchase2 = getOffsetISO(-350);
    const purchase3 = getOffsetISO(-360);
    const purchase4 = getOffsetISO(-385);

    return [
      {
        id: 'rcpt-demo-1',
        itemName: 'Laptop Asus ZenBook 14 OLED',
        storeName: 'Bhinneka Official Store',
        category: 'Komputer & Aksesoris',
        purchaseDate: purchase1,
        price: 14999000,
        warrantyDuration: '1y',
        warrantyEndDate: getOffsetISO(245),
        notes: 'Garansi resmi Asus Indonesia 2 tahun. Serial: SN-ZB14-8821A.',
        imageData: createSampleReceiptSvgDataUrl(
          'BHINNEKA OFFICIAL',
          'Laptop Asus ZenBook 14 OLED',
          'Rp 14.999.000',
          purchase1,
          'RB-2026-001'
        ),
        imageName: 'struk-zenbook-14.svg',
        createdAt: new Date().toISOString()
      },
      {
        id: 'rcpt-demo-2',
        itemName: 'Monitor LG UltraGear 27"',
        storeName: 'EnterKomputer Jakarta',
        category: 'Komputer & Aksesoris',
        purchaseDate: purchase2,
        price: 4250000,
        warrantyDuration: '1y',
        warrantyEndDate: getOffsetISO(15),
        notes: 'Klaim garansi panel wajib menyertakan dus dan struk asli.',
        imageData: createSampleReceiptSvgDataUrl(
          'ENTERKOMPUTER',
          'Monitor LG UltraGear 27"',
          'Rp 4.250.000',
          purchase2,
          'RB-2026-002'
        ),
        imageName: 'struk-lg-ultragear.svg',
        createdAt: new Date().toISOString()
      },
      {
        id: 'rcpt-demo-3',
        itemName: 'Headphone Sony WH-1000XM5',
        storeName: 'Sony Center Grand Indonesia',
        category: 'Elektronik & Gadget',
        purchaseDate: purchase3,
        price: 5490000,
        warrantyDuration: '1y',
        warrantyEndDate: getOffsetISO(5),
        notes: 'Sudah registrasi garansi online MySony.',
        imageData: '',
        imageName: '',
        createdAt: new Date().toISOString()
      },
      {
        id: 'rcpt-demo-4',
        itemName: 'Mechanical Keyboard Keychron K2',
        storeName: 'Tokopedia MechanicalKey ID',
        category: 'Komputer & Aksesoris',
        purchaseDate: purchase4,
        price: 1350000,
        warrantyDuration: '1y',
        warrantyEndDate: getOffsetISO(-20),
        notes: 'Garansi toko 1 tahun (switch Gateron Brown).',
        imageData: '',
        imageName: '',
        createdAt: new Date().toISOString()
      }
    ];
  }

  function sanitizeReceipt(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const category = RECEIPT_CATEGORIES.includes(raw.category)
      ? raw.category
      : 'Lainnya';
    return {
      id: String(raw.id || 'rcpt-' + Date.now()),
      itemName: String(raw.itemName || '').trim(),
      storeName: String(raw.storeName || '').trim(),
      category,
      purchaseDate: String(raw.purchaseDate || ''),
      price: Math.max(0, Number(raw.price) || 0),
      warrantyDuration: String(raw.warrantyDuration || 'custom'),
      warrantyEndDate: raw.warrantyEndDate ? String(raw.warrantyEndDate) : '',
      notes: String(raw.notes || '').trim(),
      imageData: typeof raw.imageData === 'string' ? raw.imageData : '',
      imageName: String(raw.imageName || ''),
      createdAt: String(raw.createdAt || new Date().toISOString())
    };
  }

  function saveReceipts(receipts) {
    try {
      const serialized = JSON.stringify(receipts);
      localStorage.setItem(STORAGE_RECEIPTS_KEY, serialized);
      localStorage.setItem(STORAGE_SEEDED_KEY, '1');
      return { ok: true };
    } catch (err) {
      const isQuota =
        err &&
        (err.name === 'QuotaExceededError' ||
          err.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
          err.code === 22 ||
          err.code === 1014);
      return {
        ok: false,
        error: isQuota ? 'quota' : 'storage',
        message: isQuota
          ? 'Kapasitas penyimpanan browser penuh. Coba hapus struk lama atau gunakan gambar berukuran lebih kecil.'
          : 'Gagal menyimpan data ke penyimpanan lokal browser.'
      };
    }
  }

  function loadReceipts() {
    try {
      const raw = localStorage.getItem(STORAGE_RECEIPTS_KEY);
      const seeded = localStorage.getItem(STORAGE_SEEDED_KEY);

      if (!raw && !seeded) {
        const defaults = getDefaultReceipts();
        saveReceipts(defaults);
        return defaults;
      }

      if (!raw) return [];

      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map(sanitizeReceipt).filter(Boolean);
    } catch (err) {
      return [];
    }
  }

  function addReceipt(receiptInput) {
    const receipts = loadReceipts();
    const record = sanitizeReceipt({
      ...receiptInput,
      id: 'rcpt-' + Date.now() + '-' + Math.random().toString(36).slice(2, 7),
      createdAt: new Date().toISOString()
    });
    const updated = [record, ...receipts];
    const result = saveReceipts(updated);
    return result.ok ? { ok: true, receipt: record, receipts: updated } : result;
  }

  function deleteReceipt(id) {
    const receipts = loadReceipts();
    const updated = receipts.filter((item) => item.id !== id);
    const result = saveReceipts(updated);
    return result.ok ? { ok: true, receipts: updated } : result;
  }

  function getReceiptById(id) {
    const receipts = loadReceipts();
    return receipts.find((item) => item.id === id) || null;
  }

  function resetDemoData() {
    const defaults = getDefaultReceipts();
    const result = saveReceipts(defaults);
    return result.ok ? { ok: true, receipts: defaults } : result;
  }

  function getStorageUsageBytes() {
    let totalBytes = 0;
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (key && key.startsWith('receiptbox_')) {
          const val = localStorage.getItem(key) || '';
          totalBytes += (key.length + val.length) * 2; // UTF-16 code units approx
        }
      }
    } catch (err) {
      return 0;
    }
    return totalBytes;
  }

  global.ReceiptBoxStorage = {
    STORAGE_RECEIPTS_KEY,
    STORAGE_SEEDED_KEY,
    MAX_IMAGE_SIZE_BYTES,
    ESTIMATED_LOCALSTORAGE_LIMIT_BYTES,
    RECEIPT_CATEGORIES,
    loadReceipts,
    saveReceipts,
    addReceipt,
    deleteReceipt,
    getReceiptById,
    resetDemoData,
    getStorageUsageBytes
  };
})(window);
