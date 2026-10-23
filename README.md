<div align="center">

# 🚀 Sippo

### Sistem Informasi Pengajuan dan Pengelolaan Operasional

Aplikasi monolith Laravel untuk mendukung proses bisnis Sippo dalam satu platform yang terstruktur, aman, dan mudah dikembangkan.

[![Laravel](https://img.shields.io/badge/Laravel-13.x-FF2D20?logo=laravel&logoColor=white)](https://laravel.com/)
[![PHP](https://img.shields.io/badge/PHP-8.3%2B-777BB4?logo=php&logoColor=white)](https://www.php.net/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Tests](https://img.shields.io/badge/tests-PHPUnit-6C4BFF?logo=php&logoColor=white)](https://phpunit.de/)
[![Private](https://img.shields.io/badge/repository-private-333333?logo=github&logoColor=white)](https://github.com/sippo-project/sippo-developer)

</div>

---

## ✨ Tentang Sippo

Sippo dibangun sebagai aplikasi Laravel monolith yang menggabungkan backend, frontend, dan akses database dalam satu project. Repository ini berisi implementasi teknis aplikasi yang dikembangkan secara kolaboratif oleh tim PM, System Analyst, Developer, QA, dan Designer.

Tujuan utama repository ini adalah menyediakan fondasi aplikasi yang:

- 🧩 Terstruktur dan mengikuti konvensi Laravel
- 🔐 Aman terhadap kebocoran konfigurasi dan credential
- 🧪 Mudah diuji dan diverifikasi
- 📈 Siap dikembangkan secara bertahap
- 🤝 Mendukung kerja tim lintas peran

## 🛠️ Tech Stack

| Komponen | Teknologi |
| --- | --- |
| Framework | Laravel 13.x |
| Runtime | PHP 8.3+ |
| Database | PostgreSQL |
| Frontend | Blade dan komponen Laravel; pendekatan dapat berkembang sesuai kebutuhan fitur |
| Testing | PHPUnit melalui Laravel Test Suite |
| Dependency management | Composer dan npm |

## 📦 Fitur Utama

> Fitur produk akan ditambahkan secara bertahap berdasarkan hasil analisis dan requirement yang telah disetujui.

- 🏗️ Fondasi aplikasi Laravel monolith
- 🗃️ Struktur migration, model, dan database yang siap dikembangkan
- 🌐 Routing dan view Laravel
- ✅ Automated testing dengan PHPUnit
- ⚙️ Konfigurasi environment melalui `.env`
- 📚 Dokumentasi teknis yang terhubung dengan repository System Analyst

## 🧭 Arsitektur Repository

```text
sippo-developer/
├── app/
│   ├── Modules/             # Capability bisnis per modul
│   │   ├── Auth/            # Autentikasi dan akses pengguna
│   │   ├── User/            # Pengelolaan pengguna
│   │   ├── Organization/    # Organisasi dan struktur tim
│   │   └── Pengajuan/       # Proses pengajuan
│   ├── Shared/              # Kode reusable lintas modul
│   └── Providers/           # Service provider Laravel
├── bootstrap/               # Bootstrap aplikasi Laravel
├── config/                  # Konfigurasi aplikasi
├── database/                # Factory, migration, dan seeder
├── resources/views/modules/ # View yang dikelompokkan per modul
├── public/                  # Entry point dan asset publik
├── routes/                  # Definisi route aplikasi
├── storage/                 # File runtime aplikasi
├── tests/                   # Feature test dan unit test
├── docs/                    # Dokumentasi teknis
├── artisan                  # Laravel command-line interface
├── composer.json            # PHP dependencies dan script
└── package.json             # Frontend dependencies dan script
```

Dokumentasi arsitektur teknis tersedia di [docs/architecture.md](docs/architecture.md).

Dokumentasi analisis dan desain sistem tersedia di:

➡️ [sippo-system-analyst](https://github.com/sippo-project/sippo-system-analyst)

## 🚀 Quick Start

### Prasyarat

- PHP 8.3 atau lebih baru
- Composer
- Node.js dan npm
- PostgreSQL

### Instalasi

```bash
git clone https://github.com/sippo-project/sippo-developer.git
cd sippo-developer

composer install
cp .env.example .env
php artisan key:generate
```

Atur koneksi PostgreSQL pada `.env`, kemudian jalankan migration:

```bash
php artisan migrate
```

Install dan build asset frontend:

```bash
npm install
npm run build
```

Jalankan aplikasi secara lokal:

```bash
php artisan serve
```

Aplikasi tersedia di `http://localhost:8000`.

## 🧪 Testing

```bash
php artisan test
```

Atau gunakan script Composer:

```bash
composer test
```

## 🔒 Keamanan

Jangan commit file atau data sensitif berikut:

- `.env`
- API key, token, password, dan private key
- Database lokal atau file runtime
- `vendor/` dan `node_modules/`
- Log, cache, dan hasil build

Gunakan `.env.example` sebagai template konfigurasi. Periksa perubahan sebelum commit dengan:

```bash
git status
git diff --cached
```

## 🌿 Alur Kontribusi

```text
feat/*  fix/*  docs/*  test/*  refactor/*  chore/*
                         ↓
                      develop
                         ↓
                       main
```

Gunakan branch sesuai jenis pekerjaan dan sertakan test atau dokumentasi yang relevan dalam Pull Request.

## 👥 Tim

- 📋 PM — Project Management
- 🧠 SA — System Analyst
- 💻 Developer — Frontend dan Backend
- 🧪 QA — Quality Assurance
- 🎨 Designer — UI/UX

## 📄 Status Project

Repository ini berada pada tahap fondasi awal pengembangan. Struktur aplikasi, konfigurasi dasar, dan test bawaan Laravel telah tersedia. Requirement dan fitur berikutnya mengikuti dokumentasi System Analyst serta keputusan tim.

## 📜 License

Project ini bersifat private dan penggunaannya terbatas untuk tim Sippo.

<div align="center">

Made with ❤️ by the Sippo Team

</div>
