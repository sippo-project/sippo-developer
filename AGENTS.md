# SIPPO — panduan agent

Aplikasi Next.js 16 (App Router) + Prisma 7 + Supabase, deploy di Vercel, package manager npm. **Bukan Laravel.**

## Next.js versi ini berbeda

Baca dokumen versi terpasang di `node_modules/next/dist/docs/` sebelum menulis kode Next.js (mis. `src/proxy.ts` menggantikan `middleware.ts`). Perhatikan pesan deprecation.

## Standard proyek

- Workflow git & quality gate: `docs/standards/WORKFLOW.md`.
- Deploy (Vercel + Supabase, migrasi, keep-alive): `docs/standards/DEPLOYMENT.md`.
- Frontend (UI, struktur folder, form, styling): `docs/standards/frontend/`.
- Backend (Prisma, Supabase, migrasi, Server Action, API route): `docs/standards/backend/`.
- Referensi desain: `docs/design/` (prototype HTML; token warna di `style.css`).

## Perintah

```sh
npm ci
npm run dev
npm run check   # format:check, lint:ci, typecheck, test:ci, build
```

## Larangan

- Jangan commit `.env*` (kecuali `.env.example`) atau `src/generated/`.
- Jangan migrasi/reset database Supabase bersama tanpa persetujuan.
- Jangan melewati Husky (`--no-verify`).
