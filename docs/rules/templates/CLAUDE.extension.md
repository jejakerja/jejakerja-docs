# Aturan Proyek Jejakerja (WAJIB)

Sistem ini dipakai banyak orang dan menyimpan data pribadi yang terenkripsi. Setiap perubahan berisiko berdampak ke repo lain. Jika aturan tidak bisa dipenuhi, BERHENTI dan jelaskan. Dilarang melanggar diam-diam.

## Konteks
- Repo: jejakerja-extension
- Stack: WXT, React, TypeScript strict, Tailwind, i18next, @jejakerja/core, Playwright
- Modul utama:
- `entrypoints/background`: router pesan, pipeline, vault, sync, rules, scheduler
- `entrypoints/content-platform`: detektor JobStreet, Glints, Dealls, LinkedIn
- `entrypoints/content-gmail`: pembaca Gmail web dan backfill
- `entrypoints/popup`, `entrypoints/onboarding`: antarmuka
- `lib/api-client`: klien hasil generate OpenAPI
- Perintah:
- Dev: `npm run dev`
- Tes: `npm test`
- E2E: `npm run test:e2e`
- Lint dan tipe: `npm run lint && npm run typecheck`
- Build: `npm run build` (`-- --mode staging` untuk staging)

## Baca sebelum bekerja
Aturan ada di `docs/rules/` (salinan dari repo jejakerja-docs; jangan diedit di sini, ubah di jejakerja-docs lalu salin ulang).
- Selalu: docs/rules/code-quality.md
- Selalu (AI coding agent): docs/rules/ai-agent.md
- Branch, commit, PR, rilis: docs/rules/git-workflow.md
- Library baru: docs/rules/dependencies.md
- Config, environment, CI, deploy, rilis: docs/rules/environments-release.md
- Perilaku, keputusan, atau kontrak berubah: docs/rules/documentation.md
- Semua perubahan di repo ini: docs/rules/extension.md
- Struktur, modul baru, dependency baru: docs/rules/architecture.md
- Fitur dengan I/O, data, atau proses async: docs/rules/reliability.md
- Auth, input, kripto, data sensitif: docs/rules/security.md
- Semua perubahan kode: docs/rules/testing.md
- Perubahan tampilan: docs/rules/ui.md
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
- Extension pasif di halaman platform job (NFR-17): tanpa request tambahan, klik otomatis, atau injeksi UI.
- Content script tidak memegang token atau kunci; semua lewat background.
- Tidak ada remote code; rule hanya data bertanda tangan.
- Permission baru di manifest wajib izin pemilik proyek.

## Definisi selesai
- [ ] Tes dijalankan dan lulus (tunjukkan output)
- [ ] Lint, type check, build bersih
- [ ] Unhappy path ditangani
- [ ] Tidak ada duplikasi logika baru
- [ ] Kontrak publik (API, skema, event) tidak rusak, atau perubahan breaking sudah disetujui
- [ ] Keputusan penting tercatat sebagai ADR di jejakerja-docs
- [ ] Traceability matrix diperbarui (kolom Implementasi dan Test) bila menyentuh FR
- [ ] Laporan mengikuti format di docs/rules/ai-agent.md: apa, kenapa, output tes, dampak, risiko tersisa
