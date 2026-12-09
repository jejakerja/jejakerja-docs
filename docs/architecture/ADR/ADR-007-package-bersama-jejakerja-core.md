# ADR-007: Package bersama jejakerja-core

Status: Accepted (disetujui 9 Desember 2026) | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Matching, mesin status, deduplikasi, kripto, dan schema data dibutuhkan extension dan dashboard. Menulis dua kali berisiko tidak konsisten.

## Keputusan
Membuat repo jejakerja-core berisi package TypeScript @jejakerja/core, dipublikasikan ke GitHub Packages (npm privat) dengan semantic versioning. Extension dan web memakai versi yang sama.

## Konsekuensi
Menambah satu repo. Logika inti teruji di satu tempat. Rilis core harus mendahului rilis extension dan web.

## Alternatif yang Dipertimbangkan
Salin kode antar repo; git submodule.
