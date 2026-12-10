# SPRINT PLAN

Versi 1.3 (disetujui 9 Desember 2026, diperbarui CR-08 dan CR-09; tanggal sprint ditetapkan 10 Desember 2026) | Pemilik: Rommy | Fase 07

Panjang sprint 7 hari. Kapasitas asumsi 70 jam per sprint (lihat EFFORT_ESTIMATION).

Tanggal sprint (ditetapkan pemilik proyek 10 Desember 2026, sama dengan field Sprint di GitHub Project):

| Sprint | Mulai | Selesai | Milestone |
|---|---|---|---|
| Sprint 1 | 9 Desember 2026 | 15 Desember 2026 | M1 Fondasi |
| Sprint 2 | 16 Desember 2026 | 22 Desember 2026 | M2 Pencatatan otomatis |
| Sprint 3 | 23 Desember 2026 | 29 Desember 2026 | M3 MVP hampir lengkap |
| Sprint 4 | 30 Desember 2026 | 5 Januari 2027 | M4 Siap beta |

## Sprint 1 (73.8 jam)
Tujuan: Fondasi berjalan: repo publik, CI dengan pemindaian keamanan, kontrak API, kripto, API inti di staging, login extension, dan keputusan spike Gmail.

| Task | Item | Estimasi |
|---|---|---|
| T-001 | Buat akun dan project: 6 repo GitHub, Supabase staging dan prod, GCP staging dan prod, Vercel, Sentry, key Gemini | 3.2 |
| T-002 | Kumpulkan dan anonimkan golden dataset awal: 40 halaman dan email dari 4 platform | 5.2 |
| T-010 | Scaffold 6 repo, salin CLAUDE.md dan docs/rules, PR template, branch protection | 3.0 |
| T-011 | CI per repo: lint, typecheck, test, build, secret scanning, Dependabot | 4.2 |
| T-012 | Kontrak OpenAPI v0 dan generate klien TypeScript | 3.2 |
| T-013 | Docker Compose lokal: PostgreSQL dan Supabase CLI | 2.2 |
| T-014 | Token desain terang dan gelap, preset Tailwind, kerangka katalog i18n id dan en di core | 3.2 |
| T-020 | Spike Gmail web: daftar email, pencarian, baca thread, ritme backfill; putuskan gmail.js atau parser sendiri | 6.3 |
| T-030 | Schema data dan validasi Zod | 3.0 |
| T-031 | Modul kripto: data key, Argon2id, HKDF, pembungkus, AES-GCM, recovery code | 6.3 |
| T-040 | Kerangka API: config, slog, problem+json, healthz | 3.0 |
| T-041 | Migrasi semua tabel, role, dan kebijakan RLS | 5.2 |
| T-042 | Middleware JWT (JWKS Supabase) dan klaim admin | 3.2 |
| T-044 | Sinkronisasi vault: upsert batch, kursor, idempotency, konflik | 5.2 |
| T-04A | Dockerfile, deploy Cloud Run staging, Cloud Scheduler OIDC, Secret Manager | 4.5 |
| T-060 | Scaffold WXT, manifest dan permission, i18n, tema | 3.2 |
| T-061 | Login lewat launchWebAuthFlow dan penyimpanan token | 3.3 |
| T-085 | Pemindaian di CI: CodeQL, Semgrep, Gitleaks (pre-commit dan CI), OSV-Scanner, govulncheck | 3.2 |
| T-093 | Modul config terpusat dengan validasi, .env.example berkomentar, dan penegakan linter di api, web, extension; inventaris hardcode | 3.2 |

## Sprint 2 (74.1 jam)
Tujuan: Desain lengkap di Stitch selesai di awal sprint; pencatatan otomatis end-to-end: deteksi 4 platform, pembacaan Gmail, matching, mesin status, vault terenkripsi, login dan layar kunci dashboard. Beban sedikit di atas kapasitas.

| Task | Item | Estimasi |
|---|---|---|
| T-090 | Desain lengkap di Google Stitch memakai DESIGN.md dan paket prompt (prioritas 1 dan 2), cek terhadap design system, ekspor ke brand kit 1.2 | 9.3 |
| T-032 | Normalisasi nama dan resolusi perusahaan | 2.0 |
| T-033 | Klasifikasi email dwibahasa berbasis rule | 4.3 |
| T-034 | Matching engine: kandidat, skor, keputusan | 5.2 |
| T-035 | Mesin status dan deduplikasi | 4.2 |
| T-037 | Validator rule: schema dan Ed25519 | 2.0 |
| T-038 | Harness golden dataset: precision dan recall di CI | 3.2 |
| T-043 | Endpoint /me, /keys, hapus akun | 3.0 |
| T-050 | Schema rule dan rule 4 platform dari observasi halaman nyata | 6.3 |
| T-051 | CI rules: validasi, evaluasi golden dataset, tanda tangan, unggah ke Storage | 3.2 |
| T-062 | Vault lokal IndexedDB, buka kunci, antrian sinkronisasi | 5.2 |
| T-063 | Pemuat rule dan kill switch | 2.0 |
| T-064 | Detektor 4 platform dan pengamat input file CV | 8.5 |
| T-065 | Pembaca Gmail dan pipeline email baru | 5.3 |
| T-070 | Scaffold Next.js, next-intl, next-themes, token, shell responsif (sidebar dan bottom nav) | 5.2 |
| T-071 | Login, layar kunci, dekripsi vault | 4.0 |
| T-08C | SECURITY.md, security.txt, kebijakan pelaporan celah, badge di README | 1.2 |

