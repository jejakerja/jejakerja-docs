# INTEGRATION ANALYSIS

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 04

Nilai timeout dan retry adalah usulan awal; disesuaikan setelah pengukuran di staging.

| ID | Integrasi | Mekanisme | Failure mode | Timeout | Retry | Idempotency | Fallback |
|---|---|---|---|---|---|---|---|
| INT-01 | Gmail web | Content script, gmail.js atau DOM | Struktur Gmail berubah; akses dibatasi saat backfill | 10 detik per thread | 2 kali dengan jeda | Email diproses sekali per message ID | Hentikan backfill dengan checkpoint; email forwarding sebagai future enhancement |
| INT-02 | Platform job | Content script, MutationObserver | Selector berubah | Tidak relevan | Tidak | Deduplikasi BR-03 | Tombol simpan manual, kill switch |
| INT-03 | Supabase Auth | OAuth Google | Login gagal, token kedaluwarsa | 15 detik | Refresh token otomatis | Tidak relevan | Pesan login ulang |
| INT-04 | API Jejakerja | HTTPS REST | Jaringan putus, cold start Cloud Run, 5xx | 15 detik | Backoff eksponensial 1, 2, 4, 8 detik, maksimal 5 kali | Header `Idempotency-Key` per item sinkronisasi | Antrian lokal (ST-06) |
| INT-05 | Gemini Flash | REST dari worker | Kuota habis (429), output tidak valid, timeout | 30 detik | 3 kali, backoff | Kunci hash pola URL | Item tetap di antrian; dicoba keesokan hari |
| INT-06 | Gemini Nano | Prompt API Chrome | Model tidak tersedia, hardware tidak memenuhi, output di luar enum | 20 detik | Tidak | Tidak relevan | Item masuk Review |
| INT-07 | RDAP | HTTPS dari API | Registry tidak merespons atau TLD tidak didukung | 5 detik | 1 kali | Cache per domain 7 hari | Sinyal umur domain diabaikan |
| INT-08 | Distribusi rule | File JSON bertanda tangan | File tidak tersedia, tanda tangan tidak valid | 10 detik | Cek ulang di alarm berikutnya | Versi rule | Rule terakhir yang valid |
| INT-09 | Google Calendar | URL template | Tidak ada | Tidak relevan | Tidak | Tidak relevan | File `.ics` |
| INT-10 | Gmail compose | URL template | Pengguna tidak login Gmail | Tidak relevan | Tidak | Tidak relevan | Salin draf ke clipboard |
| INT-11 | Sentry | SDK | Kuota habis | Non-blocking | Tidak | Tidak relevan | Error tetap tercatat di log lokal |

## Dependensi Kritis
1. INT-01 dan INT-02 menentukan nilai inti produk dan berada di luar kendali proyek (R-01, R-02).
2. INT-04 bersifat cold start di Cloud Run; antrian lokal membuat pengguna tidak merasakan jeda.
3. INT-05 tidak memengaruhi fungsi inti; kegagalannya hanya menunda rule baru.

## Hal yang Belum Diputuskan (untuk Fase 05)
1. Lokasi hosting file rule (GitHub Releases, Supabase Storage, atau aset statis Vercel).
2. Algoritma tanda tangan rule (misalnya Ed25519) dan pengelolaan kunci privatnya.
3. Library pembaca Gmail final (gmail.js atau parser DOM sendiri) setelah spike VS-01.
