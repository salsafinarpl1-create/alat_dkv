# Peminjaman & Inventaris Lab DKV (XII RPL 1)

Aplikasi web berbasis Next.js dan Supabase untuk mengelola inventaris peralatan laboratorium Desain Komunikasi Visual (DKV) serta memproses permohonan peminjaman oleh siswa secara digital dan terstruktur.

## 1. Nama Aplikasi dan Alamat Vercel

- **Nama Aplikasi:** Peminjaman Alat Lab DKV
- **Alamat Vercel (URL):** [https://alat-dkv-wine.vercel.app/](https://alat-dkv-wine.vercel.app/)
- **Alamat Github: ** [https://github.com/salsafinarpl1-create/alat_dkv](https://github.com/salsafinarpl1-create/alat_dkv)

## 2. Cara Menjalankan di Laptop (Lokal)

Ikuti langkah-langkah berikut untuk menjalankan proyek ini di komputer lokal Anda:

1. **Clone repositori** atau buka folder proyek di terminal (VS Code).
2. **Install dependensi** dengan perintah:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan
   npm run dev
4. **Buat file `.env.local`** di root direktori proyek, lalu isi variabel lingkungan berikut (tanpa nilai aslinya):
   - `NEXT_PUBLIC_SUPABASE_URL=`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY=`
   - `SUPABASE_SERVICE_ROLE_KEY=`
   - `ADMIN_SECRET_KEY=adminlabdkv`

## 3, Daftar Halaman dan Fungsinya

/(Beranda / Katalog Utama): Menampilkan daftar peralatan lab yang tersedia beserta status ketersediaan dan tombol untuk mengajukan peminjaman.

/admin/login: Halaman khusus autentikasi masuk bagi pengurus lab atau guru piket (admin).

/admin (Dashboard Peminjaman): Dasbor utama admin untuk memantau, memfilter (Semua, Menunggu, Disetujui, Dikembalikan, Ditolak), menyetujui, menyerahkan, atau menerima kembali alat dari peminjam.

/admin/alat (Kelola Inventaris): Halaman manajemen stok alat, mengubah status aktif/nonaktif, serta menghapus data alat dari sistem.

/admin/alat/tambah: Halaman khusus untuk menginput dan menyimpan data peralatan baru ke dalam inventaris lab.

## 4, Aturan Bisnis dan Lapisan Penerapannya

Validasi Sesi Admin: Setiap tindakan manajemen data (tambah, hapus, ubah status) divalidasi pada lapisan server (Server Actions & Middleware) untuk memastikan hanya admin terotentikasi yang dapat mengaksesnya.

Aturan Stok & Peminjaman:

Jumlah unit stok yang dipinjam tidak boleh melebihi batas stok aktif yang tersedia di inventaris (lapisan server).

Status peminjaman melewati alur yang ketat: menunggu ➔ dipinjam (diserahkan) ➔ dikembalikan atau ditolak (lapisan basis data & server).

## 5, Keamanan (Security)

Kunci & Variabel Rahasia yang Dipakai: Menggunakan SUPABASE_SERVICE_ROLE_KEY untuk operasi database administratif dan ADMIN_SECRET_KEY untuk validasi kata sandi admin di sisi server.

Pengamanan RLS (Row Level Security):

Tabel alat dan peminjaman_alat di Supabase dilindungi oleh aturan RLS.

Akses tulis/mutasi data (INSERT, UPDATE, DELETE) ditutup rapat dari sisi klien publik dan hanya diizinkan melalui Server Actions yang menggunakan kredensial admin terverifikasi.

## 6, Masalah yang Ditemui, Gejala, Penyebab, dan Perbaikan

Masalah: Error prerendering saat build di Next.js (Route encountered runtime data during prerendering).

Gejala: Muncul error cookies() atau headers() diakses di luar <Suspense> saat proses build atau runtime.

Penyebab: Next.js mencoba melakukan prerender statis pada halaman dinamis yang memerlukan pembacaan kuki sesi admin.

Perbaikan: Menambahkan konfigurasi dinamis export const instant = false; pada halaman terkait agar rute ditangani secara dynamic/blocking secara aman.

## 7, Bagian yang Belum Selesai

Fitur ekspor laporan rekapitulasi data peminjaman ke format PDF atau Excel (.xlsx) untuk arsip bulanan laboratorium DKV.
