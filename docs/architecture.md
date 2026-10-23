# Arsitektur Aplikasi

Sippo menggunakan pendekatan **modular monolith ringan**. Aplikasi tetap satu Laravel project, tetapi kode dikelompokkan berdasarkan capability bisnis agar mudah ditemukan dan dirawat.

## Struktur utama

```text
app/
├── Modules/
│   ├── Auth/
│   ├── User/
│   ├── Organization/
│   └── Pengajuan/
├── Shared/
│   └── kode lintas modul yang benar-benar reusable
└── Providers/

resources/views/modules/
├── auth/
├── user/
├── organization/
└── pengajuan/
```

## Aturan penempatan

- `Modules/<NamaModul>/` berisi kode yang hanya berkaitan dengan satu capability.
- `Actions/` berisi satu use case atau operasi aplikasi yang jelas.
- `Http/Controllers/` hanya mengatur alur HTTP dan mendelegasikan pekerjaan.
- `Http/Requests/` berisi validasi dan otorisasi input HTTP.
- `Models/` berisi model Eloquent milik modul.
- `Policies/` berisi aturan authorization milik modul.
- `Services/` hanya digunakan untuk proses yang memang membutuhkan orkestrasi atau integrasi.
- `Shared/` tidak boleh menjadi tempat menaruh kode secara sembarangan. Masukkan kode ke sana hanya jika dipakai lintas modul.
- `resources/views/modules/<modul>/` menampung view yang terkait dengan modul tersebut.
- Route tetap berada di `routes/`; kelompokkan route berdasarkan modul menggunakan prefix, name, dan middleware.

## Alur request

```text
Route
  ↓
Controller
  ↓
Form Request → validasi dan authorization
  ↓
Action/Service
  ↓
Model atau integrasi eksternal
  ↓
Response/View
```

## Prinsip maintenance

1. Gunakan konvensi Laravel sebelum membuat abstraksi baru.
2. Jangan menaruh business logic di controller atau view.
3. Jangan membuat repository pattern, base service, atau helper global tanpa kebutuhan nyata.
4. Satu class sebaiknya memiliki satu tanggung jawab yang mudah dijelaskan.
5. Gunakan migration sebagai sumber perubahan struktur database.
6. Jangan mengakses database langsung dari frontend.
7. Perubahan lintas modul harus memiliki alasan dan dokumentasi yang jelas.
8. Tambahkan folder atau modul saat capability bisnisnya sudah jelas, bukan hanya untuk mengantisipasi masa depan.

## Status awal

Folder modul saat ini merupakan boundary arsitektur awal. Implementasi fitur ditambahkan setelah requirement dan desain pada repository [sippo-system-analyst](https://github.com/sippo-project/sippo-system-analyst) disetujui.
