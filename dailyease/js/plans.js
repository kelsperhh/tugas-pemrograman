/* ==========================================================================
   DailyEase — Shared SaaS Plans & Formatting Helpers
   ========================================================================== */

(function (global) {
  'use strict';

  const SAAS_PLANS = {
    gratis: {
      id: 'gratis',
      name: 'Paket Gratis / Starter',
      tagline: 'Coba 5 fitur utama DailyEase untuk kebutuhan harian dasar',
      monthlyPrice: 0,
      annualPrice: 0,
      badge: 'Gratis Selamanya',
      featured: false,
      features: [
        'Akses Food Expiry, Maintenance, Checklist, Product Care & Pickup',
        'Maksimal 20 item aktif di seluruh modul',
        'Smart Priority Dashboard & Quick Add',
        'Penyimpanan data lokal di browser (localStorage)'
      ]
    },
    mahasiswa: {
      id: 'mahasiswa',
      name: 'Paket Mahasiswa & Pekerja Muda',
      tagline: 'Untuk individu mandiri yang ingin hidup lebih rapi & bebas lupa',
      monthlyPrice: 15000,
      annualPrice: 144000, // Hemat 20%
      badge: 'Paling Populer',
      featured: true,
      features: [
        'Item tak terbatas di semua 5 fitur utama',
        'Pengingat otomatis H-3 & H-1 via WhatsApp & Email',
        'Weekly Life Overview & Archive/History lengkap',
        'Digital Item Profile + simpan panduan perawatan favorit'
      ]
    },
    keluarga: {
      id: 'keluarga',
      name: 'Paket Keluarga / Rumah Tangga',
      tagline: 'Kelola kebutuhan dapur, perawatan rumah, & barang bersama keluarga',
      monthlyPrice: 39000,
      annualPrice: 374000, // Hemat 20%
      badge: 'Terlengkap',
      featured: false,
      features: [
        'Semua fitur Paket Mahasiswa tanpa batas',
        'Hingga 5 anggota keluarga dalam 1 workspace',
        'Sinkronisasi daftar belanja, checklist liburan & jadwal servis rumah',
        'Laporan penghematan & riwayat perawatan barang keluarga'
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

  global.DailyEasePlans = {
    SAAS_PLANS,
    formatRupiah,
    getPlanPrice,
    getBillingLabel
  };
})(window);
