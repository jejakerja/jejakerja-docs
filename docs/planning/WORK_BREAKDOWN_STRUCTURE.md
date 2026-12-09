# WORK BREAKDOWN STRUCTURE

Versi 1.2 (disetujui 9 Desember 2026, diperbarui CR-08 dan CR-09) | Pemilik: Rommy | Fase 07

Struktur: Proyek, Work Package (WP), Task. Estimasi per task ada di `EFFORT_ESTIMATION.md`.

```
Jejakerja MVP
+-- WP-0 Persiapan
|   +-- T-001 Buat akun dan project: 6 repo GitHub, Supabase staging dan prod, GCP staging dan prod, Vercel, Sentry, key Gemini
|   +-- T-002 Kumpulkan dan anonimkan golden dataset awal: 40 halaman dan email dari 4 platform
+-- WP-1 Fondasi engineering
|   +-- T-010 Scaffold 6 repo, salin CLAUDE.md dan docs/rules, PR template, branch protection
|   +-- T-011 CI per repo: lint, typecheck, test, build, secret scanning, Dependabot
|   +-- T-012 Kontrak OpenAPI v0 dan generate klien TypeScript
|   +-- T-013 Docker Compose lokal: PostgreSQL dan Supabase CLI
|   +-- T-014 Token desain terang dan gelap, preset Tailwind, kerangka katalog i18n id dan en di core
|   +-- T-093 Modul config terpusat dengan validasi, .env.example berkomentar, dan penegakan linter di api, web, extension; inventaris hardcode
+-- WP-2 Spike Gmail web
|   +-- T-020 Spike Gmail web: daftar email, pencarian, baca thread, ritme backfill; putuskan gmail.js atau parser sendiri
+-- WP-3 jejakerja-core
|   +-- T-030 Schema data dan validasi Zod
|   +-- T-031 Modul kripto: data key, Argon2id, HKDF, pembungkus, AES-GCM, recovery code
|   +-- T-032 Normalisasi nama dan resolusi perusahaan
|   +-- T-033 Klasifikasi email dwibahasa berbasis rule
|   +-- T-034 Matching engine: kandidat, skor, keputusan
|   +-- T-035 Mesin status dan deduplikasi
|   +-- T-036 Skor risiko lowongan
|   +-- T-037 Validator rule: schema dan Ed25519
|   +-- T-038 Harness golden dataset: precision dan recall di CI
|   +-- T-039 Fungsi sanitasi data pribadi
+-- WP-4 jejakerja-api
|   +-- T-040 Kerangka API: config, slog, problem+json, healthz
|   +-- T-041 Migrasi semua tabel, role, dan kebijakan RLS
|   +-- T-042 Middleware JWT (JWKS Supabase) dan klaim admin
|   +-- T-043 Endpoint /me, /keys, hapus akun
|   +-- T-044 Sinkronisasi vault: upsert batch, kursor, idempotency, konflik
|   +-- T-045 Rate limit per pengguna dan IP
|   +-- T-046 Resolusi dan usulan alias perusahaan
|   +-- T-047 Laporan salah deteksi, laporan lowongan palsu, label, sanggahan
|   +-- T-048 Rule learning: antrian, worker, klien Gemini, RDAP
|   +-- T-049 Endpoint admin
|   +-- T-04A Dockerfile, deploy Cloud Run staging, Cloud Scheduler OIDC, Secret Manager
+-- WP-5 jejakerja-rules
|   +-- T-050 Schema rule dan rule 4 platform dari observasi halaman nyata
|   +-- T-051 CI rules: validasi, evaluasi golden dataset, tanda tangan, unggah ke Storage
+-- WP-6 jejakerja-extension
|   +-- T-060 Scaffold WXT, manifest dan permission, i18n, tema
|   +-- T-061 Login lewat launchWebAuthFlow dan penyimpanan token
|   +-- T-062 Vault lokal IndexedDB, buka kunci, antrian sinkronisasi
|   +-- T-063 Pemuat rule dan kill switch
|   +-- T-064 Detektor 4 platform dan pengamat input file CV
|   +-- T-065 Pembaca Gmail dan pipeline email baru
|   +-- T-066 Mesin dan UI backfill dengan checkpoint
|   +-- T-067 Wrapper Gemini Nano dan fallback ke Review
|   +-- T-068 Popup: semua state, risiko, laporan, simpan manual
|   +-- T-069 Onboarding 5 langkah
|   +-- T-06A Alarm harian: ghosted, follow-up, reminder, notifikasi
|   +-- T-06B Kirim halaman tak dikenal untuk rule learning
+-- WP-7 jejakerja-web
|   +-- T-070 Scaffold Next.js, next-intl, next-themes, token, shell responsif (sidebar dan bottom nav)
|   +-- T-071 Login, layar kunci, dekripsi vault
|   +-- T-072 Ringkasan: statistik, kanban, daftar versi HP
|   +-- T-073 Semua lamaran dan detail: filter, ubah status, kalender, follow-up
|   +-- T-074 Perlu dicek
|   +-- T-075 Wawasan: funnel dan versi CV
|   +-- T-076 Jadwal dan Lowongan berisiko
|   +-- T-077 Pengaturan: tampilan, Gmail, platform, keamanan, ekspor, hapus akun
|   +-- T-078 Landing id dan en, privasi, ketentuan, sanggahan
|   +-- T-079 Panel admin
+-- WP-8 Kualitas dan keamanan
|   +-- T-080 E2E Playwright: alur kritis, matriks bahasa, tema, lebar layar
|   +-- T-081 Uji keamanan: IDOR, rate limit, ZAP baseline, prompt injection
|   +-- T-082 Audit aksesibilitas kedua tema
|   +-- T-083 Buffer perbaikan bug
|   +-- T-084 UAT bersama minimal 3 tester
|   +-- T-091 Setup production (Supabase, Cloud Run, Vercel, bucket rule, GitHub Environment dengan approval) dan deploy beta pertama
|   +-- T-092 Uji rollback semua komponen di staging dan uji restore backup database
+-- WP-9 DevSecOps dan portofolio security
|   +-- T-085 Pemindaian di CI: CodeQL, Semgrep, Gitleaks (pre-commit dan CI), OSV-Scanner, govulncheck
|   +-- T-086 Supply chain: Trivy scan image, SBOM CycloneDX, tanda tangan cosign, OpenSSF Scorecard, pin Actions ke SHA
|   +-- T-087 Uji RLS dengan pgTAP dan uji IDOR otomatis
|   +-- T-088 Header keamanan web dan API (CSP, HSTS, X-Content-Type-Options, Referrer-Policy)
|   +-- T-089 Korpus uji prompt injection untuk rule learning
|   +-- T-08A ZAP baseline otomatis di CI terhadap staging
|   +-- T-08B Laporan pentest dengan CVSS, uji ulang, dan tulisan teknis portofolio
|   +-- T-08C SECURITY.md, security.txt, kebijakan pelaporan celah, badge di README
+-- WP-10 Desain UI
|   +-- T-090 Desain lengkap di Google Stitch memakai DESIGN.md dan paket prompt (prioritas 1 dan 2), cek terhadap design system, ekspor ke brand kit 1.2
```

## Ringkasan Work Package
| WP | Nama | Jumlah task | Estimasi (jam) |
|---|---|---|---|
| WP-0 | Persiapan | 2 | 8.4 |
| WP-1 | Fondasi engineering | 6 | 19.0 |
| WP-2 | Spike Gmail web | 1 | 6.3 |
| WP-3 | jejakerja-core | 10 | 35.4 |
| WP-4 | jejakerja-api | 11 | 41.6 |
| WP-5 | jejakerja-rules | 2 | 9.5 |
| WP-6 | jejakerja-extension | 12 | 50.4 |
| WP-7 | jejakerja-web | 10 | 46.0 |
| WP-8 | Kualitas dan keamanan | 7 | 34.7 |
| WP-9 | DevSecOps dan portofolio security | 8 | 25.3 |
| WP-10 | Desain UI | 1 | 9.3 |
| | Total | 70 | 285.9 |
