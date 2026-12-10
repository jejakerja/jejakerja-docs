# REQUIREMENTS CHANGE LOG

Versi 1.10 | Pemilik: Rommy

Setiap perubahan requirement setelah PRD disetujui wajib dicatat di sini, beserta alasan, dampak, dan persetujuan.

| ID | Tanggal | Perubahan | Alasan | Dampak | Disetujui oleh |
|---|---|---|---|---|---|
| CR-00 | 8 Desember 2026 | Baseline awal: FR-01 sampai FR-34, NFR-01 sampai NFR-27 | Hasil Fase 02 | Tidak ada | Rommy, 8 Desember 2026 |
| CR-01 | 8 Desember 2026 | Nama produk ditetapkan Jejakerja; OQ-02 sampai OQ-05 memakai nilai usulan | Keputusan pemilik proyek | Penyesuaian nama di seluruh dokumen; tidak ada perubahan requirement | Rommy, 8 Desember 2026 |
| CR-02 | 8 Desember 2026 | Nama repo diganti dari `jobtrack-*` menjadi `jejakerja-*` (docs, api, web, extension, rules) | Konsistensi dengan nama produk | Penyesuaian nama repo di dokumen; tidak ada perubahan requirement | Rommy, 8 Desember 2026 |
| CR-03 | 8 Desember 2026 | Hasil Fase 03: status `withdrawn`, peran Admin tanpa akses data pengguna, aturan perubahan terbaru menang (BR-26), satu akun Gmail dipantau (BR-18), umur akun minimal 7 hari untuk melapor (BR-56) | Elaborasi business rules | Menambah detail pada FR-11, FR-16, FR-06, FR-22; tidak ada FR baru | Rommy, 8 Desember 2026 |
| CR-04 | 9 Desember 2026 | Repo keenam `jejakerja-core` (ADR-007); MVP memakai passphrase dan recovery code, passkey ditunda (ADR-009) | Hasil Fase 05 | FR-15 tetap terpenuhi lewat passphrase; menambah repo dan pipeline publikasi package | Rommy, 9 Desember 2026 |
| CR-05 | 9 Desember 2026 | Brand kit 1.1: token aksesibilitas WCAG AA, label status Indonesia dengan pemetaan ke status sistem, menu dashboard (Perlu dicek, Wawasan, Jadwal, Lowongan berisiko), 7 mockup layar baru; dokumen discovery disesuaikan dengan warna periwinkle dan wordmark satu warna | Hasil Fase 06 | Tidak ada perubahan FR; mengubah tampilan FR-10, FR-19, FR-20, FR-24, FR-31 | Rommy, 9 Desember 2026 |
| CR-06 | 9 Desember 2026 | Tambah FR-35 (bahasa Indonesia dan Inggris), FR-36 (tema Sistem, Terang, Gelap), NFR-28 (responsif), NFR-29 (kontras kedua tema), NFR-30 (tanpa kedipan tema); NFR-19 diperluas ke dua bahasa; US-24 sampai US-26 | Permintaan pemilik proyek di Fase 06 | Menambah pekerjaan i18n dan tema di extension dan web; berisiko menambah durasi sprint | Rommy, 9 Desember 2026 |
| CR-07 | 9 Desember 2026 | Target jadwal MVP diubah dari 7 hari menjadi 4 sprint x 7 hari dengan kapasitas 10 jam per hari | Estimasi PERT Fase 07 sekitar 240 jam | Tidak ada perubahan requirement; charter, scope, dan feasibility disesuaikan | Rommy, 9 Desember 2026 |
| CR-08 | 9 Desember 2026 | Repo publik dan toolchain DevSecOps (ADR-013); 8 task DevSecOps baru (T-085 sampai T-08C) dan task desain Stitch (T-090); estimasi menjadi sekitar 274 jam, tetap 4 sprint | Permintaan pemilik proyek: security sebagai portofolio | Tidak ada FR baru; menambah security requirement SR di Fase 11 | Rommy, 9 Desember 2026 |
| CR-09 | 9 Desember 2026 | Panduan pemisahan environment dan alur rilis: aturan `environments-release.md`, ADR-014, `docs/environments.md`, `docs/deployment.md`, branch `feature/fix/chore`, task T-091 (setup production), T-092 (uji rollback dan restore), T-093 (modul config); estimasi menjadi sekitar 286 jam | Permintaan pemilik proyek | Tidak ada FR baru; total sedikit melebihi kapasitas 4 sprint (sekitar 6 jam) | Rommy, 9 Desember 2026 |
| CR-10 | 10 Desember 2026 | Tambah AC-24.2 (unduh `.ics`), AC-24.3 (tombol kalender tersembunyi tanpa tanggal dan jam, sesuai BR-32), dan AC-26.2 (ringkasan mingguan lewat notifikasi browser) agar FR-24 dan FR-26 tercakup penuh; traceability matrix diperbarui | Audit konsistensi E-05 (issue #5): FR-24 dan FR-26 belum punya AC untuk seluruh isi requirement | Tidak ada perubahan FR; menambah AC dan mengubah rujukan AC di traceability matrix | Menunggu persetujuan Rommy |

## Keputusan Pra-Baseline (dari diskusi discovery)
| Tanggal | Keputusan |
|---|---|
| 25 November 2026 | Pengguna cukup install extension; Gmail API resmi tidak dipakai |
| 25 November 2026 | Tech stack: Go, Supabase, Next.js, WXT, Gemini; polyrepo |
| 8 Desember 2026 | Statistik kolektif antar pengguna dikeluarkan dari scope |
| 8 Desember 2026 | Platform tambahan Indonesia (Karirhub, MagangHub, Kalibrr, SSCASN) dikeluarkan dari scope |
| 8 Desember 2026 | Laporan lowongan palsu, alias perusahaan bersama, rule bersama, dan laporan salah deteksi dipertahankan |
