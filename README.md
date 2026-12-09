# Lumière Beauty Studio — Next.js + Neon PostgreSQL

Website booking treatment salon dengan CRUD treatment, booking, riwayat, dan endpoint pemeriksaan database `/health`.

Preview Deployment - Lumiere Beauty Studio

## 1. Persiapan lokal

Pastikan Node.js versi 20 atau lebih baru sudah terpasang.

```bash
npm install
```

## 2. Buat database Neon

1. Buat project PostgreSQL di https://neon.tech.
2. Buka **SQL Editor** pada project Neon.
3. Salin seluruh isi `schema.sql`, lalu jalankan.
4. Buka **Connect** dan salin connection string (gunakan pooled connection string bila tersedia).
5. Buat file `.env.local` di folder project dan isi:

```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST/DB?sslmode=require"
```

Jangan mengunggah `.env.local` ke GitHub. File tersebut sudah diabaikan oleh `.gitignore`.

## 3. Jalankan website

```bash
npm run dev
```

Buka http://localhost:3000. Endpoint pemeriksaan database: http://localhost:3000/health.

## 4. Deploy ke Vercel

1. Push project ke repository GitHub.
2. Di Vercel pilih **Add New → Project**, lalu import repository.
3. Tambahkan environment variable `DATABASE_URL` pada Project Settings → Environment Variables. Isi dengan connection string Neon.
4. Deploy. Setiap push ke branch production (umumnya `main`) akan memicu deployment otomatis.
5. Coba buka `https://NAMA-PROJECT.vercel.app/health` dan pastikan respons menunjukkan `"database":"connected"`.

## Fitur

- Treatment: Create, Read, Update, Delete.
- Booking: membuat pemesanan, menampilkan riwayat, mengubah detail/status, dan menghapus.
- Validasi dasar form dan pencegahan pemesanan pada tanggal + jam yang sama.
- Data disimpan di Neon PostgreSQL.
- `/api/health` menguji koneksi database.

## Catatan pengembangan

Ini starter project tugas/demo, belum memiliki autentikasi admin maupun autentikasi pelanggan. Halaman Kelola Data sengaja dibuat terbuka agar alur CRUD mudah didemonstrasikan. Untuk penggunaan salon sungguhan, tambahkan login/otorisasi admin, verifikasi nomor pelanggan, dan aturan kapasitas slot berdasarkan durasi treatment. Pengecekan slot saat ini mencegah tanggal dan jam mulai yang sama, bukan menghitung tumpang tindih durasi layanan.
