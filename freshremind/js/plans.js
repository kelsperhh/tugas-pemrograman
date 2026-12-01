/* ==========================================================================
   FreshRemind — Shared SaaS Plans & Formatting Helpers
   ========================================================================== */

(function (global) {
  'use strict';

  const SAAS_PLANS = {
    gratis: {
      id: 'gratis',
      name: 'Paket Gratis / Trial',
      tagline: 'Cocok untuk mulai merapikan isi kulkas pertama kali',
      monthlyPrice: 0,
      annualPrice: 0,
      badge: 'Gratis Selamanya',
      featured: false,
      features: [
        'Maksimal 15 item makanan & minuman',
        'Pengingat otomatis H-1 di dashboard',
        'Indikator warna Aman / Hampir Kedaluwarsa / Kedaluwarsa',
        'Data tersimpan lokal di perangkat'
      ]
    },
    mahasiswa: {
      id: 'mahasiswa',
      name: 'Paket Mahasiswa',
      tagline: 'Pas untuk anak kos yang mau hemat uang makan bulanan',
      monthlyPrice: 15000,
      annualPrice: 144000, // Hemat 20% (Rp 12.000/bln)
      badge: 'Paling Populer',
      featured: true,
      features: [
        'Maksimal 100 item stok kulkas & lemari kos',
        'Pengingat otomatis H-3 & H-1 via WhatsApp & Email',
        'Rekap penghematan uang bulanan',
        'Filter kategori & lokasi penyimpanan'
      ]
    },
    keluarga: {
      id: 'keluarga',
      name: 'Paket Keluarga',
      tagline: 'Untuk rumah tangga dengan banyak stok dapur & anggota keluarga',
      monthlyPrice: 39000,
      annualPrice: 374000, // Hemat 20%
      badge: 'Terlengkap',
      featured: false,
      features: [
        'Item makanan & minuman tak terbatas',
        'Hingga 5 anggota keluarga dalam 1 dashboard',
        'Multi-lokasi (Kulkas, Freezer, Lemari Dapur)',
        'Pengingat H-3 & H-1 + saran olahan bahan hampir basi'
      ]
    }
  };

  function formatRupiah(amount) {
    if (amount === 0) return 'Rp 0';
    return 'Rp ' + Number(amount).toLocaleString('id-ID');
  }

  function getPlanPrice(planId, billing) {
    const plan = SAAS_PLANS[planId] || SAAS_PLANS.mahasiswa;
    return billing === 'tahunan' ? plan.annualPrice : plan.monthlyPrice;
  }

  function getBillingLabel(billing) {
    return billing === 'tahunan' ? 'per tahun' : 'per bulan';
  }

  global.FreshRemindPlans = {
    SAAS_PLANS,
    formatRupiah,
    getPlanPrice,
    getBillingLabel
  };
})(window);
