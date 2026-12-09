# PROJECT SCOPE

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy

## 1. In Scope (MVP)
### Extension (Chrome)
1. Deteksi apply otomatis di JobStreet, Glints, Dealls, dan LinkedIn secara pasif.
2. Tombol simpan manual untuk situs yang tidak dikenali.
3. Pembacaan Gmail web dan backfill email job 6 bulan terakhir.
4. Klasifikasi email (confirmation, assessment, interview, offer, rejection) dengan rule, lalu Gemini Nano sebagai fallback.
5. Matching email ke lamaran, mesin status, dan deduplikasi.
6. Enkripsi end-to-end data lamaran.
7. Tracking versi CV melalui hash lokal.
8. Deteksi lowongan palsu berbasis rule dan laporan pengguna (dengan bukti dan ambang).
9. Ghost job berbasis sinyal publik dan riwayat pribadi.
10. Asisten: link kalender, link compose Gmail untuk follow-up, reminder lewat notifikasi browser.
11. Kill switch per platform.

### Dashboard dan Landing (Next.js)
12. Landing page, privacy policy, terms of service.
13. Dashboard: daftar, kanban, detail dengan timeline, antrian Review, funnel pribadi, performa versi CV, pengaturan, export, hapus akun.
13a. Dua bahasa (Indonesia dan Inggris), mode terang dan gelap, serta tampilan responsif untuk landing dan dashboard.

### Backend (Go)
14. Autentikasi Google via Supabase, verifikasi JWT, RLS.
15. Penyimpanan ciphertext dan sinkronisasi.
16. Distribusi rule bertanda tangan, tabel alias perusahaan bersama.
17. Rule learning dengan Gemini Flash untuk halaman publik, beserta antrian.
18. Laporan salah deteksi dan laporan lowongan palsu.

### Engineering
19. Tiga environment (local, staging, production), CI/CD, golden dataset dan regression test, security scanning.

## 2. Out of Scope (MVP)
1. Statistik kolektif antar pengguna (response rate perusahaan, ghost job berbasis banyak pengguna).
2. Platform khusus Indonesia tambahan (Karirhub, MagangHub, Kalibrr, SSCASN).
3. Gmail API resmi.
4. Aplikasi mobile dan PWA share target.
5. Browser Firefox dan Safari.
6. Anomaly detection, self-healing rules, dan shadow mode lengkap.
7. Monetisasi dan fitur B2B.
8. Publikasi ke Chrome Web Store (ditangani terpisah).

## 3. Future Enhancement
Item out of scope nomor 4 sampai 7, ditambah email forwarding sebagai fallback untuk pengguna mobile.

## 4. Asumsi
1. Pengguna memakai Chrome desktop.
2. Pengguna membuka Gmail di browser desktop secara berkala.
3. Free tier layanan yang dipilih tersedia selama tahap awal.

## 5. Constraints
1. Biaya operasional Rp0 di tahap awal.
2. Tanpa VPS dan tanpa server yang harus menyala di laptop pemilik.
3. Dikerjakan satu orang dengan bantuan AI.
4. Target MVP siap beta dalam 4 sprint x 7 hari (CR-07).

## 6. Dependensi
Supabase, Google Cloud Run, Vercel, Gemini API, Gemini Nano di Chrome, struktur Gmail web, struktur halaman platform job, GitHub.

## 7. Tech Stack yang Disepakati
Go dengan Fiber dan sqlc, PostgreSQL di Supabase, Next.js dengan Tailwind dan shadcn/ui, WXT dengan React dan TypeScript, Gemini Flash dan Gemini Nano, Docker, GitHub Actions.

## 8. Estimasi Kasar
| Tahap | Durasi |
|---|---|
| Dokumen inti (Fase 02 sampai 08) | Bagian dari Hari 1 sampai 2, dibantu AI |
| Implementasi MVP sampai siap beta | 4 sprint x 7 hari, sekitar 240 jam (lihat docs/planning/EFFORT_ESTIMATION.md) |
| Fase 12 sampai 15 | Saat menjelang publikasi |
