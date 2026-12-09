# MVP PRIORITIZATION

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 03

## 1. Prinsip
1. Vertical slice pertama: install, login, deteksi apply di satu platform, tampil di dashboard.
2. Risiko teknis terbesar dikerjakan paling awal (R-01 Gmail web).
3. Fitur Should dikerjakan setelah semua Must selesai dan lulus test.

## 2. Wajib (Must)
| Kelompok | FR |
|---|---|
| Deteksi dan simpan manual | FR-01, FR-02, FR-03 |
| Rule remote dan kill switch | FR-04, FR-05 |
| Email, backfill, matching, Review, status, deduplikasi | FR-06 sampai FR-12 |
| Akun, E2EE, sinkronisasi, ekspor, hapus | FR-14 sampai FR-18 |
| Skor risiko lowongan | FR-21 |
| Laporan salah deteksi | FR-28 |
| Landing, dashboard, pengaturan, popup, onboarding | FR-30 sampai FR-34 |
| Dua bahasa dan tema | FR-35, FR-36 |

## 3. Sebaiknya (Should)
| Kelompok | FR |
|---|---|
| Belajar dari Review | FR-13 |
| Versi CV dan funnel | FR-19, FR-20 |
| Laporan lowongan palsu dan ghost job | FR-22, FR-23 |
| Kalender dan follow-up | FR-24, FR-25 |
| Rule learning AI dan alias bersama | FR-27, FR-29 |

## 4. Bisa (Could)
| FR | Fitur |
|---|---|
| FR-26 | Reminder dan ringkasan mingguan |

## 5. Out of Scope dan Future Enhancement
Mengacu ke `docs/initiation/PROJECT_SCOPE.md` bagian 2 dan 3.

## 6. Urutan Vertical Slice
| Slice | Isi |
|---|---|
| VS-01 | Spike Gmail web (bukti kelayakan R-01) |
| VS-02 | Login, kunci enkripsi, lamaran manual tersimpan terenkripsi dan tampil di dashboard |
| VS-03 | Deteksi apply otomatis di satu platform, lalu tiga platform lain |
| VS-04 | Pemrosesan email, matching, Review, mesin status |
| VS-05 | Backfill |
| VS-06 | Skor risiko, ekspor, hapus akun, landing |
| VS-07 | Fitur Should sesuai sisa waktu |
