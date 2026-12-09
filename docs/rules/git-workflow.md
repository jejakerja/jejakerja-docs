# Git dan Alur Kerja

## Branch
- `main` selalu bisa di-deploy ke staging. Dilarang push langsung ke `main`; semua lewat Pull Request.
- Nama branch: `<jenis>/<task-id>-<ringkas>` dengan tiga jenis saja (`environments-release.md`):
  | Jenis | Untuk | Contoh |
  |---|---|---|
  | `feature/` | Fitur baru | `feature/T-064-detektor-glints` |
  | `fix/` | Perbaikan bug | `fix/T-065-thread-ganda` |
  | `chore/` | Infrastruktur, CI, dokumentasi, refactor, tes, dependency, spike | `chore/T-011-ci`, `chore/T-020-spike-gmail` |
- Branch spike (`chore/T-xxx-spike-...`) boleh berisi kode eksperimen dan tidak di-merge; hasilnya dicatat sebagai ADR atau dokumen.
- Branch dihapus setelah merge oleh GitHub (pengaturan repo), bukan dihapus manual oleh AI agent.

## Commit
- Format Conventional Commits: `<tipe>(<scope>): <ringkasan>`, contoh `feat(core): matching email ke lamaran`.
- Ringkasan maksimal 72 karakter, kalimat perintah, bahasa Indonesia atau Inggris konsisten per repo.
- Satu commit satu perubahan logis. Commit kerja yang berantakan boleh di-squash saat merge.
- Dilarang commit `.env`, secret, file build, data pribadi, dan fixture yang belum dianonimkan.

## Pull Request
- Satu PR untuk satu task backlog (atau bagian dari task jika task besar), idealnya kurang dari 400 baris perubahan di luar kode generate.
- Judul PR memuat ID task: `T-064: detektor apply Glints`.
- Deskripsi PR mengikuti template: tujuan, FR dan AC, perubahan, cara menguji, screenshot (UI: terang dan gelap, id dan en, HP dan desktop), risiko, checklist DoD.
- Merge hanya jika CI hijau dan checklist DoD terpenuhi. Metode merge: squash.

## Versi dan Rilis
- Semantic versioning per repo. Tag `vX.Y.Z` memicu pipeline rilis.
- `jejakerja-core` dirilis lebih dulu jika extension atau web butuh versi baru.
- Setiap repo punya `CHANGELOG.md` yang diperbarui saat rilis.

## Lintas Repo
- Perubahan yang menyentuh beberapa repo dikerjakan berurutan: kontrak dulu (core, OpenAPI, schema rule), lalu pemakai. Setiap PR menyebut PR pasangannya.
