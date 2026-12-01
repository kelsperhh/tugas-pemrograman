# tugas-pemrograman
untuk mengerjakan tugas mata kuliah Lab. Pemrograman guna memenuhi syarat UAS

---

## FreshRemind — Website SaaS Pengingat Kedaluwarsa Makanan & Stok Kulkas

**FreshRemind** adalah aplikasi web SaaS mobile-first untuk membantu rumah tangga dan mahasiswa kos mencatat stok bahan makanan/minuman, menerima pengingat otomatis **H-3 & H-1** sebelum kedaluwarsa, serta memantau rekap uang yang berhasil dihemat.

### Fitur Utama
- **Landing Page Mobile-First** (`index.html`):
  - Hero section dengan CTA jelas (*Coba Demo Gratis* & *Lihat Paket*).
  - Bagian Masalah & Solusi yang relevan untuk mahasiswa kos dan rumah tangga.
  - **Demo Interaktif (`localStorage`)**: Tambah item makanan, kategori, lokasi simpan, estimasi nilai, dan tanggal kedaluwarsa; otomatis menampilkan status warna (**Aman** / **Hampir Kedaluwarsa** / **Kedaluwarsa**), simulasi pengingat H-3/H-1, filter status, dan rekap penghematan.
  - **3 Paket Harga SaaS** dengan toggle Bulanan / Tahunan (Hemat 20%): *Paket Gratis / Trial*, *Paket Mahasiswa*, dan *Paket Keluarga*.
  - FAQ interaktif & Footer.
- **Checkout Manual Mode Demo** (`checkout.html`):
  - Banner jujur: **Mode Demo — Bukan Pembayaran Sungguhan**.
  - Alur 4 langkah: Data Pembeli & Ringkasan Pesanan -> Instruksi Pembayaran (`[REKENING]` & `[QRIS]` placeholder) -> Konfirmasi Bukti Bayar (upload file / catatan / tombol konfirmasi WhatsApp) -> Halaman **Pesanan Diterima** dengan status **Menunggu Konfirmasi Pembayaran**.

### Struktur File
- `freshremind/index.html` — Halaman utama (landing page + demo interaktif + paket harga + FAQ)
- `freshremind/checkout.html` — Halaman alur checkout manual (Mode Demo)
- `freshremind/css/styles.css` — Stylesheet modern, responsif, mobile-first
- `freshremind/js/plans.js` — Data paket harga SaaS & helper format Rupiah
- `freshremind/js/app.js` — Logika demo interaktif (`localStorage`), simulasi pengingat, toggle harga, dan FAQ
- `freshremind/js/checkout.js` — Logika validasi dan alur checkout 4 langkah

### Cara Menjalankan & Deploy
1. **Lokal**: Buka langsung `freshremind/index.html` di browser atau jalankan server statis sederhana:
   ```bash
   python3 -m http.server 8080
   ```
   Lalu buka `http://localhost:8080/freshremind/`.
2. **Deploy**: Siap di-deploy langsung ke **GitHub Pages**, **Vercel**, atau **Netlify** tanpa proses build tambahan.
