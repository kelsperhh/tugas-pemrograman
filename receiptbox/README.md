# ReceiptBox — Digital Receipt & Warranty Organizer (SaaS)

**ReceiptBox** adalah aplikasi web SaaS berbasis HTML, CSS, dan vanilla JavaScript untuk menyimpan dan mengelola struk belanja digital, memantau masa berlaku garansi barang, menyediakan alur langganan checkout manual (Mode Demo), serta mencatat insight kunjungan, klik pesan/bayar, dan pembelian.

## Struktur Folder

```text
ReceiptBox/
├── README.md          # Dokumentasi aplikasi ReceiptBox
├── index.html         # Dashboard struk, form tambah, dropdown filter, paket SaaS & panel insight
├── checkout.html      # Halaman checkout manual 4 langkah (Mode Demo — Bukan Pembayaran Sungguhan)
├── css/
│   └── styles.css     # Stylesheet dashboard & checkout responsif (tema Putih, Navy, Biru)
└── js/
    ├── plans.js       # Data paket SaaS (Gratis, Pro, Bisnis) & helper format harga
    ├── analytics.js   # Pelacakan kunjungan, sumber iklan (UTM), klik pesan, dan pembelian
    ├── storage.js     # Modul persistensi localStorage (prefix receiptbox_) & data demo
    ├── app.js         # Logika UI dashboard, validasi ketat huruf/angka, pencarian pintar & modal
    └── checkout.js    # Logika checkout manual 4 tahap & konfirmasi bukti bayar
```

## Fitur Utama

1. **Dashboard Ringkasan**: Menampilkan total jumlah struk, total nilai belanja, jumlah garansi aktif, serta indikator pemakaian `localStorage`.
2. **Dropdown Lengkap**:
   - Dropdown **Kategori Barang** pada form dan filter daftar struk.
   - Dropdown **Durasi Garansi** (`Tanpa Garansi`, `3 Bulan`, `6 Bulan`, `1 Tahun`, `2 Tahun`, `Manual`) yang otomatis menghitung tanggal berakhir garansi.
   - Dropdown **Filter Status Garansi** dan **Pengurutan**.
   - Dropdown **Paket Langganan** & **Siklus Tagihan** di halaman `checkout.html`.
3. **Validasi Ketat Huruf/Angka & Pencarian Pintar**:
   - Input `Nama Toko` dan `Nama Pemesan` hanya menerima **huruf dan spasi**; `Nama Barang` wajib mengandung huruf.
   - Input `Harga` dan `Nomor WhatsApp` hanya menerima **angka (`0–9`)**.
   - Pencarian otomatis mendeteksi mode query: mengetik **huruf** mencari berdasarkan nama barang/toko/kategori, sedangkan mengetik **angka** mencari berdasarkan harga/tanggal.
4. **Upload Foto Struk + Preview**: Mendukung klik maupun *drag-and-drop* (`JPG`, `PNG`, `WEBP`, `GIF`, maks. 1,5 MB).
5. **Alur Pembayaran SaaS (Checkout Manual — Mode Demo)**:
   - 4 tahap: Pilih Paket & Data Pembeli → Instruksi Pembayaran (`[REKENING]` & `[QRIS]` placeholder) → Konfirmasi Bukti Bayar / WhatsApp → Pesanan Diterima berstatus **Menunggu Konfirmasi Pembayaran**.
6. **Panel Insight & Analitik**:
   - Mencatat **kunjungan** (termasuk `?utm_source=tiktok|instagram|threads`), **klik tombol pesan/bayar**, dan **pembelian checkout**.
   - Mendukung ekspor **CSV / JSON** serta URL webhook opsional (mis. Google Apps Script / Cloudflare Worker) untuk rekap terpusat lintas pengunjung.

## Cara Menjalankan

Dari folder root repository (`tugas-pemrograman/`), jalankan server statis sederhana:

```bash
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080/ReceiptBox/` di browser.
