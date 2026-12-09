# RELEASE PLAN

Versi 1.2 (disetujui 9 Desember 2026, diperbarui CR-08 dan CR-09) | Pemilik: Rommy | Fase 07

## Milestone
| Milestone | Akhir sprint | Isi | Kriteria |
|---|---|---|---|
| M1 Fondasi | Sprint 1 | Repo, CI, API inti dan migrasi di staging, kripto core, login extension, keputusan Gmail | CI hijau di semua repo, API staging lulus health check, keputusan spike tercatat |
| M2 Pencatatan otomatis | Sprint 2 | Desain lengkap, deteksi 4 platform, Gmail, matching, status, vault terenkripsi, login dan layar kunci dashboard | Golden dataset memenuhi KPI-01 sampai KPI-03 di CI, lamaran dari platform dan email tersimpan terenkripsi di staging |
| M3 MVP hampir lengkap | Sprint 3 | Backfill, popup, onboarding, dashboard, Perlu dicek, wawasan, jadwal, landing, dua bahasa, mode gelap, responsif | Acceptance criteria FR terkait diverifikasi manual di staging |
| M4 Siap beta | Sprint 4 | Detail lamaran, pengaturan, admin, production dengan approval, rollback dan restore teruji, E2E, keamanan, supply chain, laporan pentest, aksesibilitas, bug, UAT | KPI-05 dan KPI-06 tercapai, quality gate Fase 10 dan 11 lulus, SECURITY_SIGN_OFF ditandatangani |

## Rilis
| Rilis | Target | Lingkungan | Pengguna |
|---|---|---|---|
| v0.1.0 | M1 | Staging | Pemilik proyek |
| v0.2.0 | M2 | Staging | Pemilik proyek |
| v0.3.0 | M3 | Staging, extension unlisted | Pemilik proyek dan tester |
| v1.0.0-beta | M4 | Production, extension unlisted | Tester UAT |
| v1.0.0 | Setelah Fase 12 dan 13 | Production, Chrome Web Store publik | Publik (di luar rencana ini) |

Semua repo kode bersifat publik di GitHub sejak Sprint 1 (ADR-013).

## Kebijakan Rilis
1. Semantic versioning untuk semua repo.
2. Rilis ke production butuh approval manual pemilik proyek (GitHub Environments).
3. Item yang tidak selesai di sprint kembali ke backlog dan dicatat; tidak menunda milestone tanpa keputusan pemilik proyek.
## Status Quality Gate Fase 07
Lulus pada 9 Desember 2026. Diperbarui dengan CR-08 (task DevSecOps dan repo publik) dan CR-09 (pemisahan environment dan gerbang rilis) atas permintaan pemilik proyek.
