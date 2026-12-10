# Environments

Versi 0.3 (draf, diisi saat setup) | 9 Desember 2026 | Pemilik: Rommy

Dokumen hidup. Nilai yang belum ada ditulis sebagai placeholder `<...>` dan diisi pemilik proyek saat setup (Tahap 4 dan 5 di `docs/rules/environments-release.md`). Rancangan lengkap ada di `docs/architecture/INFRASTRUCTURE_DESIGN.md`.

## 1. Daftar Environment
| Environment | Tujuan | Siapa yang memakai | Data |
|---|---|---|---|
| local | Development di laptop | Pemilik proyek, AI coding agent | Seed palsu |
| CI | Tes otomatis setiap PR | GitHub Actions | Database sementara, fixture |
| staging | Uji integrasi, E2E, DAST, UAT | Pemilik proyek, tester | Akun uji, data palsu |
| production | Pengguna nyata | Pengguna | Data pengguna (terenkripsi) |

## 2. URL dan Sumber Daya
| Komponen | local | staging | production |
|---|---|---|---|
| API | `http://localhost:8080` | `<API_URL_STAGING>` | `<API_URL_PRODUCTION>` |
| Web | `http://localhost:3000` | `<WEB_URL_STAGING>` | `<WEB_URL_PRODUCTION>` |
| Supabase project | Supabase CLI lokal | `<SUPABASE_PROJECT_STAGING>` | `<SUPABASE_PROJECT_PRODUCTION>` |
| GCP project | Tidak dipakai | `<GCP_PROJECT_STAGING>` | `<GCP_PROJECT_PRODUCTION>` |
| Region Cloud Run | Tidak dipakai | `<REGION>` | `<REGION>` |
| Bucket rule | File lokal | `<RULES_BUCKET_STAGING>` | `<RULES_BUCKET_PRODUCTION>` |
| ID extension | Unpacked (berubah) | `<EXTENSION_ID_STAGING>` | `<EXTENSION_ID_PRODUCTION>` |
| OAuth client | Lokal | `<OAUTH_CLIENT_STAGING>` | `<OAUTH_CLIENT_PRODUCTION>` |
| Sentry environment | Nonaktif | `staging` | `production` |

## 3. Cara Akses
| Environment | Akses | Catatan |
|---|---|---|
| local | Langsung di laptop | Lihat README repo masing-masing |
| staging | Dashboard Supabase, GCP, Vercel dengan akun pemilik proyek (2FA) | Deploy otomatis dari `main` |
| production | Hanya pemilik proyek; deploy lewat GitHub Environments dengan approval manual | AI coding agent dilarang mengakses |

## 4. Perbedaan yang Disengaja
| Aspek | staging | production | Alasan |
|---|---|---|---|
| Extension | Unlisted, nama "Jejakerja (Staging)", ikon berbeda | Publik | Mencegah tertukar |
| Data | Akun uji | Pengguna nyata | Pemisahan data |
| Kunci penanda tangan rule | Kunci staging | Kunci production | Rule staging tidak bisa dipakai di production |
| Key Gemini | Key staging | Key production | Kuota dan audit terpisah |
| Proyek Supabase free tier | Bisa dijeda saat tidak aktif | Harus selalu aktif | Batas free tier |
| Deploy | Otomatis saat merge ke `main` | Tag rilis dan approval manual | Pengaman rilis |

Semua perbedaan lain harus nol. Jika ditemukan perbedaan yang tidak tercatat di sini, itu dianggap defect.

## 5. Daftar Variabel (nama saja, tanpa nilai)
Semua variabel dibaca lewat satu modul config per repo dan divalidasi saat start atau build. Jika ada yang kosong atau salah, aplikasi berhenti dan menampilkan daftar semua masalah tanpa menampilkan nilainya.

