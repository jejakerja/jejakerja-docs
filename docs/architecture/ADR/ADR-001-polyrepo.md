# ADR-001: Polyrepo

Status: Accepted | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Proyek terdiri dari dokumentasi, API, web, extension, dan rule dengan siklus rilis berbeda.

## Keputusan
Memakai polyrepo: jejakerja-docs, jejakerja-api, jejakerja-web, jejakerja-extension, jejakerja-rules, ditambah jejakerja-core (lihat ADR-007).

## Konsekuensi
Setiap repo punya CI dan rilis sendiri. Kontrak antar repo dijaga lewat OpenAPI dan package core. Perubahan lintas repo butuh beberapa Pull Request.

## Alternatif yang Dipertimbangkan
Monorepo (ditolak atas keputusan pemilik proyek).
