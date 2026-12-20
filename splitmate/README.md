# SplitMate — Pembagi Tagihan Otomatis

**SplitMate** adalah aplikasi web berbasis HTML, CSS, dan JavaScript murni (*vanilla*) yang membantu menghitung pembagian tagihan (*split bill*) saat makan atau jalan bersama teman secara cepat, transparan, dan akurat—tanpa ribet menghitung manual.

## Fitur Utama

1. **Input Daftar Teman**
   - Tambah dan hapus nama teman yang ikut makan atau jalan bersama.
   - Paket Free mendukung hingga **4 teman**, sedangkan **SplitMate Pro** mendukung jumlah teman tak terbatas.
2. **Input Pesanan & Harga per Orang**
   - Catat nama menu, harga satuan, dan jumlah (`Qty`).
   - Pilih pemesan untuk setiap item, baik pesanan perorangan maupun pesanan patungan (*shared item*) yang otomatis dibagi rata.
3. **Pajak, Service Charge & Penyesuaian Proporsional**
   - Atur persentase **PPN/Pajak** (misal `10%` atau `11%`) dan **Service Charge** (misal `5%`), serta opsi **Diskon** dan **Biaya Tambahan / Ongkir**.
   - Seluruh pajak, service, diskon, dan biaya tambahan otomatis dibagi secara **proporsional** berdasarkan total pesanan masing-masing teman.
4. **Ringkasan Tagihan & Salin ke WhatsApp**
   - Menampilkan rincian total per orang (subtotal pesanan + porsi pajak & service + penyesuaian) secara real-time.
   - Tombol **"Salin Rincian ke WhatsApp"** untuk menyalin format pesan siap kirim ke grup.
   - Riwayat split bill tersimpan otomatis di `localStorage` (maksimal 2 riwayat pada paket Free, tak terbatas pada paket Pro).
5. **Monetisasi Freemium & Simulasi Midtrans Sandbox**
   - Upgrade ke **SplitMate Pro (Rp 15.000)** untuk membuka batas teman & riwayat tak terbatas, **Scan / Upload Foto Struk (Simulasi)**, serta **Ekspor Rincian (.TXT & .CSV)**.
   - Modal checkout mendukung pilihan **QRIS**, **GoPay**, dan **Virtual Account** yang terhubung ke variabel konfigurasi `MIDTRANS_PAYMENT_LINK` di `js/config.js`, lengkap dengan tombol **"Simulasi Pembayaran Berhasil (Sandbox Mode)"** untuk mengaktifkan status PRO di `localStorage`.

## Struktur Folder

```text
splitmate/
├── index.html        # Halaman utama aplikasi SplitMate
├── css/
│   └── styles.css    # Desain modern, clean, dan responsif (mobile-friendly)
├── js/
│   ├── config.js     # Konfigurasi batas Free/Pro & MIDTRANS_PAYMENT_LINK
│   ├── storage.js    # Pengelolaan localStorage (draft, riwayat, status PRO)
│   ├── calculator.js # Mesin perhitungan proporsional & formatter WhatsApp/TXT/CSV
│   └── app.js        # Kontroler UI, modal checkout Midtrans & simulasi scan struk
└── README.md         # Dokumentasi proyek SplitMate
```

## Cara Menjalankan

Karena menggunakan HTML, CSS, dan JavaScript murni tanpa proses build, aplikasi dapat dijalankan langsung dengan salah satu cara berikut:

1. **Buka langsung di browser**:
   - Buka file `splitmate/index.html` melalui browser modern (Chrome, Edge, Firefox, atau Safari).
2. **Jalankan melalui local web server** (opsional, dari root repository):
   ```bash
   npx serve splitmate
   ```
   atau menggunakan Python:
   ```bash
   python -m http.server 8080 --directory splitmate
   ```
   Lalu buka `http://localhost:8080` di browser.

## Konfigurasi Midtrans Payment Link

Untuk mengubah tautan pembayaran Midtrans Sandbox, edit variabel `MIDTRANS_PAYMENT_LINK` pada file `splitmate/js/config.js`:

```js
const MIDTRANS_PAYMENT_LINK = "https://app.sandbox.midtrans.com/payment-links/splitmate-pro-sandbox-15k";
```
