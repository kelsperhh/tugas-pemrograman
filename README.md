# PlantPal — Pengelola Perawatan Tanaman

Bagian dari tugas mata kuliah **Lab. Pemrograman** (UAS). Branch ini khusus berisi proyek **PlantPal**.

- **Live Demo:** https://rough-field-e829.rizkaapril47-8f5.workers.dev
- **Folder Proyek:** [`plantpal/`](./plantpal/)

## Deskripsi
Aplikasi web Pengelola Perawatan Tanaman berbasis HTML, CSS, dan JavaScript dengan penyimpanan `localStorage` untuk membantu pelajar, mahasiswa, dan pemula merawat tanaman secara terorganisasi, memantau jadwal penyiraman, serta mengetahui kebutuhan perawatan setiap tanaman.

## Fitur Utama
- **Dashboard:** Pesan sambutan sesuai waktu, ringkasan total tanaman, tanaman yang perlu disiram hari ini, tanaman terlambat disiram, serta jadwal penyiraman berikutnya. Dilengkapi daftar tanaman yang membutuhkan perhatian dan tombol **Sudah Disiram**.
- **Tanaman Saya (CRUD + LocalStorage):** Menampilkan koleksi tanaman dalam bentuk kartu dengan fitur pencarian dan filter jenis/status. Pengguna dapat menambah, melihat detail, mengedit, dan menghapus tanaman dengan validasi formulir serta dialog konfirmasi. Data tersimpan otomatis di `localStorage` dan dilengkapi 5 contoh data tanaman awal.
- **Jadwal Penyiraman:** Menghitung jadwal penyiraman berikutnya secara otomatis, mengelompokkan tanaman berdasarkan status **Terlambat Disiram**, **Perlu Disiram Hari Ini**, dan **Jadwal Penyiraman Mendatang**. Pengguna dapat mengatur frekuensi penyiraman dan memperbarui tanggal penyiraman melalui tombol **Sudah Disiram**.
- **Tips Perawatan Tanaman:** Panduan untuk pemula mengenai **Penyiraman**, **Sinar Matahari**, **Tanah**, dan **Perawatan Dasar**, dilengkapi fitur pencarian dan filter kategori.

## Cara Menjalankan
Buka [`plantpal/index.html`](./plantpal/index.html) langsung di browser atau jalankan server lokal:
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080/plantpal/`.
