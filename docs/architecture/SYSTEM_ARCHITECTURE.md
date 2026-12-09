# SYSTEM ARCHITECTURE

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

## 1. Gaya Arsitektur
Local-first dengan enkripsi end-to-end. Klien (extension dan dashboard) memegang logika bisnis dan kunci. Server bersifat "zero-knowledge" untuk data lamaran dan hanya mengelola identitas, penyimpanan ciphertext, serta pengetahuan publik bersama (rule, alias, laporan).

## 2. Repo dan Tanggung Jawab
| Repo | Isi | Bahasa |
|---|---|---|
| jejakerja-docs | Dokumentasi SDLC | Markdown |
| jejakerja-core | Schema data, kripto, matching, mesin status, deduplikasi, skor risiko, validator rule | TypeScript |
| jejakerja-extension | Content script, background worker, popup, onboarding | TypeScript, React (WXT) |
| jejakerja-web | Landing, dashboard, panel admin | TypeScript, Next.js |
| jejakerja-api | REST API, worker antrian, migrasi | Go |
| jejakerja-rules | Rule per platform, JSON schema, golden dataset, CI penandatangan | JSON, TypeScript (script CI) |

## 3. Arah Dependensi
1. extension dan web bergantung pada core. Core tidak bergantung pada apa pun selain library standar dan WebCrypto.
2. extension dan web berbicara ke api lewat kontrak OpenAPI.
3. extension membaca rule dari Storage dan memverifikasinya dengan validator di core.
4. api tidak bergantung pada repo TypeScript.

## 4. Ringkasan Teknologi
| Lapisan | Teknologi |
|---|---|
| Extension | WXT, React, TypeScript, Manifest V3 |
| Web | Next.js App Router, Tailwind CSS, shadcn/ui |
| Core | TypeScript, WebCrypto, hash-wasm (Argon2id), Zod |
| API | Go, Fiber, sqlc, pgx, golang-migrate |
| Data | Supabase PostgreSQL, Supabase Auth, Supabase Storage |
| AI | Gemini Flash (server), Gemini Nano (browser) |
| Infrastruktur | Google Cloud Run, Cloud Scheduler, Secret Manager, Artifact Registry, Vercel |
| Observability | Sentry, Cloud Logging, UptimeRobot |
| CI/CD | GitHub Actions dengan Workload Identity Federation |

## 5. Pandangan Runtime
```mermaid
flowchart TB
  subgraph Browser pengguna
    CSP[Content script platform]
    CSG[Content script Gmail]
    BG[Background worker + core]
    UI[Popup dan onboarding]
    D[Dashboard + core]
  end
  subgraph Google Cloud
    API[Cloud Run: jejakerja-api]
    SCH[Cloud Scheduler]
    SM[Secret Manager]
  end
  subgraph Supabase
    AUTH[Auth]
    PG[(PostgreSQL + RLS)]
    ST[Storage: rules.json + sig]
  end
  CSP --> BG
  CSG --> BG
  UI --> BG
  BG -->|ciphertext, laporan| API
  D -->|ciphertext| API
  BG -->|unduh rule| ST
  API --> PG
  API --> AUTH
  SCH -->|OIDC| API
  API --> GEM[Gemini Flash]
  API --> RDAP[RDAP]
  SM --> API
  BG --> NANO[Gemini Nano]
```

## 6. Keputusan Penting
Lihat folder `ADR/` (ADR-001 sampai ADR-012). Seluruh ADR berstatus Accepted per 9 Desember 2026.

## 7. Atribut Kualitas dan Cara Dicapai
| Atribut | Cara |
|---|---|
| Privasi | ADR-004, sanitasi sebelum rule learning, isi email tidak keluar perangkat |
| Keandalan | Antrian lokal, rule terakhir yang valid, fallback manual |
| Keamanan | RLS, JWT, rule bertanda tangan, rate limit, least privilege |
| Biaya | Serverless dan free tier, logika berat di klien |
| Maintainability | Core bersama, kontrak OpenAPI, golden dataset, CI per repo |
| Skalabilitas | Beban per pengguna ada di klien; server menangani operasi ringan |

## 8. Status Quality Gate Fase 05
Lulus pada 9 Desember 2026. Arsitektur, data, API, auth, keamanan, integrasi, infrastruktur, dan observability disetujui pemilik proyek.
