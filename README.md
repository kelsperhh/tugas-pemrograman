# tugas-pemrograman

Repository ini berisi kumpulan proyek website untuk memenuhi tugas mata kuliah **Lab. Pemrograman** (syarat UAS). Setiap website ditempatkan di foldernya masing-masing agar terorganisasi dengan rapi dan tidak saling tumpang tindih.

- **Video Pemasaran (TikTok):** Seluruh video pemasaran website diunggah di TikTok dengan username **[@tugas.lab.pemrograman](https://www.tiktok.com/@tugas.lab.pemrograman)** (Live Link: https://www.tiktok.com/@tugas.lab.pemrograman)

---

## Daftar Proyek Website

| No | Nama Proyek | Folder | Live Demo | Status |
| --- | --- | --- | --- | --- |
| 1 | **SplitMate** — Pembagi Tagihan Otomatis | [`splitmate/`](./splitmate/) | https://splitmate.deanneisha8.workers.dev | ✅ Selesai |
| 2 | **PlantPal** — Pengelola Perawatan Tanaman | [`plantpal/`](./plantpal/) | https://rough-field-e829.rizkaapril47-8f5.workers.dev | ✅ Selesai |
| 3 | **ReceiptBox** — Digital Receipt & Warranty Organizer | [`receiptbox/`](./receiptbox/) | https://receiptbox.rikafbb.workers.dev/ | ✅ Selesai |
| 4 | **WhatToCook** — Food & Recipe Finder | [`whattocook/`](./whattocook/) | https://whattocook.farahnajla15.workers.dev | ✅ Selesai |
| 5 | **DailyEase** — Aplikasi Manajemen Kehidupan Pribadi Terpadu | [`dailyease/`](./dailyease/) | https://dailyease.chalistahasya.workers.dev | ✅ Selesai |

---

### 1. SplitMate (`splitmate/`)

**Live URL:** https://splitmate.deanneisha8.workers.dev

**Deskripsi:** Aplikasi web pembagi tagihan (*split bill*) otomatis berbasis HTML, CSS, dan JavaScript vanilla (`localStorage`) untuk memudahkan perhitungan patungan makan atau jalan bersama teman.

**Fitur Utama:**
- **Daftar Teman** — Tambah dan hapus nama teman (maksimal 4 teman pada paket Free, tak terbatas pada paket Pro).
- **Pesanan & Harga per Orang** — Catat item menu, harga, qty, serta pilih pemesan perorangan maupun patungan (*shared item*).
- **Pajak, Service Charge & Penyesuaian** — Input persentase PPN/Pajak, Service Charge, Diskon, dan Biaya Tambahan yang dibagi proporsional sesuai pesanan masing-masing.
- **Ringkasan Tagihan & Salin ke WhatsApp** — Rincian total per orang yang jelas lengkap dengan tombol *Copy to Clipboard* ke WhatsApp serta riwayat di `localStorage`.
- **Monetisasi Freemium & Midtrans Sandbox** — Paket SplitMate Pro (Rp 15.000) membuka batas teman & riwayat tak terbatas, fitur scan/upload foto struk simulasi, ekspor rincian (`.TXT`/`.CSV`), serta modal checkout (QRIS, GoPay, Virtual Account) dengan konfigurasi `MIDTRANS_PAYMENT_LINK` dan mode simulasi sandbox.

---

### 2. PlantPal (`plantpal/`)

**Live URL:** https://rough-field-e829.rizkaapril47-8f5.workers.dev

**Deskripsi:** Aplikasi web Pengelola Perawatan Tanaman berbasis HTML, CSS, dan JavaScript dengan penyimpanan `localStorage` untuk membantu pelajar, mahasiswa, dan pemula merawat tanaman secara terorganisasi, memantau jadwal penyiraman, serta mengetahui kebutuhan perawatan setiap tanaman.

**Fitur Utama:**
- **Dashboard:** Pesan sambutan sesuai waktu, ringkasan total tanaman, tanaman yang perlu disiram hari ini, tanaman terlambat disiram, serta jadwal penyiraman berikutnya. Dilengkapi daftar tanaman yang membutuhkan perhatian dan tombol **Sudah Disiram**.
- **Tanaman Saya (CRUD + LocalStorage):** Menampilkan koleksi tanaman dalam bentuk kartu dengan fitur pencarian dan filter jenis/status. Pengguna dapat menambah, melihat detail, mengedit, dan menghapus tanaman dengan validasi formulir serta dialog konfirmasi. Data tersimpan otomatis di `localStorage` dan dilengkapi 5 contoh data tanaman awal.
- **Jadwal Penyiraman:** Menghitung jadwal penyiraman berikutnya secara otomatis, mengelompokkan tanaman berdasarkan status **Terlambat Disiram**, **Perlu Disiram Hari Ini**, dan **Jadwal Penyiraman Mendatang**. Pengguna dapat mengatur frekuensi penyiraman dan memperbarui tanggal penyiraman melalui tombol **Sudah Disiram**.
- **Tips Perawatan Tanaman:** Panduan untuk pemula mengenai **Penyiraman**, **Sinar Matahari**, **Tanah**, dan **Perawatan Dasar**, dilengkapi fitur pencarian dan filter kategori.

---

### 3. ReceiptBox (`receiptbox/`)

**Live URL:** https://receiptbox.rikafbb.workers.dev/

**Deskripsi:** Aplikasi web Digital Receipt & Warranty Organizer berbasis HTML, CSS, dan JavaScript vanilla dengan `localStorage` untuk membantu pengguna menyimpan struk belanja digital, mengelola informasi barang, serta memantau masa berlaku garansi agar bukti pembelian lebih terorganisir dan mudah ditemukan.

**Fitur Utama:**
- **Penyimpanan Struk Digital** — Tambahkan informasi barang dan simpan data struk belanja secara digital.
- **Upload Foto Struk** — Unggah foto struk dengan dukungan format JPG, PNG, WEBP, dan GIF.
- **Pencarian & Filter** — Cari struk berdasarkan nama barang serta filter berdasarkan status garansi.
- **Pemantauan Garansi** — Tampilkan ringkasan garansi aktif, segera berakhir, dan kedaluwarsa.
- **Detail & Hapus Struk** — Lihat detail struk dan hapus data yang tidak diperlukan.
- **Persistensi Data** — Data tersimpan menggunakan `localStorage` sehingga tetap tersedia setelah halaman di-refresh.

---

### 4. WhatToCook (`whattocook/`)

**Live URL:** https://whattocook.farahnajla15.workers.dev

**Deskripsi:** Aplikasi web *Food & Recipe Finder* berbasis HTML, CSS, dan JavaScript vanilla (`localStorage`) untuk membantu pengguna menentukan menu makanan berdasarkan bahan yang tersedia di dapur sekaligus mengurangi bahan makanan terbuang (*zero-waste*).

**Fitur Utama:**
- **Input Bahan Makanan** — Tambah bahan secara manual dengan fitur *autocomplete*, input beberapa bahan sekaligus dipisah koma, tombol pilih cepat *Bahan Populer*, serta 3 preset cepat (*Isi Kulkas Anak Kos*, *Sisa Bahan Sarapan*, dan *Stok Sayur & Lauk*).
- **Rekomendasi Menu Otomatis** — Mengurutkan 18 resep berdasarkan persentase kecocokan bahan (`Siap Masak! 100%`, `Kurang 1-2 bahan`, dll.) lengkap dengan ringkasan menu yang siap dimasak.
- **Kategori & Filter Pencarian** — Filter kategori (`Sarapan`, `Makan Utama`, `Sup & Berkuah`, `Camilan`, `Minuman & Dessert`), pencarian nama menu atau bahan, filter tingkat kecocokan, serta prioritas masak cepat (≤ 15 menit).
- **Resep Sederhana & Daftar Bahan** — Modal detail resep menampilkan daftar bahan yang dibutuhkan (membedakan bahan yang sudah tersedia dan yang masih perlu disiapkan), langkah memasak sederhana, serta *Tips Zero-Waste*.
- **Favorit & Daftar Belanja** — Simpan resep favorit dan masukkan bahan yang kurang ke Daftar Belanja (`localStorage`) lengkap dengan fitur centang dan salin daftar.

---

### 5. DailyEase (`dailyease/`)

**Live URL:** https://dailyease.chalistahasya.workers.dev

**Deskripsi:** Platform web SaaS berbasis HTML, CSS, dan JavaScript vanilla (`localStorage`) untuk mengelola kebutuhan sehari-hari dalam satu tempat.

**Fitur Utama:**
- **Food Expiry Tracker** — Pemantauan tanggal kedaluwarsa makanan (Segar, Segera Kedaluwarsa, Kedaluwarsa).
- **Maintenance Reminder** — Jadwal dan riwayat perawatan rutin barang harian.
- **Packing Checklist** — Daftar barang bawaan yang dapat dicentang dan digunakan kembali.
- **Product Care Guide** — Panduan simbol label pakaian dan perawatan barang pribadi.
- **Pickup Reminder** — Pengingat jadwal dan lokasi pengambilan barang/jasa.
- **Fitur Pendukung:** Smart Priority Dashboard, Quick Add, Weekly Life Overview, Digital Item Profile, Archive & History, serta halaman Checkout Manual Mode Demo (`dailyease/checkout.html`).

---

## Panduan Kontribusi Tim (Agar Tidak Tumpang Tindih)
1. Buat folder baru di root repository sesuai nama proyek masing-masing (misal: `nama-website/`).
2. Simpan semua file (`index.html`, `css/`, `js/`, dll.) di dalam folder tersebut menggunakan path relatif.
3. Setelah selesai, tambahkan baris proyek kamu pada tabel **Daftar Proyek Website** di `README.md` ini.
