# Keandalan

## Unhappy Path (wajib setiap fitur)
- Input kosong, invalid, atau terlalu panjang
- Data null atau tidak ditemukan
- Aksi dobel (klik ganda, halaman sukses dimuat ulang, email diproses dua kali)
- Timeout, jaringan putus, layanan eksternal error (API, Supabase, Gemini, RDAP, Gmail web)
- Pengguna tanpa izin atau kunci belum dibuka
- Operasi bersamaan pada data yang sama (extension dan dashboard mengubah lamaran yang sama)
- Struktur halaman platform atau Gmail berubah

## Error Handling
- Fail loudly, recover gracefully.
- Log: level tepat, konteks (`request_id`, `user_hash`, operasi), penyebab. Dilarang log data sensitif (lihat security.md).
- Pengguna: pesan ramah dari katalog i18n + langkah berikutnya, tanpa detail teknis.
- Error layanan lain dibungkus jadi error domain dengan kode di `docs/analysis/ERROR_HANDLING_SPECIFICATION.md`, format RFC 9457.

## Idempotency dan Konsistensi Data
- Semua PUT dan POST yang mengubah data memakai header `Idempotency-Key`.
- Email diproses sekali per message ID; lamaran dideduplikasi sesuai BR-03.
- Operasi multi-langkah memakai transaksi; tidak boleh ada data setengah jadi.
- Konflik sinkronisasi memakai `version` dan aturan BR-26.

## Pemanggilan Eksternal
- Wajib timeout (nilai di `INTEGRATION_ANALYSIS.md`).
- Retry hanya untuk operasi idempotent, dengan backoff eksponensial dan batas.
- Fallback wajib: rule terakhir yang valid, antrian lokal, tombol simpan manual, Review.

## Observability
- Alur penting punya log, metrik, dan `request_id` yang diteruskan dari klien ke API.
- Error klien dikirim ke Sentry dengan tag `env`, `platform`, `rule_version`.

## Performa
- Ukur sebelum optimasi, sertakan data sebelum dan sesudah.
- Waspadai query dalam loop, data tanpa pagination (vault memakai kursor, maksimal 200), dan kerja berat di content script (batas NFR-05: 100 ms).
