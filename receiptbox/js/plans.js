/* ==========================================================================
   ReceiptBox — Shared SaaS Plans, Pricing & Formatting Helpers
   ========================================================================== */

(function (global) {
  'use strict';

  const SAAS_PLANS = {
    gratis: {
      id: 'gratis',
      name: 'Paket Gratis (Starter)',
      tagline: 'Cocok untuk mulai merapikan struk belanja pribadi',
      monthlyPrice: 0,
      annualPrice: 0,
      badge: 'Gratis Selamanya',
      featured: false,
      features: [
        'Maksimal 15 arsip struk & garansi',
        'Upload foto struk hingga 1,5 MB per file',
        'Filter kategori & status garansi otomatis',
        'Data tersimpan lokal di browser perangkat'
      ]
    },
    pro: {
      id: 'pro',
      name: 'Paket Pro (Personal)',
      tagline: 'Untuk pengguna aktif yang ingin semua garansi barang aman terlacak',
      monthlyPrice: 19000,
      annualPrice: 182000, // Hemat 20%
      badge: 'Paling Populer',
      featured: true,
      features: [
        'Arsip struk & masa garansi tak terbatas',
        'Pengingat garansi H-30 & H-7 via Email & WhatsApp',
        'Pencarian pintar teks & nominal harga',
        'Ekspor rekap pengeluaran & daftar garansi (CSV/JSON)'
      ]
    },
    bisnis: {
      id: 'bisnis',
      name: 'Paket Bisnis / Keluarga',
      tagline: 'Untuk keluarga atau tim kecil dengan banyak aset & klaim garansi',
      monthlyPrice: 49000,
      annualPrice: 470000, // Hemat 20%
      badge: 'Terlengkap',
      featured: false,
      features: [
        'Semua fitur Paket Pro tanpa batas struk',
        'Hingga 5 anggota keluarga / staf dalam 1 ruang kerja',
        'Kategorisasi aset kantor & laporan pajak siap ekspor',
        'Prioritas dukungan klaim garansi & arsip multi-perangkat'
      ]
    }
  };

  function formatRupiah(amount) {
    const num = Number(amount) || 0;
    if (num === 0) return 'Rp 0';
    return 'Rp ' + num.toLocaleString('id-ID');
  }

  function getPlanPrice(planId, billing) {
    const plan = SAAS_PLANS[planId] || SAAS_PLANS.pro;
    return billing === 'tahunan' ? plan.annualPrice : plan.monthlyPrice;
  }

  function getBillingLabel(billing) {
    return billing === 'tahunan' ? 'per tahun' : 'per bulan';
  }

  global.ReceiptBoxPlans = {
    SAAS_PLANS,
    formatRupiah,
    getPlanPrice,
    getBillingLabel
  };
})(window);