| Variabel | Repo | Wajib | Fungsi |
|---|---|---|---|
| `APP_ENV` | api | Ya | `local`, `staging`, atau `production` |
| `PORT` | api | Tidak (default 8080) | Port HTTP |
| `DATABASE_URL` | api | Ya | Koneksi PostgreSQL (secret; Secret Manager di staging dan production) |
| `SUPABASE_URL`, `SUPABASE_JWKS_URL` | api | Ya | Alamat Supabase dan kunci publik JWT |
| `ALLOWED_ORIGINS` | api | Ya | Origin web dan extension untuk CORS; wajib https di luar lokal |
| `GEMINI_API_KEY` | api | Di staging dan production | Rule learning (secret) |
| `SCHEDULER_AUDIENCE` | api | Di staging dan production | Verifikasi OIDC Cloud Scheduler |
| `SENTRY_DSN` | api | Di staging dan production | Pelaporan error |
| `LOG_LEVEL` | api | Tidak (default info) | `debug` dilarang di production |
| `NEXT_PUBLIC_APP_ENV` | web | Ya | Environment |
| `NEXT_PUBLIC_API_URL`, `NEXT_PUBLIC_SUPABASE_URL` | web | Ya | Alamat API dan Supabase; wajib https di luar lokal |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | web | Ya | Kunci publik Supabase |
| `NEXT_PUBLIC_SENTRY_DSN` | web | Di staging dan production | Pelaporan error |
| `WXT_APP_ENV` | extension | Ya | Environment |
| `WXT_API_URL`, `WXT_SUPABASE_URL` | extension | Ya | Alamat API dan Supabase; wajib https di luar lokal |
| `WXT_SUPABASE_ANON_KEY` | extension | Ya | Kunci publik Supabase |
| `WXT_RULES_URL`, `WXT_RULES_PUBLIC_KEY` | extension | Ya | Lokasi rule dan kunci publik Ed25519 |
| `WXT_SENTRY_DSN` | extension | Di staging dan production | Pelaporan error |

Variabel `NEXT_PUBLIC_*` dan `WXT_*` ikut masuk ke bundle dan bisa dibaca siapa saja, jadi dilarang berisi secret. `jejakerja-core` dan `jejakerja-rules` tidak membaca environment.

Daftar final ada di `.env.example` setiap repo.

## 6. CI dan Pemindaian Keamanan (T-011, T-085)
| Workflow | Repo | Isi | Kapan |
|---|---|---|---|
| `ci.yml` job `build-test` | api, core, web, extension | Install, lint, cek tipe, tes, build (urutan gagal-cepat) | Setiap PR dan push ke `main` |
| `ci.yml` job `validate` | rules | Validasi schema rule dan kill switch | Setiap PR dan push ke `main` |
| `ci.yml` job `docs-check` | docs | Tolak em dash di dokumen | Setiap PR dan push ke `main` |
| `security.yml` | semua | Gitleaks (seluruh riwayat); Semgrep, CodeQL `security-extended`, OSV-Scanner (kecuali docs); govulncheck (api) | Setiap PR, push ke `main`, dan Senin 09.00 WIB |
| `dependabot.yml` | semua | Pembaruan npm atau Go module dan GitHub Actions, dikelompokkan minor dan patch | Senin 09.00 WIB |
| `.githooks/pre-commit` | semua | Gitleaks pada perubahan yang di-stage | Setiap commit di laptop |

Aturan pipeline:
- Semua action dipin ke commit SHA; versi tertulis di komentar. Alat yang diunduh (gitleaks, golangci-lint, Semgrep, govulncheck) dikunci versinya, dan gitleaks juga dicek checksum SHA-256.
- Permission token default kosong (`permissions: {}`), tiap job hanya mendapat izin yang dibutuhkan. Checkout memakai `persist-credentials: false`.
- Versi runtime sama dengan laptop: Node dari `.nvmrc`, Go dari baris `toolchain` di `go.mod`.
- Build di CI memakai nilai env lokal palsu (bukan secret). Nilai staging dan production hanya ada di GitHub Environments (T-04A).
- Required status checks di ruleset `main`: `build-test` atau `validate` atau `docs-check`, `gitleaks`, serta `semgrep`, `codeql (...)`, `osv-scanner`, dan `govulncheck` sesuai repo.

