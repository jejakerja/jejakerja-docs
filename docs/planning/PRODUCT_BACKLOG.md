# PRODUCT BACKLOG

Versi 1.3 (disetujui 9 Desember 2026, diperbarui CR-08 dan CR-09; 10 Desember 2026 perbaikan pemetaan user story, AC, tipe, dan prioritas untuk task berbasis NFR) | Pemilik: Rommy | Fase 07

Setiap item memiliki referensi requirement, acceptance criteria, dependensi, estimasi, dan owner (quality gate Fase 07).

- Tipe: Story (nilai langsung ke pengguna), Enabler (teknis), Spike (riset berisiko), QA.
- Prioritas mengikuti MoSCoW requirement yang dirujuk.
- Owner semua item: Rommy (pengerjaan dibantu Claude Code; tanggung jawab tetap di owner).
- Status awal: To Do. Status diperbarui di GitHub Projects selama sprint.

| ID | Item | Tipe | Repo | Requirement | User story | Acceptance criteria | Prioritas | Estimasi (jam) | Dependensi | Sprint | Owner |
|---|---|---|---|---|---|---|---|---|---|---|---|
| T-001 | Buat akun dan project: 6 repo GitHub, Supabase staging dan prod, GCP staging dan prod, Vercel, Sentry, key Gemini | Enabler | infra | NFR-27 | - | Ukuran verifikasi NFR-27 | M | 3.2 | - | S1 | Rommy |
| T-002 | Kumpulkan dan anonimkan golden dataset awal: 40 halaman dan email dari 4 platform | Enabler | rules | NFR-01..03 | - | Ukuran verifikasi NFR-01..03 | M | 5.2 | - | S1 | Rommy |
| T-010 | Scaffold 6 repo, salin CLAUDE.md dan docs/rules, PR template, branch protection | Enabler | semua | DoD | - | DoD dan dokumen acuan | M | 3.0 | T-001 | S1 | Rommy |
| T-011 | CI per repo: lint, typecheck, test, build, secret scanning, Dependabot | Enabler | semua | NFR-24 | - | Ukuran verifikasi NFR-24 | M | 4.2 | T-010 | S1 | Rommy |
| T-012 | Kontrak OpenAPI v0 dan generate klien TypeScript | Enabler | api | API_SPECIFICATION | - | DoD dan dokumen acuan | M | 3.2 | T-010 | S1 | Rommy |
| T-013 | Docker Compose lokal: PostgreSQL dan Supabase CLI | Enabler | api | INFRASTRUCTURE_DESIGN | - | Ukuran verifikasi INFRASTRUCTURE_DESIGN | M | 2.2 | T-010 | S1 | Rommy |
| T-014 | Token desain terang dan gelap, preset Tailwind, kerangka katalog i18n id dan en di core | Enabler | core | FR-35, FR-36 | US-24, US-25 | AC-35.x, AC-36.x | M | 3.2 | T-010 | S1 | Rommy |
| T-020 | Spike Gmail web: daftar email, pencarian, baca thread, ritme backfill; putuskan gmail.js atau parser sendiri | Spike | extension | R-01, ADR-005 | - | DoD dan dokumen acuan | M | 6.3 | T-010 | S1 | Rommy |
| T-030 | Schema data dan validasi Zod | Story | core | FR-15, FR-16 | US-08 | AC-15.x, AC-16.x | M | 3.0 | T-014 | S1 | Rommy |
| T-031 | Modul kripto: data key, Argon2id, HKDF, pembungkus, AES-GCM, recovery code | Story | core | FR-15, ADR-009 | US-08 | AC-15.x | M | 6.3 | T-030 | S1 | Rommy |
| T-032 | Normalisasi nama dan resolusi perusahaan | Enabler | core | BR-12, BR-13 | - | DoD dan dokumen acuan | M | 2.0 | T-030 | S2 | Rommy |
| T-033 | Klasifikasi email dwibahasa berbasis rule | Story | core | FR-08 | US-05 | AC-08.x | M | 4.3 | T-030, T-002 | S2 | Rommy |
| T-034 | Matching engine: kandidat, skor, keputusan | Story | core | FR-09, BR-14..16 | US-05 | AC-09.x | M | 5.2 | T-032 | S2 | Rommy |
| T-035 | Mesin status dan deduplikasi | Story | core | FR-11, FR-12, BR-20..26 | US-04, US-05, US-07 | AC-11.x, AC-12.x | M | 4.2 | T-030 | S2 | Rommy |
| T-036 | Skor risiko lowongan | Story | core | FR-21, BR-50, BR-51 | US-14 | AC-21.x | M | 3.2 | T-030 | S3 | Rommy |
| T-037 | Validator rule: schema dan Ed25519 | Story | core | FR-05 | US-19 | AC-05.x | M | 2.0 | T-030 | S2 | Rommy |
| T-038 | Harness golden dataset: precision dan recall di CI | Enabler | core | NFR-01..03 | - | Ukuran verifikasi NFR-01..03 | M | 3.2 | T-002, T-033 | S2 | Rommy |
| T-039 | Fungsi sanitasi data pribadi | Enabler | core | BR-43 | - | DoD dan dokumen acuan | M | 2.0 | T-030 | S3 | Rommy |
| T-040 | Kerangka API: config, slog, problem+json, healthz | Enabler | api | ADR-011 | - | DoD dan dokumen acuan | M | 3.0 | T-012 | S1 | Rommy |
| T-041 | Migrasi semua tabel, role, dan kebijakan RLS | Enabler | api | DATABASE_DESIGN, AUTHORIZATION_DESIGN | - | DoD dan dokumen acuan | M | 5.2 | T-013 | S1 | Rommy |
| T-042 | Middleware JWT (JWKS Supabase) dan klaim admin | Story | api | FR-14 | US-11 | AC-14.x | M | 3.2 | T-040 | S1 | Rommy |
| T-043 | Endpoint /me, /keys, hapus akun | Story | api | FR-15, FR-18 | US-08, US-10 | AC-15.x, AC-18.x | M | 3.0 | T-041, T-042 | S2 | Rommy |
| T-044 | Sinkronisasi vault: upsert batch, kursor, idempotency, konflik | Story | api | FR-16 | US-08 | AC-16.x | M | 5.2 | T-041, T-042 | S1 | Rommy |
| T-045 | Rate limit per pengguna dan IP | Enabler | api | NFR-10 | - | Ukuran verifikasi NFR-10 | M | 2.0 | T-040 | S3 | Rommy |
| T-046 | Resolusi dan usulan alias perusahaan | Story | api | FR-29 | US-20 | AC-29.x | S | 2.0 | T-041 | S3 | Rommy |
| T-047 | Laporan salah deteksi, laporan lowongan palsu, label, sanggahan | Story | api | FR-22, FR-28 | US-14, US-18 | AC-22.x, AC-28.x | M | 4.2 | T-041, T-042 | S3 | Rommy |
| T-048 | Rule learning: antrian, worker, klien Gemini, RDAP | Story | api | FR-27, ADR-010 | US-20 | AC-27.x | S | 6.3 | T-041 | S3 | Rommy |
| T-049 | Endpoint admin | Enabler | api | BP-11 | - | DoD dan dokumen acuan | M | 3.0 | T-047, T-048 | S4 | Rommy |
| T-04A | Dockerfile, deploy Cloud Run staging, Cloud Scheduler OIDC, Secret Manager | Enabler | api | INFRASTRUCTURE_DESIGN | - | Ukuran verifikasi INFRASTRUCTURE_DESIGN | M | 4.5 | T-040, T-001 | S1 | Rommy |
| T-050 | Schema rule dan rule 4 platform dari observasi halaman nyata | Story | rules | FR-01, FR-02 | US-01 | AC-01.x, AC-02.x | M | 6.3 | T-002, T-037 | S2 | Rommy |
| T-051 | CI rules: validasi, evaluasi golden dataset, tanda tangan, unggah ke Storage | Enabler | rules | ADR-008 | - | DoD dan dokumen acuan | M | 3.2 | T-050, T-038 | S2 | Rommy |
| T-060 | Scaffold WXT, manifest dan permission, i18n, tema | Story | extension | FR-35, FR-36 | US-24, US-25 | AC-35.x, AC-36.x | M | 3.2 | T-014 | S1 | Rommy |
| T-061 | Login lewat launchWebAuthFlow dan penyimpanan token | Story | extension | FR-14 | US-11 | AC-14.x | M | 3.3 | T-060, T-042 | S1 | Rommy |
| T-062 | Vault lokal IndexedDB, buka kunci, antrian sinkronisasi | Story | extension | FR-15, FR-16 | US-08 | AC-15.x, AC-16.x | M | 5.2 | T-031, T-044, T-061 | S2 | Rommy |
| T-063 | Pemuat rule dan kill switch | Story | extension | FR-04, FR-05 | US-19 | AC-04.x, AC-05.x | M | 2.0 | T-051, T-060 | S2 | Rommy |
| T-064 | Detektor 4 platform dan pengamat input file CV | Story | extension | FR-01, FR-02, FR-19 | US-01, US-12 | AC-01.x, AC-02.x, AC-19.x | M | 8.5 | T-063, T-035 | S2 | Rommy |
| T-065 | Pembaca Gmail dan pipeline email baru | Story | extension | FR-06, FR-08..11 | US-05, US-06, US-07 | AC-06.x, AC-08.x, AC-09.x, AC-10.x, AC-11.x | M | 5.3 | T-020, T-033, T-034 | S2 | Rommy |
| T-066 | Mesin dan UI backfill dengan checkpoint | Story | extension | FR-07 | US-03 | AC-07.x | M | 4.3 | T-065 | S3 | Rommy |
| T-067 | Wrapper Gemini Nano dan fallback ke Review | Story | extension | FR-08 | US-05 | AC-08.x | M | 2.2 | T-065 | S3 | Rommy |
| T-068 | Popup: semua state, risiko, laporan, simpan manual | Story | extension | FR-03, FR-21, FR-22, FR-33 | US-02, US-14, US-23 | AC-03.x, AC-21.x, AC-22.x, AC-33.x | M | 6.2 | T-062 | S3 | Rommy |
| T-069 | Onboarding 5 langkah | Story | extension | FR-34 | US-11 | AC-34.x | M | 5.0 | T-062 | S3 | Rommy |
| T-06A | Alarm harian: ghosted, follow-up, reminder, notifikasi | Story | extension | FR-11, FR-25, FR-26 | US-05, US-07, US-17 | AC-11.x, AC-25.x, AC-26.x | M | 3.2 | T-062 | S3 | Rommy |
| T-06B | Kirim halaman tak dikenal untuk rule learning | Story | extension | FR-27 | US-20 | AC-27.x | S | 2.0 | T-039, T-048 | S3 | Rommy |
| T-070 | Scaffold Next.js, next-intl, next-themes, token, shell responsif (sidebar dan bottom nav) | Story | web | FR-35, FR-36, NFR-28 | US-24, US-25, US-26 | AC-35.x, AC-36.x | M | 5.2 | T-014 | S2 | Rommy |
| T-071 | Login, layar kunci, dekripsi vault | Story | web | FR-14, FR-15 | US-08, US-11 | AC-14.x, AC-15.x | M | 4.0 | T-070, T-031, T-044 | S2 | Rommy |
| T-072 | Ringkasan: statistik, kanban, daftar versi HP | Story | web | FR-31 | US-22 | AC-31.x | M | 5.0 | T-071 | S3 | Rommy |
| T-073 | Semua lamaran dan detail: filter, ubah status, kalender, follow-up | Story | web | FR-24, FR-25, FR-31 | US-16, US-17, US-22 | AC-24.x, AC-25.x, AC-31.x | M | 6.2 | T-072 | S4 | Rommy |
| T-074 | Perlu dicek | Story | web | FR-10, FR-13 | US-06 | AC-10.x, AC-13.x | M | 3.2 | T-071 | S3 | Rommy |
| T-075 | Wawasan: funnel dan versi CV | Story | web | FR-19, FR-20 | US-12, US-13 | AC-19.x, AC-20.x | S | 4.0 | T-071 | S3 | Rommy |
| T-076 | Jadwal dan Lowongan berisiko | Story | web | FR-21..24 | US-14, US-15, US-16 | AC-21.x, AC-22.x, AC-23.x, AC-24.x | M | 3.2 | T-071 | S3 | Rommy |
| T-077 | Pengaturan: tampilan, Gmail, platform, keamanan, ekspor, hapus akun | Story | web | FR-17, FR-18, FR-32, FR-35, FR-36 | US-09, US-10, US-24, US-25 | AC-17.x, AC-18.x, AC-32.x, AC-35.x, AC-36.x | M | 5.0 | T-071, T-043 | S4 | Rommy |
| T-078 | Landing id dan en, privasi, ketentuan, sanggahan | Story | web | FR-30 | US-21 | AC-30.x | M | 6.2 | T-070 | S3 | Rommy |
| T-079 | Panel admin | Enabler | web | BP-11 | - | DoD dan dokumen acuan | M | 4.0 | T-049 | S4 | Rommy |
| T-080 | E2E Playwright: alur kritis, matriks bahasa, tema, lebar layar | QA | semua | NFR-28, FR-35, FR-36 | US-24, US-25, US-26 | AC-35.x, AC-36.x | M | 6.3 | T-068, T-077 | S4 | Rommy |
| T-081 | Uji keamanan: IDOR, rate limit, ZAP baseline, prompt injection | QA | semua | NFR-07, NFR-09 | - | Ukuran verifikasi NFR-07, NFR-09 | M | 4.2 | T-044, T-047 | S4 | Rommy |
| T-082 | Audit aksesibilitas kedua tema | QA | web | NFR-20, NFR-29 | - | Ukuran verifikasi NFR-20, NFR-29 | M | 3.0 | T-077 | S4 | Rommy |
| T-083 | Buffer perbaikan bug | QA | semua | DoD | - | DoD dan dokumen acuan | M | 8.7 | - | S4 | Rommy |
| T-084 | UAT bersama minimal 3 tester | QA | semua | KPI-06 | - | DoD dan dokumen acuan | M | 4.2 | T-080 | S4 | Rommy |
| T-085 | Pemindaian di CI: CodeQL, Semgrep, Gitleaks (pre-commit dan CI), OSV-Scanner, govulncheck | Enabler | semua | NFR-07, NFR-12, ADR-013 | - | Ukuran verifikasi NFR-07, NFR-12, ADR-013 | M | 3.2 | T-011 | S1 | Rommy |
| T-086 | Supply chain: Trivy scan image, SBOM CycloneDX, tanda tangan cosign, OpenSSF Scorecard, pin Actions ke SHA | Enabler | api | NFR-07, ADR-013 | - | Ukuran verifikasi NFR-07, ADR-013 | M | 4.3 | T-04A | S4 | Rommy |
| T-087 | Uji RLS dengan pgTAP dan uji IDOR otomatis | Enabler | api | NFR-09, SR-08 | - | Ukuran verifikasi NFR-09, SR-08 | M | 3.2 | T-041, T-044 | S3 | Rommy |
| T-088 | Header keamanan web dan API (CSP, HSTS, X-Content-Type-Options, Referrer-Policy) | Enabler | web | SR-03 | - | DoD dan dokumen acuan | M | 2.0 | T-070, T-040 | S3 | Rommy |
| T-089 | Korpus uji prompt injection untuk rule learning | Enabler | api | SR-13, BR-40 | - | DoD dan dokumen acuan | M | 3.0 | T-048 | S3 | Rommy |
| T-08A | ZAP baseline otomatis di CI terhadap staging | Enabler | semua | NFR-07 | - | Ukuran verifikasi NFR-07 | M | 2.2 | T-04A | S4 | Rommy |
| T-08B | Laporan pentest dengan CVSS, uji ulang, dan tulisan teknis portofolio | Enabler | semua | KPI-05 | - | DoD dan dokumen acuan | M | 6.2 | T-081 | S4 | Rommy |
| T-08C | SECURITY.md, security.txt, kebijakan pelaporan celah, badge di README | Enabler | semua | ADR-013 | - | DoD dan dokumen acuan | M | 1.2 | T-010 | S2 | Rommy |
| T-090 | Desain lengkap di Google Stitch memakai DESIGN.md dan paket prompt (prioritas 1 dan 2), cek terhadap design system, ekspor ke brand kit 1.2 | Story | brand-kit | FR-30..36, NFR-28 | US-09, US-11, US-21, US-22, US-23, US-24, US-25, US-26 | AC-30.x, AC-31.x, AC-32.x, AC-33.x, AC-34.x, AC-35.x, AC-36.x | M | 9.3 | - | S2 | Rommy |
| T-093 | Modul config terpusat dengan validasi, .env.example berkomentar, dan penegakan linter di api, web, extension; inventaris hardcode | Enabler | semua | ADR-014, SR-17 | - | DoD dan dokumen acuan | M | 3.2 | T-010 | S1 | Rommy |
| T-091 | Setup production (Supabase, Cloud Run, Vercel, bucket rule, GitHub Environment dengan approval) dan deploy beta pertama | QA | semua | ADR-014, NFR-27 | - | Ukuran verifikasi ADR-014, NFR-27 | M | 4.3 | T-04A, T-080 | S4 | Rommy |
| T-092 | Uji rollback semua komponen di staging dan uji restore backup database | QA | semua | ADR-014, docs/deployment.md | - | DoD dan dokumen acuan | M | 4.0 | T-04A | S4 | Rommy |

Catatan: `AC-NN.x` berarti seluruh acceptance criteria untuk FR tersebut di `docs/requirements/ACCEPTANCE_CRITERIA.md`.
`Ukuran verifikasi NFR-xx` berarti task dinyatakan selesai jika metode verifikasi NFR tersebut di `docs/requirements/NON_FUNCTIONAL_REQUIREMENTS.md` terpenuhi. Pemetaan lengkap semua FR, NFR, SR, BR, dan KPI ke task ada di `REQUIREMENT_COVERAGE.md`.
