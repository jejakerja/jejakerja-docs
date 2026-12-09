# ADR-014: Strategi Branch, Platform CI, dan Gerbang Rilis

Status: Accepted (disetujui 9 Desember 2026) | Tanggal: 9 Desember 2026 | Pemutus: Rommy

## Konteks
Proyek perlu pemisahan local, staging, dan production yang jelas, dengan rilis yang aman dan bisa di-rollback, dikerjakan satu orang dengan bantuan AI coding agent.

## Keputusan
1. Strategi branch: trunk-based. `main` selalu siap staging; branch pendek `feature/*`, `fix/*`, `chore/*`; merge lewat Pull Request dengan squash.
2. Platform CI/CD: GitHub Actions untuk semua repo. Akses GCP lewat Workload Identity Federation; secret di GitHub Secrets dan Environments.
3. Gerbang rilis: merge ke `main` otomatis ke staging; tag `vX.Y.Z` memicu pipeline production yang menunggu approval manual di GitHub Environment `production`.
4. Konfigurasi: satu modul config per repo dengan validasi saat start, ditegakkan linter.
5. Aturan pelaksanaan: `docs/rules/environments-release.md`; dokumen operasional: `docs/environments.md` dan `docs/deployment.md`.

## Konsekuensi
- Tidak ada branch `develop` atau `release` yang panjang; konflik merge kecil.
- Rilis production selalu butuh pemilik proyek, sehingga AI agent tidak bisa merilis sendiri.
- Fitur yang belum selesai disembunyikan dengan feature flag atau tidak di-merge.

## Alternatif yang Dipertimbangkan
GitFlow (terlalu berat untuk satu developer); deploy production otomatis dari `main` (terlalu berisiko); GitLab CI atau Cloud Build (menambah platform).
