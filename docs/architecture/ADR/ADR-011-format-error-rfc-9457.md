# ADR-011: Format error RFC 9457

Status: Accepted | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Klien butuh format error yang konsisten.

## Keputusan
Semua error API memakai application/problem+json dengan field code dan request_id.

## Konsekuensi
Standar terbuka, mudah diuji.

## Alternatif yang Dipertimbangkan
Format JSON bebas.
