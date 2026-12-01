# tugas-pemrograman
untuk mengerjakan tugas mata kuliah Lab. Pemrograman guna memenuhi syarat UAS

---

## Daftar Proyek Website

Repository ini berisi kumpulan proyek website kelompok yang dipisahkan per folder agar tidak saling tumpang tindih:

| No | Nama Proyek | Folder | Live Website | Deskripsi Singkat |
| --- | --- | --- | --- | --- |
| 1 | **FreshRemind** | [`freshremind/`](./freshremind/README.md) | [Buka Website](https://freshremind.chalistahasya.workers.dev) | Website SaaS pencatat stok makanan & pengingat kedaluwarsa otomatis |
| 2 | **ReceiptBox — Digital Receipt Organizer** | [`ReceiptBox/`](./ReceiptBox/README.md) | — (belum tersedia) | Aplikasi web pencatat struk belanja digital & pemantau masa berlaku garansi barang *(Status: Dalam Pengembangan)* |
| 3 | *Web 3* | *(belum ditambahkan)* | — | — |
| 4 | *Web 4* | *(belum ditambahkan)* | — | — |
| 5 | *Web 5* | *(belum ditambahkan)* | — | — |

## Cara Menjalankan Lokal
Jalankan server statis sederhana dari folder root repository:
```bash
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080/<nama-folder>/` di browser (contoh: `http://localhost:8080/freshremind/`).