## Sprint 3 (72.4 jam)
Tujuan: MVP hampir lengkap: backfill, popup, onboarding, ringkasan dan kanban, Perlu dicek, laporan, rule learning, wawasan, jadwal, landing dua bahasa, uji RLS, header keamanan, uji prompt injection.

| Task | Item | Estimasi |
|---|---|---|
| T-036 | Skor risiko lowongan | 3.2 |
| T-039 | Fungsi sanitasi data pribadi | 2.0 |
| T-045 | Rate limit per pengguna dan IP | 2.0 |
| T-046 | Resolusi dan usulan alias perusahaan | 2.0 |
| T-047 | Laporan salah deteksi, laporan lowongan palsu, label, sanggahan | 4.2 |
| T-048 | Rule learning: antrian, worker, klien Gemini, RDAP | 6.3 |
| T-066 | Mesin dan UI backfill dengan checkpoint | 4.3 |
| T-067 | Wrapper Gemini Nano dan fallback ke Review | 2.2 |
| T-068 | Popup: semua state, risiko, laporan, simpan manual | 6.2 |
| T-069 | Onboarding 5 langkah | 5.0 |
| T-06A | Alarm harian: ghosted, follow-up, reminder, notifikasi | 3.2 |
| T-06B | Kirim halaman tak dikenal untuk rule learning | 2.0 |
| T-072 | Ringkasan: statistik, kanban, daftar versi HP | 5.0 |
| T-074 | Perlu dicek | 3.2 |
| T-075 | Wawasan: funnel dan versi CV | 4.0 |
| T-076 | Jadwal dan Lowongan berisiko | 3.2 |
| T-078 | Landing id dan en, privasi, ketentuan, sanggahan | 6.2 |
| T-087 | Uji RLS dengan pgTAP dan uji IDOR otomatis | 3.2 |
| T-088 | Header keamanan web dan API (CSP, HSTS, X-Content-Type-Options, Referrer-Policy) | 2.0 |
| T-089 | Korpus uji prompt injection untuk rule learning | 3.0 |

## Sprint 4 (65.6 jam)
Tujuan: Siap beta: detail lamaran, pengaturan, admin, setup production dengan approval, uji rollback dan restore, supply chain (SBOM, cosign, Scorecard), ZAP, E2E, uji keamanan dan laporan pentest, aksesibilitas, perbaikan bug, UAT.

| Task | Item | Estimasi |
|---|---|---|
| T-049 | Endpoint admin | 3.0 |
| T-073 | Semua lamaran dan detail: filter, ubah status, kalender, follow-up | 6.2 |
| T-077 | Pengaturan: tampilan, Gmail, platform, keamanan, ekspor, hapus akun | 5.0 |
| T-079 | Panel admin | 4.0 |
| T-080 | E2E Playwright: alur kritis, matriks bahasa, tema, lebar layar | 6.3 |
| T-081 | Uji keamanan: IDOR, rate limit, ZAP baseline, prompt injection | 4.2 |
| T-082 | Audit aksesibilitas kedua tema | 3.0 |
| T-083 | Buffer perbaikan bug | 8.7 |
| T-084 | UAT bersama minimal 3 tester | 4.2 |
| T-086 | Supply chain: Trivy scan image, SBOM CycloneDX, tanda tangan cosign, OpenSSF Scorecard, pin Actions ke SHA | 4.3 |
| T-08A | ZAP baseline otomatis di CI terhadap staging | 2.2 |
| T-08B | Laporan pentest dengan CVSS, uji ulang, dan tulisan teknis portofolio | 6.2 |
| T-091 | Setup production (Supabase, Cloud Run, Vercel, bucket rule, GitHub Environment dengan approval) dan deploy beta pertama | 4.3 |
| T-092 | Uji rollback semua komponen di staging dan uji restore backup database | 4.0 |

## Urutan Hari Sprint 1
| Hari | Fokus |
|---|---|
| 1 | T-001, T-010, T-020 (spike Gmail dimulai paling awal karena risiko tertinggi) |
| 2 | T-020 selesai dan keputusan ADR-005, T-093 (modul config), T-011, T-085 (pemindaian keamanan di CI), T-012, T-013 |
| 3 | T-014, T-030, T-031 (kripto, review manual) |
| 4 | T-040, T-041, T-042 |
| 5 | T-044 |
| 6 | T-04A deploy staging, T-060, T-061 |
| 7 | T-002 golden dataset, rapikan, review sprint, retrospective |

## Ritme Sprint
1. Awal sprint: pilih item yang memenuhi Definition of Ready.
2. Harian: catat progres dan hambatan di GitHub Projects.
3. Akhir sprint: demo di staging, review sprint, retrospective singkat, perbarui backlog dan risk register.
