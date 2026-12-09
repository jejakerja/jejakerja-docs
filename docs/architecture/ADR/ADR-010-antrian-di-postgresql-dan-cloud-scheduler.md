# ADR-010: Antrian di PostgreSQL dan Cloud Scheduler

Status: Accepted | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Rule learning tidak harus real-time dan volumenya kecil.

## Keputusan
Tabel rule_jobs sebagai antrian dengan SELECT FOR UPDATE SKIP LOCKED. Cloud Scheduler memanggil endpoint internal API setiap 15 menit dengan autentikasi OIDC.

## Konsekuensi
Tanpa Redis atau broker. Latensi rule baru sampai 15 menit.

## Alternatif yang Dipertimbangkan
Cloud Tasks; Redis.
