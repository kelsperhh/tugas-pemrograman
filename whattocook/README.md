# WhatToCook — Food & Recipe Finder

**WhatToCook** adalah aplikasi web SaaS berbasis HTML, CSS, dan JavaScript murni (*vanilla*) yang membantu pengguna menentukan menu makanan berdasarkan bahan yang tersedia di dapur, lengkap dengan resep sederhana, daftar bahan yang dibutuhkan, alur langganan/produk digital (**Checkout Manual Mode Demo**), serta pencatatan insight pengunjung.

**Live Demo:** https://whattocook.farahnajla15.workers.dev

## Fitur Utama
- **Input Bahan Makanan & Validasi Ketat** — Tambah bahan secara manual (*autocomplete* & input dipisah koma; hanya menerima huruf, spasi, dan koma), pilih cepat dari *Bahan Populer*, atau gunakan 3 preset cepat (*Isi Kulkas Anak Kos*, *Sisa Bahan Sarapan*, *Stok Sayur & Lauk*).
- **Rekomendasi Menu Otomatis** — Mengurutkan 18 resep berdasarkan persentase kecocokan bahan (`Siap Masak! 100%`, `Kurang 1-2 bahan`, dll.) beserta ringkasan menu yang siap dimasak.
- **Kategori, Dropdown & Filter Pencarian** — Filter lewat tab atau *dropdown* kategori (`Sarapan`, `Makan Utama`, `Sup & Berkuah`, `Camilan`, `Minuman & Dessert`), pencarian menu (hanya huruf), filter maksimal waktu masak (hanya angka), *dropdown* tingkat kecocokan, dan *dropdown* urutan.
- **Resep Sederhana & Daftar Bahan** — Menampilkan bahan yang sudah tersedia vs bahan yang masih perlu disiapkan, langkah memasak sederhana, serta *Tips Zero-Waste*.
- **Favorit & Daftar Belanja** — Simpan menu favorit dan tambahkan bahan yang kurang ke Daftar Belanja (`localStorage`) dengan fitur centang dan salin daftar.
- **Alur SaaS & Checkout Manual (Mode Demo)** — Halaman `checkout.html` untuk paket berlangganan *WhatToCook Pro* & produk digital *E-Book Meal Prep*, dilengkapi *dropdown* pilihan paket/metode/kanal, validasi huruf-saja & angka-saja, instruksi pembayaran memakai placeholder resmi tim, konfirmasi bukti bayar (form/WhatsApp), serta status jujur **Menunggu Konfirmasi Pembayaran**.
- **Insight & Analytics** — Mencatat kunjungan halaman, sumber trafik (`?utm_source=...`), klik tombol pesan/bayar, dan pesanan masuk lengkap dengan ekspor `.CSV`.

## Struktur File
- `index.html` — Halaman utama pencari resep & daftar paket SaaS
- `checkout.html` — Halaman alur pembayaran manual (Mode Demo)
- `style.css` — Tampilan antarmuka dan tata letak responsif
- `recipes.js` — Dataset resep, bahan populer, paket SaaS, dan placeholder metode pembayaran
- `analytics.js` — Pencatatan insight kunjungan, klik bayar, pembelian, dan modal laporan
- `app.js` — Logika pencocokan bahan, filter/dropdown, modal resep, favorit, dan daftar belanja
- `checkout.js` — Logika 4 langkah checkout dan validasi ketat huruf/angka
