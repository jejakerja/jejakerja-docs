# RELEASE PLAN

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 07

## Milestone
| Milestone | Akhir sprint | Isi | Kriteria |
|---|---|---|---|
| M1 Fondasi | Sprint 1 | Repo, CI, API inti dan migrasi di staging, kripto core, login extension, keputusan Gmail | CI hijau di semua repo, API staging lulus health check, keputusan spike tercatat |
| M2 Pencatatan otomatis | Sprint 2 | Deteksi 4 platform, Gmail dan backfill, matching, Review, vault terenkripsi, dashboard ringkasan | Golden dataset memenuhi KPI-01 sampai KPI-03 di CI, alur apply sampai dashboard berjalan di staging |
| M3 MVP fitur lengkap | Sprint 3 | Seluruh FR Must dan Should, dua bahasa, mode gelap, responsif, landing | Semua acceptance criteria FR diverifikasi manual di staging |
| M4 Siap beta | Sprint 4 | E2E, keamanan, aksesibilitas, bug, UAT | KPI-05 dan KPI-06 tercapai, quality gate Fase 10 dan 11 lulus |

## Rilis
| Rilis | Target | Lingkungan | Pengguna |
|---|---|---|---|
| v0.1.0 | M1 | Staging | Pemilik proyek |
| v0.2.0 | M2 | Staging | Pemilik proyek |
| v0.3.0 | M3 | Staging, extension unlisted | Pemilik proyek dan tester |
| v1.0.0-beta | M4 | Production, extension unlisted | Tester UAT |
| v1.0.0 | Setelah Fase 12 dan 13 | Production, Chrome Web Store publik | Publik (di luar rencana ini) |

## Kebijakan Rilis
1. Semantic versioning untuk semua repo.
2. Rilis ke production butuh approval manual pemilik proyek (GitHub Environments).
3. Item yang tidak selesai di sprint kembali ke backlog dan dicatat; tidak menunda milestone tanpa keputusan pemilik proyek.

## Status Quality Gate Fase 07
Lulus pada 9 Desember 2026. Setiap item backlog memiliki referensi requirement, acceptance criteria, dependensi, estimasi, dan owner. Pemilik proyek menyetujui kapasitas 10 jam per hari dan rencana 4 sprint.
