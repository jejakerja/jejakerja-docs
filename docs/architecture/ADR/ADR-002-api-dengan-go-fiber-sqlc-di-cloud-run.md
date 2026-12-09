# ADR-002: API dengan Go, Fiber, sqlc di Cloud Run

Status: Accepted | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Butuh backend ringan, murah, tanpa VPS, dan bernilai portofolio.

## Keputusan
Go dengan Fiber, query type-safe lewat sqlc, migrasi dengan golang-migrate, dikemas Docker dan dijalankan di Google Cloud Run.

## Konsekuensi
Biaya nol saat trafik rendah. Ada cold start; dimitigasi antrian lokal di extension. Dua bahasa (Go dan TypeScript).

## Alternatif yang Dipertimbangkan
Hono di Cloudflare Workers; Laravel di VPS.
