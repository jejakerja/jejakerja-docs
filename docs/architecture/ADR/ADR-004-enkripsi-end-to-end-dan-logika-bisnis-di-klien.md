# ADR-004: Enkripsi end-to-end dan logika bisnis di klien

Status: Accepted | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Data lamaran bersifat pribadi; pemilik proyek ingin server tidak bisa membacanya.

## Keputusan
Data lamaran dienkripsi AES-256-GCM di klien. Server hanya menyimpan ciphertext. Matching, mesin status, dan deduplikasi berjalan di klien.

## Konsekuensi
Server tidak bisa menjalankan logika atas data pengguna, mengirim notifikasi email, atau membuat statistik. Metadata seperti jumlah item dan waktu pembaruan tetap terlihat server.

## Alternatif yang Dipertimbangkan
Enkripsi at rest biasa di Supabase (server tetap bisa membaca).
