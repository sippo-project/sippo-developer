<div align="center">

# SIPPO

### Sistem Informasi Pengajuan dan Pengelolaan Operasional

Satu ruang digital untuk membantu tim bekerja lebih tertata dan berkolaborasi dalam proses operasional.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-backend-3FCF8E?logo=supabase&logoColor=white)](https://supabase.com/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com/)

</div>

---

## Tentang SIPPO

SIPPO adalah aplikasi yang sedang dibangun untuk mendukung pengajuan dan pengelolaan operasional. Repository ini menjadi fondasi teknis untuk pengembangan web menggunakan Next.js dan TypeScript.

> Status saat ini: fondasi Next.js tersedia. Fitur bisnis, autentikasi, dan skema data Supabase belum diimplementasikan.

## Tech stack

| Bagian               | Teknologi          |
| -------------------- | ------------------ |
| Bahasa               | TypeScript         |
| Framework            | Next.js App Router |
| Backend dan database | Supabase           |
| Hosting/deploy       | Vercel             |
| Package manager      | npm                |

## Gambaran arsitektur

```mermaid
flowchart LR
    U[Pengguna] -->|HTTPS| V[Vercel]
    V --> N[Next.js App Router<br/>TypeScript]
    N -->|Supabase client<br/>via server| S[Supabase]
    S --> DB[(Postgres)]
    S --> AU[Supabase Auth<br/>jika diperlukan]
    S --> ST[Supabase Storage<br/>jika diperlukan]
    GH[GitHub repository] -->|Integrasi deploy| V
```

Supabase client server-side ada di `src/lib/supabase/server.ts`. Ia membaca URL dan publishable/anon key dari environment saat fungsi dipanggil; tanpa nilai tersebut, aplikasi tetap bisa dibangun, tetapi panggilan ke Supabase akan menampilkan kesalahan konfigurasi. Jangan pernah menaruh `service_role` key di variabel `NEXT_PUBLIC_*` atau mengirimkannya ke browser.

## Menjalankan secara lokal

### Prasyarat

- Node.js 20.9 atau lebih baru (sesuai kebutuhan Next.js 16)
- npm
- Project Supabase hanya diperlukan bila mulai menghubungkan data

### Instalasi

```bash
git clone https://github.com/sippo-project/sippo-developer.git
cd sippo-developer
npm ci
cp .env.example .env.local
```

Isi `.env.local` jika project Supabase sudah tersedia:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Jalankan server pengembangan:

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Perintah lain:

```bash
npm run lint
npm run build
npm start
```

## Deploy ke Vercel

1. Import repository `sippo-project/sippo-developer` ke Vercel.
2. Pilih framework preset **Next.js** (juga dinyatakan di `vercel.json`).
3. Tambahkan `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di Vercel Project Settings → Environment Variables saat integrasi Supabase diperlukan.
4. Deploy. Vercel dapat membuat preview deployment untuk perubahan branch/PR sesuai integrasi GitHub yang diaktifkan.

Jangan commit `.env.local`, token, database password, atau Supabase `service_role` key. Gunakan pengaturan environment Vercel untuk setiap environment.

## Struktur folder

```text
sippo-developer/
├── app/                         # Routing dan kerangka halaman Next.js
│   ├── layout.tsx               # Root layout dan metadata
│   ├── page.tsx                 # Route beranda (/)
│   └── globals.css              # Gaya global
├── src/
│   ├── features/                # UI dan logika yang khusus untuk satu fitur
│   │   └── home/                # Implementasi halaman beranda
│   │       ├── HomePage.tsx
│   │       └── HomePage.module.css
│   └── shared/                  # Kode yang digunakan lintas fitur
│       ├── components/          # Komponen UI bersama
│       ├── hooks/               # React hooks bersama
│       ├── lib/
│       │   └── supabase/        # Integrasi Supabase server-side
│       ├── types/               # Tipe TypeScript bersama
│       └── utils/               # Fungsi utilitas bersama
├── public/                      # Aset statis
├── .env.example                 # Template variabel, tanpa kredensial
├── next.config.ts
├── package.json
├── vercel.json
└── README.md
```

`app/` berisi file routing sesuai konvensi Next.js. Implementasi fitur ditempatkan di `src/features/<nama-fitur>/`; kode yang benar-benar dipakai lintas fitur masuk ke `src/shared/`. Tambahkan folder fitur seperti `auth/`, `organization/`, `submissions/`, atau `operations/` saat mulai mengerjakannya, bukan sebagai placeholder kosong. Alias `@/` mengarah ke `src/`.

Di dalam sebuah fitur, letakkan komponen, style, dan logika spesifik fitur secara berdekatan. Pindahkan kode ke `shared/` hanya ketika ada pemakaian lintas fitur.

**Konvensi penamaan:** folder fitur menggunakan `kebab-case`; komponen React menggunakan `PascalCase.tsx`; hook menggunakan `useNama.ts`; utilitas dan modul non-React menggunakan `camelCase.ts`.

Contoh pengembangan berikutnya (belum dibuat):

```text
src/features/organization/
├── components/
├── hooks/
├── services/
└── types.ts
```

Buat subfolder di dalam fitur hanya saat ada file yang membutuhkannya; tidak perlu membuat struktur kosong terlebih dahulu.

**Aturan dependensi:** fitur boleh menggunakan `shared/`, tetapi `shared/` tidak boleh mengimpor dari fitur. Dengan begitu, kode bersama tidak bergantung pada detail satu fitur.

Konfigurasi TypeScript `@/*` menunjuk ke `src/*`; contoh impor: `import { createClient } from "@/shared/lib/supabase/server"`.

#### Lokasi penting

| Jenis kode                          | Lokasi                       |
| ----------------------------------- | ---------------------------- |
| URL, layout, metadata               | `app/`                       |
| Halaman beranda                     | `src/features/home/`         |
| Fitur domain                        | `src/features/<nama-fitur>/` |
| Komponen/hook/utilitas lintas fitur | `src/shared/`                |
| Integrasi Supabase server-side      | `src/shared/lib/supabase/`   |
| Gambar dan aset statis              | `public/`                    |

## Dokumentasi dan koordinasi

Dokumen analisis dan desain sistem berada di repository terpisah:

- [sippo-system-analyst](https://github.com/sippo-project/sippo-system-analyst)

Requirement dan fitur produk mengikuti keputusan tim serta dokumentasi yang disetujui. Jangan menganggap kartu kapabilitas pada halaman awal sebagai fitur yang sudah berjalan.

## Kontribusi

Kerjakan perubahan pada branch terpisah dan ajukan Pull Request ke branch integrasi organisasi sesuai aturan tim. Pastikan `npm run lint` dan `npm run build` lolos sebelum meminta review.

## Lisensi

Repository ini bersifat private dan digunakan oleh tim SIPPO.
