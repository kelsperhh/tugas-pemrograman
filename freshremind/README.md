# FreshRemind — Website SaaS Pengingat Kedaluwarsa Makanan & Stok Kulkas

🌐 **Live Website:** https://freshremind.chalistahasya.workers.dev

**FreshRemind** adalah aplikasi web SaaS mobile-first untuk membantu rumah tangga dan mahasiswa kos mencatat stok bahan makanan/minuman, menerima pengingat otomatis **H-3 & H-1** sebelum kedaluwarsa, serta memantau rekap uang yang berhasil dihemat.

## Fitur Utama
- **Landing Page Mobile-First** (`index.html`):
  - Hero section dengan CTA jelas (*Coba Demo Gratis* & *Lihat Paket*).
  - Bagian Masalah & Solusi yang relevan untuk mahasiswa kos dan rumah tangga.
  - **Demo Interaktif (`localStorage`)**: Tambah item makanan, kategori, lokasi simpan, estimasi nilai, dan tanggal kedaluwarsa; otomatis menampilkan status warna (**Aman** / **Hampir Kedaluwarsa** / **Kedaluwarsa**), simulasi pengingat H-3/H-1, filter status, dan rekap penghematan.
  - **3 Paket Harga SaaS** dengan toggle Bulanan / Tahunan (Hemat 20%): *Paket Gratis / Trial*, *Paket Mahasiswa*, dan *Paket Keluarga*.
  - FAQ interaktif & Footer.
- **Checkout Manual Mode Demo** (`checkout.html`):
  - Banner jujur: **Mode Demo — Bukan Pembayaran Sungguhan**.
  - Alur 4 langkah: Data Pembeli & Ringkasan Pesanan -> Instruksi Pembayaran (`[REKENING]` & `[QRIS]` placeholder) -> Konfirmasi Bukti Bayar (upload file / catatan / tombol konfirmasi WhatsApp) -> Halaman **Pesanan Diterima** dengan status **Menunggu Konfirmasi Pembayaran**.

## Cara Menjalankan
Buka langsung `index.html` di browser, atau jalankan server lokal dari folder root repo:
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080/freshremind/`.
