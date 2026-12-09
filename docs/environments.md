# Environments

Versi 0.1 (draf, diisi saat setup) | 9 Desember 2026 | Pemilik: Rommy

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
| Variabel | Repo | Fungsi |
|---|---|---|
| `APP_ENV` | api, web | `local`, `staging`, atau `production` |
| `DATABASE_URL` | api | Koneksi PostgreSQL (dari Secret Manager di staging dan production) |
| `SUPABASE_URL`, `SUPABASE_JWKS_URL` | api, web, extension | Alamat Supabase dan kunci publik JWT |
| `SUPABASE_ANON_KEY` | web, extension | Kunci publik Supabase untuk login |
| `GEMINI_API_KEY` | api | Rule learning (secret) |
| `ALLOWED_ORIGINS` | api | Origin web dan ID extension untuk CORS |
| `RULES_URL`, `RULES_PUBLIC_KEY` | extension | Lokasi rule dan kunci publik Ed25519 |
| `SENTRY_DSN` | api, web, extension | Pelaporan error |
| `SCHEDULER_AUDIENCE` | api | Verifikasi OIDC Cloud Scheduler |

Daftar final ada di `.env.example` setiap repo.
