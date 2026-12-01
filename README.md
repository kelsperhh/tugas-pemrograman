# tugas-pemrograman
untuk mengerjakan tugas mata kuliah Lab. Pemrograman guna memenuhi syarat UAS

---

## DailyEase — Aplikasi Manajemen Kehidupan Pribadi Terpadu

**DailyEase** adalah aplikasi web SaaS berbasis HTML, CSS, dan JavaScript vanilla (`localStorage`) untuk membantu mahasiswa, pekerja muda, dan rumah tangga mengelola kebutuhan sehari-hari dalam satu platform terpusat.

### 5 Fitur Utama & 5 Fitur Pendukung (Sesuai Laporan Kemajuan)
1. **Food Expiry Tracker** (`app.html#food`) — Pemantauan tanggal kedaluwarsa makanan dengan status otomatis (*Segar*, *Segera Kedaluwarsa*, *Kedaluwarsa*).
2. **Maintenance Reminder** (`app.html#maintenance`) — Jadwal dan riwayat perawatan rutin barang harian.
3. **Packing Checklist** (`app.html#packing`) — Daftar barang bawaan yang dapat dicentang dan digunakan kembali.
4. **Product Care Guide** (`app.html#care`) — Panduan simbol label pakaian dan perawatan barang pribadi yang dapat dicari & disimpan.
5. **Pickup Reminder** (`app.html#pickup`) — Pengingat jadwal dan lokasi pengambilan barang/jasa (laundry, reparasi, dokumen).

Dilengkapi **Smart Priority Dashboard**, **Quick Add**, **Weekly Life Overview**, **Digital Item Profile**, dan **Archive & History** (`app.html`).

### Struktur File
- `index.html` — Landing page DailyEase (masalah & solusi, showcase 5 fitur utama, paket harga SaaS, FAQ)
- `app.html` — Aplikasi web interaktif DailyEase (8 bagian sesuai Tabel 3)
- `checkout.html` — Alur checkout manual **Mode Demo — Bukan Pembayaran Sungguhan** (`[REKENING]` & `[QRIS]`, status akhir *Menunggu Konfirmasi Pembayaran*)
- `css/styles.css` — Stylesheet responsif mobile-first
- `js/plans.js` — Data paket harga SaaS DailyEase
- `js/landing.js` — Logika landing page
- `js/app.js` — Logika seluruh 8 modul interaktif (`localStorage`)
- `js/checkout.js` — Logika alur checkout 4 langkah
