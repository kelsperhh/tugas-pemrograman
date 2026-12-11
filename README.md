# ReceiptBox — Digital Receipt & Warranty Organizer

Bagian dari tugas mata kuliah **Lab. Pemrograman** (UAS). Branch ini khusus berisi proyek **ReceiptBox**.

- **Live Demo:** https://receiptbox.rikafbb.workers.dev/
- **Folder Proyek:** [`receiptbox/`](./receiptbox/)

## Deskripsi
Aplikasi web Digital Receipt & Warranty Organizer berbasis HTML, CSS, dan JavaScript vanilla dengan `localStorage` untuk membantu pengguna menyimpan struk belanja digital, mengelola informasi barang, serta memantau masa berlaku garansi agar bukti pembelian lebih terorganisir dan mudah ditemukan.

## Fitur Utama
- **Penyimpanan Struk Digital** — Tambahkan informasi barang dan simpan data struk belanja secara digital.
- **Upload Foto Struk** — Unggah foto struk dengan dukungan format JPG, PNG, WEBP, dan GIF.
- **Pencarian & Filter** — Cari struk berdasarkan nama barang serta filter berdasarkan status garansi.
- **Pemantauan Garansi** — Tampilkan ringkasan garansi aktif, segera berakhir, dan kedaluwarsa.
- **Detail & Hapus Struk** — Lihat detail struk dan hapus data yang tidak diperlukan.
- **Persistensi Data** — Data tersimpan menggunakan `localStorage` sehingga tetap tersedia setelah halaman di-refresh.

## Cara Menjalankan
Buka [`receiptbox/index.html`](./receiptbox/index.html) langsung di browser atau jalankan server lokal:
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080/receiptbox/`.
