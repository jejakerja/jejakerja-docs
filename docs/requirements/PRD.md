# PRODUCT REQUIREMENTS DOCUMENT (PRD)

Produk: Jejakerja | Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 02

## 1. Ringkasan
Tagline: "Kamu fokus melamar, Jejakerja yang mencatat setiap jejaknya."

Jejakerja adalah Chrome extension dan dashboard web yang mencatat lamaran kerja secara otomatis dari JobStreet, Glints, Dealls, LinkedIn, situs perusahaan, dan email Gmail, lalu memperbarui statusnya tanpa input manual. Email diproses lokal dan data lamaran terenkripsi end-to-end.

## 2. Tujuan dan KPI
Mengacu ke `docs/initiation/BUSINESS_CASE.md` (KPI-01 sampai KPI-06, disetujui).

## 3. Persona dan Masalah
Mengacu ke `PRODUCT_DISCOVERY.md` (P-01, P-02, PP-01 sampai PP-07).

## 4. Scope
Mengacu ke `docs/initiation/PROJECT_SCOPE.md`. Seluruh requirement di dokumen ini berada di dalam scope MVP.

## 5. Ringkasan Fitur
| Epic | Fitur utama | FR |
|---|---|---|
| E-01 Pencatatan otomatis | Deteksi apply, simpan manual, backfill, deduplikasi | FR-01 sampai FR-03, FR-07, FR-12 |
| E-02 Status otomatis | Baca email, klasifikasi, matching, Review, mesin status | FR-06, FR-08 sampai FR-11, FR-13 |
| E-03 Privasi dan kontrol data | Login, E2EE, sinkronisasi, ekspor, hapus | FR-14 sampai FR-18, FR-32, FR-34 |
| E-04 Wawasan dan keamanan pelamar | Versi CV, funnel, lowongan palsu, ghost job | FR-19 sampai FR-23 |
| E-05 Asisten | Kalender, follow-up, reminder | FR-24 sampai FR-26 |
| E-06 Kualitas deteksi | Kill switch, rule remote, rule learning, laporan, alias | FR-04, FR-05, FR-27 sampai FR-29 |
| E-07 Antarmuka | Landing, dashboard, popup, dua bahasa, mode terang dan gelap, responsif | FR-30, FR-31, FR-33, FR-35, FR-36 |

Rincian: `FUNCTIONAL_REQUIREMENTS.md`, `NON_FUNCTIONAL_REQUIREMENTS.md`, `USER_STORIES.md`, `ACCEPTANCE_CRITERIA.md`.

## 6. Alur Utama
1. Pengguna install extension, login Google, membuat kunci enkripsi dan recovery code, lalu mengaktifkan pembacaan Gmail.
2. Backfill mengisi dashboard dari email 6 bulan terakhir.
3. Pengguna melamar seperti biasa; lamaran tercatat otomatis.
4. Email lanjutan memperbarui status; kasus ragu masuk antrian Review.
5. Pengguna memantau dashboard, menerima reminder, dan melakukan follow-up.

## 7. Prioritas Rilis MVP
- Must: seluruh FR berprioritas M dan NFR berprioritas M.
- Should: dikerjakan dalam sprint 7 hari jika waktu cukup; jika tidak, dipindah ke iterasi berikutnya lewat change log.
- Could: FR-26.

## 8. Ketergantungan dan Risiko
Mengacu ke `docs/initiation/INITIAL_RISK_REGISTER.md`. Risiko penentu: R-01 (Gmail web) dan R-02 (selector berubah).

## 9. Keputusan atas Pertanyaan Terbuka
OQ-01 sampai OQ-05 sudah diputuskan. Lihat `PRODUCT_DISCOVERY.md` bagian 6.

## 9a. Identitas Merek
Aset merek (logo, ikon, palet warna, tipografi, badge status, mockup UI) tersedia di `jejakerja-brand-kit/` dan menjadi masukan Fase 06.

## 10. Persetujuan
| Peran | Nama | Keputusan | Tanggal |
|---|---|---|---|
| Pemilik proyek | Rommy | Disetujui | 8 Desember 2026 |

## 11. Status Quality Gate Fase 02
Lulus pada 8 Desember 2026. Requirement inti tervalidasi, memiliki ID, acceptance criteria, prioritas, owner, dan traceability.
