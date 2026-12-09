# Aturan Proyek Jejakerja (WAJIB)

Sistem ini dipakai banyak orang dan menyimpan data pribadi yang terenkripsi. Setiap perubahan berisiko berdampak ke repo lain. Jika aturan tidak bisa dipenuhi, BERHENTI dan jelaskan. Dilarang melanggar diam-diam.

## Konteks
- Repo: jejakerja-api
- Stack: Go, Fiber, sqlc, pgx, golang-migrate, PostgreSQL (Supabase), Docker, Cloud Run
- Modul utama:
- `cmd/api`: entry point
- `internal/http`: router, middleware, handler (tanpa logika bisnis)
- `internal/auth`: verifikasi JWT Supabase dan klaim admin
- `internal/service`: aturan aplikasi (laporan, rule learning, alias, vault)
- `internal/repository`: query sqlc
- `internal/gemini`, `internal/rdap`: klien eksternal di balik interface
- `internal/worker`: pemroses antrian rule_jobs
- `db/migrations`, `db/queries`, `api/openapi.yaml`
- Perintah:
- Tes: `go test ./...`
- Lint: `golangci-lint run`
- Keamanan: `govulncheck ./...`
- Build: `docker build -t jejakerja-api .`
- Lokal: `docker compose up -d` lalu `go run ./cmd/api`

## Baca sebelum bekerja
Aturan ada di `docs/rules/` (salinan dari repo jejakerja-docs; jangan diedit di sini, ubah di jejakerja-docs lalu salin ulang).
- Selalu: docs/rules/code-quality.md
- Selalu (AI coding agent): docs/rules/ai-agent.md
- Branch, commit, PR, rilis: docs/rules/git-workflow.md
- Library baru: docs/rules/dependencies.md
- Config, environment, CI, deploy, rilis: docs/rules/environments-release.md
- Perilaku, keputusan, atau kontrak berubah: docs/rules/documentation.md
- Migrasi, query, endpoint: docs/rules/database.md
- Struktur, modul baru, dependency baru: docs/rules/architecture.md
- Fitur dengan I/O, data, atau proses async: docs/rules/reliability.md
- Auth, input, kripto, data sensitif: docs/rules/security.md
- Semua perubahan kode: docs/rules/testing.md
- Keputusan sebelumnya: ADR di jejakerja-docs/docs/architecture/ADR/
- Requirement: jejakerja-docs/docs/requirements/ (FR, NFR, acceptance criteria) dan docs/business-analysis/BUSINESS_RULES.md

## Cara kerja
1. Pahami dulu: baca kode terkait dan cari implementasi yang sudah ada.
2. Tentukan tingkat perubahan (docs/rules/ai-agent.md):
   - Tingkat 0: langsung kerjakan.
   - Tingkat 1: tulis rencana singkat lalu kerjakan.
   - Tingkat 2 (dependency baru, permission, migrasi, kontrak, kripto, auth, RLS, tes dilemahkan, lintas repo, CI atau deploy): jelaskan rencana dan risiko, TUNGGU persetujuan.
3. Kerjakan bertahap, satu PR untuk satu task backlog (docs/rules/git-workflow.md).
4. Dilarang mengubah di luar scope task atau rewrite total tanpa izin.
5. Dilarang menyentuh production, memakai data atau secret production, menulis secret asli di mana pun, menebak nilai konfigurasi, menonaktifkan tes atau CI, dan menjalankan perintah destruktif.
6. Environment variable hanya dibaca lewat modul config terpusat; setiap variabel baru ditambahkan ke `.env.example` dengan komentar.
7. Jika ragu, TANYA.

## Catatan khusus repo ini
- Server tidak pernah menerima data lamaran terbaca; hanya ciphertext (ADR-004).
- Setiap tabel baru wajib RLS dan migrasi `down`.
- Handler wajib memakai `user_id` dari JWT, bukan dari input.

## Definisi selesai
- [ ] Tes dijalankan dan lulus (tunjukkan output)
- [ ] Lint, type check, build bersih
- [ ] Unhappy path ditangani
- [ ] Tidak ada duplikasi logika baru
- [ ] Kontrak publik (API, skema, event) tidak rusak, atau perubahan breaking sudah disetujui
- [ ] Keputusan penting tercatat sebagai ADR di jejakerja-docs
- [ ] Traceability matrix diperbarui (kolom Implementasi dan Test) bila menyentuh FR
- [ ] Laporan mengikuti format di docs/rules/ai-agent.md: apa, kenapa, output tes, dampak, risiko tersisa
