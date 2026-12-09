# FEASIBILITY STUDY

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy

Skala penilaian: Layak, Layak bersyarat, Tidak layak.

## 1. Kelayakan Teknis: Layak bersyarat
| Komponen | Penilaian | Catatan |
|---|---|---|
| Deteksi apply di JobStreet, Glints, Dealls, LinkedIn | Layak | Content script membaca DOM; selector bisa berubah sehingga butuh rule remote dan kill switch |
| Pembacaan Gmail web dan backfill | Layak bersyarat | Cara tidak resmi (gmail.js atau DOM). Wajib dibuktikan lewat spike Hari 1 sebelum lanjut |
| Matching email ke lamaran | Layak | Algoritma skor dan antrian review sudah dirancang |
| Enkripsi end-to-end | Layak | WebCrypto AES-GCM; risiko utama ada di manajemen key dan recovery |
| AI rule learning | Layak | Gemini Flash di server untuk halaman publik saja |
| Gemini Nano di browser | Layak bersyarat | Butuh spesifikasi hardware tinggi; support bahasa Indonesia belum terkonfirmasi |
| Lamaran dari HP | Layak sebagian | Hanya tertangkap lewat email; PWA share target ditunda |

## 2. Kelayakan Operasional: Layak bersyarat
- Tidak butuh VPS atau laptop menyala 24 jam; semua komponen online bersifat serverless.
- Perawatan rule per platform berjalan terus; dikurangi dengan anomaly detection dan self-healing (pasca MVP).
- Pemilik proyek memegang semua peran, sehingga review independen terbatas. Mitigasi: CI ketat, tester UAT eksternal.

## 3. Kelayakan Ekonomi: Layak
Biaya awal mendekati Rp0. Lihat `BUSINESS_CASE.md` bagian Biaya. Risiko: kuota free tier berubah sewaktu-waktu.

## 4. Kelayakan Jadwal: Layak bersyarat
- Target awal 7 hari direvisi menjadi 4 sprint x 7 hari setelah estimasi rinci di Fase 07 (CR-07).
- Syarat: scope dibekukan, spike Gmail berhasil, dan fitur pasca MVP tidak ditarik masuk.
- Titik rawan keterlambatan: E2EE dan pembacaan Gmail.

## 5. Kelayakan Hukum, Privasi, dan Regulasi: Layak bersyarat
| Aspek | Kewajiban dan catatan |
|---|---|
| UU 27/2022 tentang Pelindungan Data Pribadi | Persetujuan pengguna, tujuan pemrosesan jelas, hak akses dan hapus data. Perlu dipelajari lebih rinci sebelum rilis publik |
| Kebijakan Chrome Web Store | Permission minimum, privacy policy, pengungkapan data, larangan remote code |
| Kebijakan data pengguna Google | Pembacaan Gmail wajib transparan dan sesuai tujuan |
| ToS platform job | Extension harus pasif: hanya membaca halaman yang dibuka pengguna, tanpa request tambahan atau otomasi |
| Laporan lowongan palsu | Risiko pencemaran nama baik; butuh bukti, ambang laporan, label netral, dan mekanisme sanggahan |

Catatan: penilaian ini bukan nasihat hukum.

## 6. Kesimpulan
Proyek layak dilanjutkan dengan dua syarat:
1. Spike pembacaan Gmail web berhasil di Hari 1. Jika gagal, strategi beralih ke email forwarding sebagai jalur utama.
2. Scope MVP dibekukan sesuai `PROJECT_SCOPE.md`.
