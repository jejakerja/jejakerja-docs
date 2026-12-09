# ADR-005: Membaca Gmail web, bukan Gmail API

Status: Accepted | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Gmail API memakai restricted scope yang mewajibkan verifikasi dan CASA berbayar tiap tahun.

## Keputusan
Content script membaca Gmail web pengguna. Library final (gmail.js atau parser DOM sendiri) diputuskan setelah spike VS-01.

## Konsekuensi
Biaya nol, tetapi tidak resmi dan bisa rusak saat Gmail berubah. Hanya berjalan saat Gmail dibuka di browser desktop.

## Alternatif yang Dipertimbangkan
Gmail API; email forwarding sebagai jalur utama.
