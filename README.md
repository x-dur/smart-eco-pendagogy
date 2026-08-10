# Smart Eco-Pedagogy

A Next.js 14 app-router project for an eco-pedagogy learning platform.

## Cara Menjalankan

1. Buka terminal di folder proyek `smart-eco-pedagogy`.
2. Install dependencies:

```bash
npm install
```

3. Buat file `.env.local` di root project dengan isi:

```env
NEXT_PUBLIC_USE_MOCK=true
```

4. Jalankan development server:

```bash
npm run dev
```

5. Buka browser ke:

- `http://localhost:3000/login`

## Akun Demo

Gunakan salah satu akun di bawah ini untuk menguji role siswa, guru, dan admin.

| Role | Email | Password | Redirect |
| --- | --- | --- | --- |
| Siswa | `aulia@sdnmojorejo.sch.id` | `123456` | `/siswa/beranda` |
| Guru | `guru@sdnmojorejo.sch.id` | `guru123` | `/guru/beranda` |
| Admin | `admin@sdnmojorejo.sch.id` | `admin123` | `/admin/beranda` |

> Pastikan `NEXT_PUBLIC_USE_MOCK=true` agar login menggunakan mock data.

## Halaman Admin yang Telah Dibuat

- `app/(admin)/beranda/page.tsx` — Dashboard admin
- `app/(admin)/konten/page.tsx` — Manajemen konten pustaka
- `app/(admin)/pengguna/page.tsx` — Manajemen pengguna
- `app/(admin)/kurikulum/page.tsx` — Placeholder kurikulum

## Checklist Penerimaan (FR)

- FR-01: Kategori fase & semester ditangani oleh UI `app/(admin)/konten/page.tsx`.
- FR-02: Label konten lokal Kota Batu ditampilkan di daftar konten.
- FR-03: Modul dan komik ditangani di mock konten + dashboard siswa/pustaka.
- FR-04: Form upload konten admin hadir di `app/(admin)/konten/page.tsx`.
- FR-04.1: UI mendukung upload video/EPUB/PDF.
- FR-05: Misi PBL di halaman misi guru/siswa.
- FR-06: Jurnal refleksi implementasi siswa/guru.
- FR-07: Kuis siswa tersedia.
- FR-08: Dashboard sensor siswa tersedia.
- FR-09: Dashboard guru sudah ada.
- FR-10: Review jurnal guru sudah tersedia.
- FR-11: Ekspor laporan guru hadir di halaman laporan.
- FR-11.1: Behavior tracking di tipe laporan guru.

## Struktur Folder Penting

- `app/(auth)/login/page.tsx`
- `app/(admin)/beranda/page.tsx`
- `app/(admin)/konten/page.tsx`
- `app/(admin)/pengguna/page.tsx`
- `app/(guru)/misi/page.tsx`
- `app/(guru)/laporan/page.tsx`
- `app/(siswa)/pustaka/page.tsx`
- `mock/seed.ts`
- `stores/useAuthStore.ts`

## Testing

- Pastikan build sukses dengan:

```bash
npm run build
```

- Jalankan server lokal untuk verifikasi UI dan navigasi role.

## Compliance Summary

### Auth & Security
- UI login dan mock auth token/cookie telah diimplementasikan.
- Middleware melindungi route `/siswa`, `/guru`, dan `/admin`.
- `services/api.ts` menambahkan header `Authorization: Bearer <token>` untuk request API.
- Belum ada implementasi backend nyata untuk validasi kredensial, password hashing, JWT refresh, atau pengecekan role di endpoint.

### Student Learning Flow
- Siswa dapat login dan melihat dashboard ringkasan aktivitas.
- Tersedia halaman misi (`/siswa/misi`), jurnal refleksi (`/siswa/jurnal`), lembar pembiasaan (`/siswa/pembiasaan`), kuis (`/siswa/kuis`), dan sensor (`/siswa/sensor`).
- Aktifitas pengumpulan misi dan penyimpanan jurnal masih berbasis mock/UI; belum ada persistence backend.

### Admin Content Management
- Halaman admin konten (`/admin/konten`) tersedia dengan tabel konten dan modal upload.
- UI mendukung metadata judul, tipe konten, fase, topik, dan penandaan konten lokal.
- File upload belum terhubung ke storage/backend nyata.

### Teacher Monitoring
- Dashboard guru (`/guru/beranda`) tersedia.
- Halaman laporan guru (`/guru/laporan`) dan review jurnal (`/guru/jurnal`) tersedia sebagai UI.
- Proses komentar jurnal, penilaian misi, dan pembuatan kuis masih bersifat mock/placeholder.

### Sensor Integration
- Halaman sensor siswa tersedia.
- Belum ada endpoint backend IoT nyata atau mekanisme polling/WebSocket untuk update real-time.

## Implemented FR/UI Coverage
- FR-01, FR-01.1, FR-02, FR-03, FR-04, FR-04.1, FR-05, FR-06, FR-07, FR-08, FR-08.1, FR-09, FR-10, FR-11, FR-11.1 memiliki halaman UI di aplikasi.
- Sebagian besar FR yang menyebutkan API endpoint masih membutuhkan implementasi backend.

## Notes
- Jika Anda ingin, saya dapat melanjutkan dengan menambahkan mock API routes (`app/api/*`) untuk lebih mendekati dokumentasi backend yang disyaratkan.
