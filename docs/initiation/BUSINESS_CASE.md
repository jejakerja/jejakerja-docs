# BUSINESS CASE

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy

## 1. Masalah dan Peluang
- Pencari kerja melamar ke puluhan sampai ratusan lowongan lintas platform. Jejak lamaran tersebar dan sulit dipantau.
- Tracker yang sudah ada (Huntr, Teal, Simplify, dan berbagai extension di Chrome Web Store) berfokus pada platform global. Tidak ditemukan tracker yang mendukung JobStreet, Glints, dan Dealls secara spesifik.
- Tracker berbasis Gmail API menghadapi biaya verifikasi dan security assessment (CASA) yang mahal. Pendekatan extension yang membaca Gmail web menghindari biaya ini.

## 2. Dampak Jika Masalah Tidak Diselesaikan
1. Pencari kerja lupa melakukan follow-up dan melewatkan undangan.
2. Pencari kerja tidak bisa menilai platform atau versi CV mana yang efektif.
3. Pencari kerja lebih rentan terhadap lowongan palsu yang meminta biaya.

## 3. Target Pengguna
- Utama: pencari kerja di Indonesia yang melamar lewat browser desktop, terutama fresh graduate dan pencari kerja aktif.
- Sekunder: pencari kerja yang melamar lewat HP (didukung sebagian melalui email; dukungan penuh direncanakan setelah MVP).

## 4. Nilai yang Ditawarkan
1. Pencatatan otomatis tanpa input manual.
2. Privasi: email diproses lokal, data lamaran terenkripsi end-to-end.
3. Wawasan: funnel pribadi, performa versi CV, peringatan lowongan berisiko.
4. Gratis untuk pengguna.

## 5. Manfaat bagi Pemilik Proyek
1. Portofolio end-to-end: engineering, QA (golden dataset, regression test, Playwright), dan security (threat model, E2EE, pentest).
2. Alat yang dipakai sendiri selama mencari kerja.
3. Potensi monetisasi di masa depan (di luar scope saat ini).

## 6. Biaya
| Item | Biaya |
|---|---|
| Hosting API (Cloud Run free tier) | Rp0 |
| Database dan auth (Supabase free tier) | Rp0 |
| Web (Vercel free tier) | Rp0 |
| AI (Gemini free tier, Gemini Nano lokal) | Rp0 |
| Monitoring (Sentry free tier, UptimeRobot) | Rp0 |
| Pendaftaran developer Chrome Web Store | Sekitar 5 USD sekali bayar, cek ulang saat mendaftar |
| Domain (opsional) | Belum ditentukan |

Biaya utama adalah waktu pemilik proyek.

## 7. KPI Awal (disetujui pemilik proyek, 8 Desember 2026)
| ID | KPI | Target | Cara ukur |
|---|---|---|---|
| KPI-01 | Precision deteksi lamaran | Minimal 95% | Golden dataset di CI |
| KPI-02 | Recall deteksi lamaran (platform yang didukung) | Minimal 90% | Golden dataset di CI |
| KPI-03 | Akurasi klasifikasi status email | Minimal 90% | Golden dataset di CI |
| KPI-04 | Waktu backfill 100 email | Kurang dari 10 menit | Uji di staging |
| KPI-05 | Vulnerability kritis dan tinggi terbuka saat rilis | 0 | Security scan dan pentest |
| KPI-06 | Tester UAT yang menyetujui | Minimal 3 | UAT_SIGN_OFF.md |

## 8. Alternatif yang Dipertimbangkan
| Alternatif | Alasan tidak dipilih |
|---|---|
| Gmail API resmi | Butuh verifikasi restricted scope dan CASA yang berbayar dan diulang tiap tahun |
| Scraping server-side ke platform job | Melanggar ToS, rawan blokir, membahayakan akun pengguna |
| Spreadsheet manual | Tidak menyelesaikan masalah utama |
| Email forwarding saja | Setup awal memberatkan; dipertahankan sebagai fallback |

## 9. Rekomendasi
Lanjut ke Fase 02 setelah spike teknis pembacaan Gmail web dinyatakan layak.
