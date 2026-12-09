# SYSTEM BOUNDARY

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 04

## 1. Di Dalam Sistem
| Komponen | Repo | Keterangan |
|---|---|---|
| Content script platform | jejakerja-extension | Deteksi lowongan dan apply di JobStreet, Glints, Dealls, LinkedIn |
| Content script Gmail | jejakerja-extension | Membaca email lowongan dan backfill |
| Background service worker | jejakerja-extension | Matching, mesin status, enkripsi, sinkronisasi, alarm, pemuatan rule |
| Popup, halaman onboarding, halaman opsi | jejakerja-extension | Antarmuka extension |
| Landing page | jejakerja-web | Publik |
| Dashboard | jejakerja-web | Dekripsi dan tampilan data di browser |
| API | jejakerja-api | Auth, sinkronisasi ciphertext, laporan, rule learning, alias |
| Worker antrian | jejakerja-api | Memproses antrian rule learning, dipicu terjadwal |
| Database dan Auth | Supabase | PostgreSQL dengan RLS, Supabase Auth |
| Repo dan distribusi rule | jejakerja-rules | Rule bertanda tangan, kill switch, golden dataset |

## 2. Di Luar Sistem (Aktor dan Dependensi Eksternal)
| Pihak | Jenis | Interaksi |
|---|---|---|
| Pengguna | Aktor | Melalui extension dan dashboard |
| Admin | Aktor | Melalui repo rules, panel admin sederhana, dan Supabase |
| Gmail web | Sistem eksternal | Dibaca oleh content script, tidak ada API resmi |
| Platform job | Sistem eksternal | DOM dibaca secara pasif |
| Situs perusahaan | Sistem eksternal | Dibaca saat pengguna menekan simpan manual |
| Google OAuth | Layanan | Login melalui Supabase Auth |
| Gemini API (Flash) | Layanan | Dipanggil dari API untuk rule learning |
| Gemini Nano (Chrome) | Layanan lokal | Dipanggil dari extension untuk klasifikasi fallback |
| Layanan RDAP | Layanan | Dicek API untuk umur domain (skor risiko) |
| Google Calendar dan Gmail compose | Layanan | Dibuka lewat URL template, tanpa API |
| Sentry | Layanan | Pelaporan error |
| GitHub | Layanan | Version control, CI/CD |

## 3. Trust Boundaries
| ID | Batas | Data yang melintas | Prinsip |
|---|---|---|---|
| TB-01 | Halaman web (DOM) ke content script | Teks halaman dan email | Semua isi halaman tidak dipercaya; tidak dieksekusi, hanya dibaca dan divalidasi |
| TB-02 | Content script ke background worker | Hasil ekstraksi | Pesan divalidasi schema; content script tidak memegang kunci atau token |
| TB-03 | Extension dan dashboard ke API | Ciphertext, laporan, halaman publik | HTTPS, JWT, rate limit, validasi input |
| TB-04 | API ke database | Query | RLS dan query berparameter; service role hanya untuk worker |
| TB-05 | API ke Gemini | Teks halaman publik yang sudah dibersihkan | Output JSON schema ketat; hasil diperlakukan sebagai kandidat |
| TB-06 | Distribusi rule ke extension | File rule | Tanda tangan digital dan validasi schema |
| TB-07 | Extension ke Gemini Nano | Teks email | Tetap di perangkat; output divalidasi enum |

## 4. Konteks Sistem (Level 0)
```mermaid
flowchart LR
  U[Pengguna] --> EXT[Extension Jejakerja]
  U --> WEB[Web Jejakerja]
  A[Admin] --> RULES[Repo rules]
  EXT -->|baca DOM| PJ[Platform job]
  EXT -->|baca DOM| GM[Gmail web]
  EXT --> NANO[Gemini Nano]
  EXT <-->|HTTPS| API[API Go]
  WEB <-->|HTTPS| API
  API <--> DB[(Supabase Postgres)]
  API --> FLASH[Gemini Flash]
  API --> RDAP[RDAP]
  RULES -->|rule bertanda tangan| EXT
  EXT --> SEN[Sentry]
  WEB --> SEN
  API --> SEN
```
