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

| Bagian               | Teknologi                    |
| -------------------- | ---------------------------- |
| Bahasa               | TypeScript                   |
| Framework            | Next.js App Router           |
| Backend dan database | Supabase                     |
| Hosting/deploy       | Vercel                       |
| ORM                  | Prisma 7                     |
| Styling              | Tailwind CSS v4 + DaisyUI v5 |
| Test                 | Vitest                       |
| Package manager      | npm                          |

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

Supabase client server-side ada di `src/shared/supabase/server.ts`. Ia membaca URL dan publishable/anon key dari environment saat fungsi dipanggil; tanpa nilai tersebut, aplikasi tetap bisa dibangun, tetapi panggilan ke Supabase akan menampilkan kesalahan konfigurasi. Tabel bisnis diakses lewat Prisma (`src/shared/db/prisma.ts`), bukan lewat Supabase client. Jangan pernah menaruh `service_role` key di variabel `NEXT_PUBLIC_*` atau mengirimkannya ke browser.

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
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
DATABASE_URL=postgresql://postgres.your-project:***@aws-0-region.pooler.supabase.com:6543/postgres
DIRECT_URL=postgresql://postgres.your-project:***@aws-0-region.pooler.supabase.com:5432/postgres
```

Jalankan server pengembangan:

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Perintah lain:

```bash
npm run check        # format:check, lint:ci, typecheck, test:ci, build
npm run test
npm run format
npm run db:migrate
npm run db:deploy
```

## Deploy ke Vercel

Branch `production` di-deploy sebagai Production (https://sippo-id.vercel.app) dan branch `development` sebagai Preview (https://dev-sippo-id.vercel.app); branch lain tidak di-deploy. Database: `sippo-prod` untuk production dan `sippo-dev` untuk development. Detail setup, migrasi, dan keep-alive ada di [`docs/standards/DEPLOYMENT.md`](docs/standards/DEPLOYMENT.md).

Jangan commit `.env.local`, token, database password, atau Supabase `service_role` key.

## Struktur folder

Aturan lengkap ada di [`docs/standards/frontend/ARCHITECTURE.md`](docs/standards/frontend/ARCHITECTURE.md).

```text
src/
├── app/                      # Routing tipis: layout, page, loading, error, api/**/route.ts
├── proxy.ts                  # Next 16 proxy: refresh sesi Supabase
├── features/<fitur>/         # actions.ts, queries.ts, schemas.ts, components/, index.ts, server.ts
├── shared/
│   ├── api/                  # envelope API route
│   ├── db/prisma.ts          # singleton Prisma (server-only)
│   ├── lib/                  # cn, action-result
│   ├── supabase/             # env, client, server, middleware
│   └── ui/                   # atoms / molecules / organisms
└── generated/prisma/         # hasil prisma generate (gitignored)
prisma/                       # schema.prisma, migrations/
docs/standards/               # standard proyek
```

## Standard pengembangan

- [`docs/standards/WORKFLOW.md`](docs/standards/WORKFLOW.md): git, PR, quality gate
- [`docs/standards/DEPLOYMENT.md`](docs/standards/DEPLOYMENT.md): Vercel + Supabase
- [`docs/standards/frontend/`](docs/standards/frontend/): UI, struktur folder, form, styling
- [`docs/standards/backend/`](docs/standards/backend/): Prisma, Supabase, migrasi, Server Action, API route

## Dokumentasi dan koordinasi

Dokumen analisis dan desain sistem berada di repository terpisah:

- [sippo-system-analyst](https://github.com/sippo-project/sippo-system-analyst)

Requirement dan fitur produk mengikuti keputusan tim serta dokumentasi yang disetujui. Jangan menganggap kartu kapabilitas pada halaman awal sebagai fitur yang sudah berjalan.

## Kontribusi

Kerjakan perubahan pada branch terpisah dan ajukan Pull Request ke `development`. Pastikan `npm run check` lolos sebelum meminta review (lihat `docs/standards/WORKFLOW.md`).

## Lisensi

Lisensi belum ditentukan.
