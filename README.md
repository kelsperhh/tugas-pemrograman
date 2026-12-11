# WhatToCook — Food & Recipe Finder

Bagian dari tugas mata kuliah **Lab. Pemrograman** (UAS). Branch ini khusus berisi proyek **WhatToCook**.

- **Live Demo:** https://whattocook.farahnajla15.workers.dev
- **Folder Proyek:** [`whattocook/`](./whattocook/)

## Deskripsi
Aplikasi web *Food & Recipe Finder* berbasis HTML, CSS, dan JavaScript vanilla (`localStorage`) untuk membantu pengguna menentukan menu makanan berdasarkan bahan yang tersedia di dapur sekaligus mengurangi bahan makanan terbuang (*zero-waste*).

## Fitur Utama
- **Input Bahan Makanan** — Tambah bahan secara manual dengan fitur *autocomplete*, input beberapa bahan sekaligus dipisah koma, tombol pilih cepat *Bahan Populer*, serta 3 preset cepat (*Isi Kulkas Anak Kos*, *Sisa Bahan Sarapan*, dan *Stok Sayur & Lauk*).
- **Rekomendasi Menu Otomatis** — Mengurutkan 18 resep berdasarkan persentase kecocokan bahan (`Siap Masak! 100%`, `Kurang 1-2 bahan`, dll.) lengkap dengan ringkasan menu yang siap dimasak.
- **Kategori & Filter Pencarian** — Filter kategori (`Sarapan`, `Makan Utama`, `Sup & Berkuah`, `Camilan`, `Minuman & Dessert`), pencarian nama menu atau bahan, filter tingkat kecocokan, serta prioritas masak cepat (≤ 15 menit).
- **Resep Sederhana & Daftar Bahan** — Modal detail resep menampilkan daftar bahan yang dibutuhkan (membedakan bahan yang sudah tersedia dan yang masih perlu disiapkan), langkah memasak sederhana, serta *Tips Zero-Waste*.
- **Favorit & Daftar Belanja** — Simpan resep favorit dan masukkan bahan yang kurang ke Daftar Belanja (`localStorage`) lengkap dengan fitur centang dan salin daftar.

## Cara Menjalankan
Buka [`whattocook/index.html`](./whattocook/index.html) langsung di browser atau jalankan server lokal:
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080/whattocook/`.
