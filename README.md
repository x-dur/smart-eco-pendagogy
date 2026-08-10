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
