# EFFORT ESTIMATION

Versi 1.2 (disetujui 9 Desember 2026, diperbarui CR-08 dan CR-09) | Pemilik: Rommy | Fase 07

## 1. Metode
Three-point estimation (PERT) per task: O (optimis), M (paling mungkin), P (pesimis). Estimasi E = (O + 4M + P) / 6, simpangan SD = (P - O) / 6.

## 2. Asumsi
1. Satu developer (Rommy) dibantu Claude Code. Angka sudah memperhitungkan percepatan AI, termasuk waktu review, testing, dan perbaikan hasil AI.
2. Kapasitas fokus 10 jam per hari, 7 hari per sprint, sehingga 70 jam per sprint (disetujui pemilik proyek).
3. Tidak termasuk: publikasi Chrome Web Store, domain, pembelajaran security di luar task, dan waktu tunggu tester UAT.
4. Spike Gmail (T-020) berhasil. Jika gagal, ada tambahan sekitar 15 sampai 25 jam untuk jalur email forwarding.

## 3. Estimasi per Task
| ID | Task | O | M | P | E | SD |
|---|---|---|---|---|---|---|
| T-001 | Buat akun dan project: 6 repo GitHub, Supabase staging dan prod, GCP staging dan prod, Vercel, Sentry, key Gemini | 2 | 3 | 5 | 3.2 | 0.5 |
| T-002 | Kumpulkan dan anonimkan golden dataset awal: 40 halaman dan email dari 4 platform | 3 | 5 | 8 | 5.2 | 0.8 |
| T-010 | Scaffold 6 repo, salin CLAUDE.md dan docs/rules, PR template, branch protection | 2 | 3 | 4 | 3.0 | 0.3 |
| T-011 | CI per repo: lint, typecheck, test, build, secret scanning, Dependabot | 3 | 4 | 6 | 4.2 | 0.5 |
| T-012 | Kontrak OpenAPI v0 dan generate klien TypeScript | 2 | 3 | 5 | 3.2 | 0.5 |
| T-013 | Docker Compose lokal: PostgreSQL dan Supabase CLI | 1 | 2 | 4 | 2.2 | 0.5 |
| T-014 | Token desain terang dan gelap, preset Tailwind, kerangka katalog i18n id dan en di core | 2 | 3 | 5 | 3.2 | 0.5 |
| T-020 | Spike Gmail web: daftar email, pencarian, baca thread, ritme backfill; putuskan gmail.js atau parser sendiri | 4 | 6 | 10 | 6.3 | 1.0 |
| T-030 | Schema data dan validasi Zod | 2 | 3 | 4 | 3.0 | 0.3 |
| T-031 | Modul kripto: data key, Argon2id, HKDF, pembungkus, AES-GCM, recovery code | 4 | 6 | 10 | 6.3 | 1.0 |
| T-032 | Normalisasi nama dan resolusi perusahaan | 1 | 2 | 3 | 2.0 | 0.3 |
| T-033 | Klasifikasi email dwibahasa berbasis rule | 3 | 4 | 7 | 4.3 | 0.7 |
| T-034 | Matching engine: kandidat, skor, keputusan | 3 | 5 | 8 | 5.2 | 0.8 |
| T-035 | Mesin status dan deduplikasi | 3 | 4 | 6 | 4.2 | 0.5 |
| T-036 | Skor risiko lowongan | 2 | 3 | 5 | 3.2 | 0.5 |
| T-037 | Validator rule: schema dan Ed25519 | 1 | 2 | 3 | 2.0 | 0.3 |
| T-038 | Harness golden dataset: precision dan recall di CI | 2 | 3 | 5 | 3.2 | 0.5 |
| T-039 | Fungsi sanitasi data pribadi | 1 | 2 | 3 | 2.0 | 0.3 |
| T-040 | Kerangka API: config, slog, problem+json, healthz | 2 | 3 | 4 | 3.0 | 0.3 |
| T-041 | Migrasi semua tabel, role, dan kebijakan RLS | 3 | 5 | 8 | 5.2 | 0.8 |
| T-042 | Middleware JWT (JWKS Supabase) dan klaim admin | 2 | 3 | 5 | 3.2 | 0.5 |
| T-043 | Endpoint /me, /keys, hapus akun | 2 | 3 | 4 | 3.0 | 0.3 |
| T-044 | Sinkronisasi vault: upsert batch, kursor, idempotency, konflik | 3 | 5 | 8 | 5.2 | 0.8 |
| T-045 | Rate limit per pengguna dan IP | 1 | 2 | 3 | 2.0 | 0.3 |
| T-046 | Resolusi dan usulan alias perusahaan | 1 | 2 | 3 | 2.0 | 0.3 |
| T-047 | Laporan salah deteksi, laporan lowongan palsu, label, sanggahan | 3 | 4 | 6 | 4.2 | 0.5 |
| T-048 | Rule learning: antrian, worker, klien Gemini, RDAP | 4 | 6 | 10 | 6.3 | 1.0 |
| T-049 | Endpoint admin | 2 | 3 | 4 | 3.0 | 0.3 |
| T-04A | Dockerfile, deploy Cloud Run staging, Cloud Scheduler OIDC, Secret Manager | 3 | 4 | 8 | 4.5 | 0.8 |
| T-050 | Schema rule dan rule 4 platform dari observasi halaman nyata | 4 | 6 | 10 | 6.3 | 1.0 |
| T-051 | CI rules: validasi, evaluasi golden dataset, tanda tangan, unggah ke Storage | 2 | 3 | 5 | 3.2 | 0.5 |
| T-060 | Scaffold WXT, manifest dan permission, i18n, tema | 2 | 3 | 5 | 3.2 | 0.5 |
| T-061 | Login lewat launchWebAuthFlow dan penyimpanan token | 2 | 3 | 6 | 3.3 | 0.7 |
| T-062 | Vault lokal IndexedDB, buka kunci, antrian sinkronisasi | 3 | 5 | 8 | 5.2 | 0.8 |
| T-063 | Pemuat rule dan kill switch | 1 | 2 | 3 | 2.0 | 0.3 |
| T-064 | Detektor 4 platform dan pengamat input file CV | 5 | 8 | 14 | 8.5 | 1.5 |
| T-065 | Pembaca Gmail dan pipeline email baru | 3 | 5 | 9 | 5.3 | 1.0 |
| T-066 | Mesin dan UI backfill dengan checkpoint | 3 | 4 | 7 | 4.3 | 0.7 |
| T-067 | Wrapper Gemini Nano dan fallback ke Review | 1 | 2 | 4 | 2.2 | 0.5 |
| T-068 | Popup: semua state, risiko, laporan, simpan manual | 4 | 6 | 9 | 6.2 | 0.8 |
| T-069 | Onboarding 5 langkah | 3 | 5 | 7 | 5.0 | 0.7 |
| T-06A | Alarm harian: ghosted, follow-up, reminder, notifikasi | 2 | 3 | 5 | 3.2 | 0.5 |
| T-06B | Kirim halaman tak dikenal untuk rule learning | 1 | 2 | 3 | 2.0 | 0.3 |
| T-070 | Scaffold Next.js, next-intl, next-themes, token, shell responsif (sidebar dan bottom nav) | 3 | 5 | 8 | 5.2 | 0.8 |
| T-071 | Login, layar kunci, dekripsi vault | 2 | 4 | 6 | 4.0 | 0.7 |
| T-072 | Ringkasan: statistik, kanban, daftar versi HP | 3 | 5 | 7 | 5.0 | 0.7 |
| T-073 | Semua lamaran dan detail: filter, ubah status, kalender, follow-up | 4 | 6 | 9 | 6.2 | 0.8 |
| T-074 | Perlu dicek | 2 | 3 | 5 | 3.2 | 0.5 |
| T-075 | Wawasan: funnel dan versi CV | 2 | 4 | 6 | 4.0 | 0.7 |
| T-076 | Jadwal dan Lowongan berisiko | 2 | 3 | 5 | 3.2 | 0.5 |
| T-077 | Pengaturan: tampilan, Gmail, platform, keamanan, ekspor, hapus akun | 3 | 5 | 7 | 5.0 | 0.7 |
| T-078 | Landing id dan en, privasi, ketentuan, sanggahan | 4 | 6 | 9 | 6.2 | 0.8 |
| T-079 | Panel admin | 2 | 4 | 6 | 4.0 | 0.7 |
| T-080 | E2E Playwright: alur kritis, matriks bahasa, tema, lebar layar | 4 | 6 | 10 | 6.3 | 1.0 |
| T-081 | Uji keamanan: IDOR, rate limit, ZAP baseline, prompt injection | 3 | 4 | 6 | 4.2 | 0.5 |
| T-082 | Audit aksesibilitas kedua tema | 2 | 3 | 4 | 3.0 | 0.3 |
| T-083 | Buffer perbaikan bug | 6 | 8 | 14 | 8.7 | 1.3 |
| T-084 | UAT bersama minimal 3 tester | 3 | 4 | 6 | 4.2 | 0.5 |
| T-085 | Pemindaian di CI: CodeQL, Semgrep, Gitleaks (pre-commit dan CI), OSV-Scanner, govulncheck | 2 | 3 | 5 | 3.2 | 0.5 |
| T-086 | Supply chain: Trivy scan image, SBOM CycloneDX, tanda tangan cosign, OpenSSF Scorecard, pin Actions ke SHA | 3 | 4 | 7 | 4.3 | 0.7 |
| T-087 | Uji RLS dengan pgTAP dan uji IDOR otomatis | 2 | 3 | 5 | 3.2 | 0.5 |
| T-088 | Header keamanan web dan API (CSP, HSTS, X-Content-Type-Options, Referrer-Policy) | 1 | 2 | 3 | 2.0 | 0.3 |
| T-089 | Korpus uji prompt injection untuk rule learning | 2 | 3 | 4 | 3.0 | 0.3 |
| T-08A | ZAP baseline otomatis di CI terhadap staging | 1 | 2 | 4 | 2.2 | 0.5 |
| T-08B | Laporan pentest dengan CVSS, uji ulang, dan tulisan teknis portofolio | 4 | 6 | 9 | 6.2 | 0.8 |
| T-08C | SECURITY.md, security.txt, kebijakan pelaporan celah, badge di README | 1 | 1 | 2 | 1.2 | 0.2 |
| T-090 | Desain lengkap di Google Stitch memakai DESIGN.md dan paket prompt (prioritas 1 dan 2), cek terhadap design system, ekspor ke brand kit 1.2 | 6 | 9 | 14 | 9.3 | 1.3 |
| T-093 | Modul config terpusat dengan validasi, .env.example berkomentar, dan penegakan linter di api, web, extension; inventaris hardcode | 2 | 3 | 5 | 3.2 | 0.5 |
| T-091 | Setup production (Supabase, Cloud Run, Vercel, bucket rule, GitHub Environment dengan approval) dan deploy beta pertama | 3 | 4 | 7 | 4.3 | 0.7 |
| T-092 | Uji rollback semua komponen di staging dan uji restore backup database | 2 | 4 | 6 | 4.0 | 0.7 |

## 4. Total
| Ukuran | Nilai |
|---|---|
| Total estimasi (E) | 285.9 jam |
| Simpangan total | 5.6 jam |
| Rentang keyakinan sekitar 95% | 275 sampai 297 jam |
| Kapasitas per sprint (asumsi) | 70 jam |
| Jumlah sprint yang dibutuhkan | 4.1 (kapasitas 4 sprint = 280 jam) |

## 5. Kesimpulan
Seluruh scope MVP yang sudah disetujui (36 FR, termasuk dua bahasa, mode gelap, responsif, dan pipeline DevSecOps) membutuhkan sekitar 286 jam. Dengan kapasitas 70 jam per minggu, scope ini membutuhkan 4 sprint 7 hari (sekitar 28 hari). Total estimasi sedikit melebihi kapasitas 4 sprint (sekitar 6 jam); selisih ini diserap buffer bug T-083 jika tidak terpakai penuh, atau menggeser M4 sekitar 1 hari. Sprint 1 tetap 7 hari dan menghasilkan fondasi yang berjalan di staging.

Simpangan total kecil karena dihitung dengan asumsi task independen. Dalam praktik risiko saling terkait (misalnya Gmail berubah), sehingga buffer bug di Sprint 4 tetap dipertahankan.
