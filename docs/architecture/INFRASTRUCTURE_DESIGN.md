# INFRASTRUCTURE DESIGN

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

## 1. Environment
| Item | Local | Staging | Production |
|---|---|---|---|
| Database | PostgreSQL di Docker Compose | Supabase project `jejakerja-staging` | Supabase project `jejakerja-prod` |
| Auth | Supabase CLI lokal | Supabase staging | Supabase production |
| API | `go run` atau Docker, port 8080 | Cloud Run `jejakerja-api` di GCP project `jejakerja-staging` | Cloud Run `jejakerja-api` di GCP project `jejakerja-prod` |
| Web | `next dev`, port 3000 | Vercel preview dan `staging.<domain>` | `<domain>` |
| Extension | Load unpacked, mode dev | Chrome Web Store unlisted | Chrome Web Store publik |
| Rule | File lokal | Bucket staging | Bucket production |
| Gemini key | Key dev | Key staging | Key production |
| Sentry | Nonaktif | Environment `staging` | Environment `production` |

Catatan: ketersediaan dua project Supabase gratis harus dicek saat setup. Proyek free tier yang tidak aktif bisa dijeda.

## 2. Topologi Google Cloud (per environment)
| Layanan | Konfigurasi |
|---|---|
| Cloud Run | Region `asia-southeast2` (Jakarta), min instance 0, max instance 3, CPU hanya saat request |
| Artifact Registry | Image Docker API |
| Secret Manager | Database URL, Gemini key, kunci signing internal |
| Cloud Scheduler | Panggil `/internal/jobs/rules` setiap 15 menit dengan OIDC |
| Service account | `api-runtime` (akses secret saja), `scheduler-invoker` (invoke Cloud Run), `deployer` (dipakai GitHub Actions lewat Workload Identity Federation) |
| Budget alert | Notifikasi di 1 USD dan 5 USD |

Ketersediaan region dan kuota free tier diverifikasi saat setup.

## 3. CI/CD
| Repo | Pull Request | Merge ke main | Tag rilis |
|---|---|---|---|
| jejakerja-api | Lint, test, gosec, govulncheck, build image, scan image | Deploy staging, migrasi staging | Deploy production dengan approval manual |
| jejakerja-web | Lint, test, build, Vercel preview | Deploy staging | Promote production dengan approval |
| jejakerja-extension | Lint, test, build, Playwright | Artefak zip staging | Unggah ke Chrome Web Store (di luar target 7 hari) |
| jejakerja-core | Lint, test, golden dataset | Publikasi versi prerelease | Publikasi versi stabil |
| jejakerja-rules | Validasi schema, evaluasi golden dataset | Tanda tangan dan unggah ke staging | Unggah ke production dengan approval |

## 4. Domain dan DNS
Domain belum ditentukan (OQ-01). Subdomain yang direncanakan: `<domain>`, `staging.<domain>`, `api.<domain>`, `api-staging.<domain>`.

## 5. Backup dan Recovery
| Komponen | Strategi | RPO | RTO |
|---|---|---|---|
| PostgreSQL | Backup Supabase atau `pg_dump` mingguan terenkripsi (DATABASE_DESIGN.md bagian 5) | 7 hari | 4 jam |
| Rule | Riwayat Git di jejakerja-rules | 0 | 30 menit |
| Kode | GitHub | 0 | Tidak relevan |
| Data lamaran | Ciphertext di server dan salinan lokal di perangkat pengguna | Mengikuti database | Mengikuti database |
