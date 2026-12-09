# Aturan Bersama Jejakerja

Folder ini adalah sumber utama aturan kerja untuk manusia dan AI coding agent di semua repo.

| File | Kapan dibaca |
|---|---|
| code-quality.md | Selalu |
| architecture.md | Struktur, modul baru, dependency baru |
| reliability.md | Fitur dengan I/O, data, atau proses async |
| security.md | Auth, input, kripto, data sensitif |
| testing.md | Semua perubahan kode |
| ui.md | Perubahan tampilan |
| ai-agent.md | Selalu, untuk AI coding agent: tingkat perubahan, larangan, format laporan |
| git-workflow.md | Saat membuat branch, commit, PR, atau rilis |
| extension.md | Perubahan di jejakerja-extension |
| database.md | Migrasi, query, dan endpoint API |
| dependencies.md | Sebelum menambah library |
| documentation.md | Saat perilaku, keputusan, atau kontrak berubah |
| environments-release.md | Pekerjaan config, environment, CI, deploy, migrasi di luar local, dan rilis |
| templates/CLAUDE.<repo>.md | Disalin menjadi `CLAUDE.md` di root setiap repo kode |

## Sinkronisasi ke repo kode
1. Salin `templates/CLAUDE.<repo>.md` ke root repo sebagai `CLAUDE.md`.
2. Salin semua file aturan ke `docs/rules/` di repo tersebut.
3. Perubahan aturan hanya dilakukan di jejakerja-docs, lalu disalin ulang. CI di repo kode (Fase 08) akan memeriksa salinan tetap sama dengan versi di jejakerja-docs.

Catatan: keputusan arsitektur tetap di `docs/architecture/ADR/` dan berfungsi sebagai `docs/decisions/` yang diminta panduan environment, agar konsisten dengan struktur dokumen yang sudah disetujui.
