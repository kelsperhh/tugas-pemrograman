# SplitMate — Pembagi Tagihan Otomatis

Bagian dari tugas mata kuliah **Lab. Pemrograman** (UAS). Branch ini khusus berisi proyek **SplitMate**.

- **Live Demo:** https://splitmate.deanneisha8.workers.dev
- **Folder Proyek:** [`splitmate/`](./splitmate/)

## Deskripsi
Aplikasi web pembagi tagihan (*split bill*) otomatis berbasis HTML, CSS, dan JavaScript vanilla (`localStorage`) untuk memudahkan perhitungan patungan makan atau jalan bersama teman.

## Fitur Utama
- **Daftar Teman** — Tambah dan hapus nama teman (maksimal 4 teman pada paket Free, tak terbatas pada paket Pro).
- **Pesanan & Harga per Orang** — Catat item menu, harga, qty, serta pilih pemesan perorangan maupun patungan (*shared item*).
- **Pajak, Service Charge & Penyesuaian** — Input persentase PPN/Pajak, Service Charge, Diskon, dan Biaya Tambahan yang dibagi proporsional sesuai pesanan masing-masing.
- **Ringkasan Tagihan & Salin ke WhatsApp** — Rincian total per orang yang jelas lengkap dengan tombol *Copy to Clipboard* ke WhatsApp serta riwayat di `localStorage`.
- **Monetisasi Freemium & Midtrans Sandbox** — Paket SplitMate Pro (Rp 15.000) membuka batas teman & riwayat tak terbatas, fitur scan/upload foto struk simulasi, ekspor rincian (`.TXT`/`.CSV`), serta modal checkout (QRIS, GoPay, Virtual Account) dengan konfigurasi `MIDTRANS_PAYMENT_LINK` dan mode simulasi sandbox.

## Cara Menjalankan
Buka [`splitmate/index.html`](./splitmate/index.html) langsung di browser atau jalankan server lokal:
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080/splitmate/`.
