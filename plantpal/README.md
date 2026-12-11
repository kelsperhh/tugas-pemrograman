# PlantPal — Pengelola Perawatan Tanaman

**PlantPal** adalah aplikasi web berbahasa Indonesia untuk membantu pelajar, mahasiswa, dan pemula merawat tanaman agar tidak lupa menyiram dan memperhatikan kebutuhan tanamannya.

## Fitur Utama

- **Beranda (Dashboard)**:
  - Pesan sambutan ramah sesuai waktu.
  - Ringkasan total tanaman, tanaman yang perlu disiram hari ini, tanaman terlambat disiram, dan jadwal penyiraman berikutnya.
  - Daftar cepat tanaman yang membutuhkan perhatian hari ini lengkap dengan tombol **Sudah Disiram**.
- **Tanaman Saya (CRUD + LocalStorage)**:
  - Menampilkan daftar tanaman dalam bentuk kartu dengan pencarian dan filter jenis/status.
  - Menambah tanaman baru (nama, jenis, tanggal ditambahkan, frekuensi penyiraman, tanggal terakhir disiram, foto opsional, dan catatan perawatan) dengan validasi formulir.
  - Melihat detail tanaman, mengedit data tanaman, dan menghapus tanaman dengan dialog konfirmasi.
  - Penyimpanan otomatis ke `localStorage` beserta 5 contoh data tanaman awal.
- **Jadwal Penyiraman**:
  - Perhitungan tanggal penyiraman berikutnya secara otomatis.
  - Pengelompokan status: **Terlambat Disiram**, **Perlu Disiram Hari Ini**, dan **Jadwal Penyiraman Mendatang**.
  - Pengaturan frekuensi penyiraman langsung per tanaman (`-` / `+` hari) dan tombol **Sudah Disiram** yang otomatis memperbarui tanggal terakhir disiram dan jadwal berikutnya.
- **Tips Perawatan Tanaman**:
  - Panduan sederhana untuk pemula dalam kategori **Penyiraman**, **Sinar Matahari**, **Tanah**, dan **Perawatan Dasar**, dilengkapi pencarian dan filter kategori.

## Struktur Folder

```text
plantpal/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    ├── data.js
    └── app.js
```

## Cara Menjalankan

Jalankan server statis dari folder root repository:

```bash
python3 -m http.server 8080
```

Lalu buka `http://localhost:8080/plantpal/` di browser.
