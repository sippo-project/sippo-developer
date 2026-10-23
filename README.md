# Developer

Sippo menggunakan arsitektur Laravel monolith: satu project, satu repository, dan satu aplikasi yang mencakup sisi server serta tampilan pengguna.

## Tech stack

- Framework: Laravel 13.x.
- Runtime: PHP 8.3 atau lebih baru.
- Database: PostgreSQL.
- Frontend: bagian internal aplikasi Laravel menggunakan Blade, Livewire, atau Inertia sesuai keputusan implementasi.

## Ruang lingkup dokumentasi

Dokumentasi developer dalam folder ini mencakup:

- Backend: route, middleware, controller, request validation, service/domain logic, model, policy, job, event, migration, query, authorization, dan PostgreSQL.
- Frontend: halaman, layout, Blade/component, form, state, validasi tampilan, loading, error, empty state, dan aksesibilitas.
- Integrasi internal antara tampilan, route/action Laravel, business logic, dan database.
- Testing, logging, deployment, dan konfigurasi environment.

Backend dan frontend bukan aplikasi atau repository terpisah. Pemisahan tanggung jawab digunakan di dalam dokumen teknis bila diperlukan.

## Aturan teknis

1. Gunakan Laravel conventions sebelum menambah abstraksi baru.
2. Gunakan Laravel migration sebagai sumber perubahan struktur PostgreSQL.
3. Dokumentasikan tipe data, constraint, index, foreign key, transaction, dan perilaku null.
4. Simpan kredensial dan konfigurasi environment di `.env` atau secret manager.
5. Frontend tidak mengakses PostgreSQL secara langsung.
6. Jangan menambahkan library atau pola arsitektur baru sebelum kebutuhannya dikonfirmasi.
