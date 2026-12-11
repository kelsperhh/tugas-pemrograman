# ReceiptBox — Digital Receipt & Warranty Organizer

**ReceiptBox** adalah aplikasi web statis berbasis HTML, CSS, dan vanilla JavaScript untuk menyimpan, mencari, dan mengelola struk belanja digital beserta masa berlaku garansi barang.

## Struktur Folder

```text
ReceiptBox/
├── README.md          # Dokumentasi aplikasi ReceiptBox
├── index.html         # Halaman utama dashboard, form, daftar struk & modal detail
├── css/
│   └── styles.css     # Stylesheet dashboard responsif (tema Putih, Navy, Biru)
└── js/
    ├── storage.js     # Modul persistensi localStorage (prefix receiptbox_) & data demo
    └── app.js         # Modul UI, validasi form, upload preview, pencarian, filter & modal
```

## Fitur Utama

1. **Dashboard Ringkasan**: Menampilkan total jumlah struk, total nilai belanja, jumlah garansi aktif, serta indikator pemakaian `localStorage`.
2. **Form Tambah Struk & Validasi**: Input nama barang, nama toko, tanggal pembelian, harga, tanggal berakhir garansi (opsional), dan catatan.
3. **Upload Foto Struk + Preview**: Mendukung klik maupun *drag-and-drop* untuk file gambar (`JPG`, `PNG`, `WEBP`, `GIF`) dengan batas ukuran maksimal **1,5 MB** dan pratinjau langsung sebelum disimpan.
4. **Daftar Struk & Pengurutan**: Menampilkan daftar struk beserta status garansi, hitung mundur sisa hari, thumbnail struk, serta opsi pengurutan (*Terbaru Dibeli*, *Terlama Dibeli*, *Garansi Terdekat*, *Harga Tertinggi*).
5. **Pencarian & Filter Status Garansi**:
   - Pencarian real-time berdasarkan **nama barang**.
   - Filter status garansi:
     - **Aktif**: sisa masa garansi > 30 hari
     - **Segera Berakhir**: sisa masa garansi 0–30 hari
     - **Kedaluwarsa**: tanggal garansi sudah lewat (`< 0` hari)
6. **Modal Detail & Hapus Struk**: Menampilkan seluruh detail pembelian, catatan, foto struk ukuran penuh, dan konfirmasi sebelum menghapus data.
7. **Persistensi Lokal (`localStorage`)**: Seluruh data tersimpan menggunakan prefix key `receiptbox_` (`receiptbox_receipts_v1` dan `receiptbox_seeded_v1`) sehingga tetap bertahan setelah browser di-refresh. Tersedia juga tombol **Reset Data Demo** pada sidebar.

## Cara Menjalankan

Dari folder root repository (`tugas-pemrograman/`), jalankan server statis sederhana:

```bash
python3 -m http.server 8080
```

Lalu buka di browser:

```text
http://localhost:8080/ReceiptBox/
```

Atau buka file `ReceiptBox/index.html` langsung di browser.
