# REQUIREMENTS CHANGE LOG

Versi 1.3 | Pemilik: Rommy

Setiap perubahan requirement setelah PRD disetujui wajib dicatat di sini, beserta alasan, dampak, dan persetujuan.

| ID | Tanggal | Perubahan | Alasan | Dampak | Disetujui oleh |
|---|---|---|---|---|---|
| CR-00 | 8 Desember 2026 | Baseline awal: FR-01 sampai FR-34, NFR-01 sampai NFR-27 | Hasil Fase 02 | Tidak ada | Rommy, 8 Desember 2026 |
| CR-01 | 8 Desember 2026 | Nama produk ditetapkan Jejakerja; OQ-02 sampai OQ-05 memakai nilai usulan | Keputusan pemilik proyek | Penyesuaian nama di seluruh dokumen; tidak ada perubahan requirement | Rommy, 8 Desember 2026 |
| CR-02 | 8 Desember 2026 | Nama repo diganti dari `jobtrack-*` menjadi `jejakerja-*` (docs, api, web, extension, rules) | Konsistensi dengan nama produk | Penyesuaian nama repo di dokumen; tidak ada perubahan requirement | Rommy, 8 Desember 2026 |
| CR-03 | 8 Desember 2026 | Hasil Fase 03: status `withdrawn`, peran Admin tanpa akses data pengguna, aturan perubahan terbaru menang (BR-26), satu akun Gmail dipantau (BR-18), umur akun minimal 7 hari untuk melapor (BR-56) | Elaborasi business rules | Menambah detail pada FR-11, FR-16, FR-06, FR-22; tidak ada FR baru | Rommy, 8 Desember 2026 |

## Keputusan Pra-Baseline (dari diskusi discovery)
| Tanggal | Keputusan |
|---|---|
| 25 November 2026 | Pengguna cukup install extension; Gmail API resmi tidak dipakai |
| 25 November 2026 | Tech stack: Go, Supabase, Next.js, WXT, Gemini; polyrepo |
| 8 Desember 2026 | Statistik kolektif antar pengguna dikeluarkan dari scope |
| 8 Desember 2026 | Platform tambahan Indonesia (Karirhub, MagangHub, Kalibrr, SSCASN) dikeluarkan dari scope |
| 8 Desember 2026 | Laporan lowongan palsu, alias perusahaan bersama, rule bersama, dan laporan salah deteksi dipertahankan |
