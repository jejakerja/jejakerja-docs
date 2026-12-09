# ADR-003: Supabase untuk PostgreSQL dan Auth

Status: Accepted | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Butuh database relasional, login Google, dan RLS tanpa membangun auth sendiri.

## Keputusan
Supabase PostgreSQL dan Supabase Auth dengan provider Google. API Go memverifikasi JWT Supabase.

## Konsekuensi
Ketergantungan pada vendor. Proyek free tier bisa dijeda saat tidak aktif; staging perlu dibangunkan sebelum dipakai.

## Alternatif yang Dipertimbangkan
Firebase; Postgres di Cloud SQL (berbayar).
