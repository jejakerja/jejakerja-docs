# EDGE CASE ANALYSIS

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 03

## A. Edge Case
| ID | Kasus | Penanganan |
|---|---|---|
| EC-01 | Pengguna punya beberapa akun Gmail (`/mail/u/0`, `/mail/u/1`) | Pengguna memilih akun yang dipantau; akun lain tidak dibaca |
| EC-02 | Akun Gmail berbeda dari akun login Jejakerja | Diizinkan, setelah konfirmasi pengguna |
| EC-03 | Email berbahasa Inggris dan Indonesia | Rule klasifikasi dwibahasa |
| EC-04 | Email dari ATS (`no-reply@greenhouse.io`) | Perusahaan diambil dari tenant atau isi email (BR-12) |
| EC-05 | Lamaran lewat agensi rekrutmen | Dicatat atas nama agensi; pengguna bisa mengubah nama perusahaan |
| EC-06 | Melamar beberapa posisi di perusahaan yang sama | Matching memakai posisi dan thread; ragu masuk Review |
| EC-07 | Email balasan diteruskan (forward) oleh pengguna | Pengirim asli dibaca dari isi forward; jika gagal, masuk Review |
| EC-08 | Email interview tanpa tanggal yang jelas | Status tetap diperbarui; tombol kalender tidak ditampilkan |
| EC-09 | Email penolakan datang setelah status offer | Tidak diubah otomatis, masuk Review (BR-22) |
| EC-10 | Pengguna menarik lamaran | Status manual `withdrawn` |
| EC-11 | Pengguna menghapus email setelah diproses | Data lamaran tetap ada |
| EC-12 | Extension offline saat lamaran dibuat | Disimpan di antrian lokal, disinkronkan saat online |
| EC-13 | Dashboard dan extension mengubah lamaran yang sama | Perubahan dengan `updated_at` terbaru menang; konflik dicatat |
| EC-14 | Extension diperbarui saat backfill berjalan | Backfill dilanjutkan dari checkpoint |
| EC-15 | Zona waktu berbeda di email | Disimpan dalam UTC, ditampilkan dalam zona waktu pengguna |
| EC-16 | Halaman sukses apply dimuat ulang | Deduplikasi mencegah lamaran ganda |
| EC-17 | Apply lewat popup atau tab baru | Konteks lowongan dicocokkan dari tab asal |
| EC-18 | Lowongan dihapus dari platform | Data lamaran tetap tersimpan |
| EC-19 | Pengguna kehilangan passkey dan recovery code | Data tidak bisa dipulihkan; pengguna bisa reset akun dan mulai dari awal |
| EC-20 | Gemini Nano tidak tersedia di perangkat | Fallback ke Review, bukan gagal diam-diam |
| EC-21 | Kuota Gemini Flash habis | Request rule learning menunggu di antrian |
| EC-22 | Rule terbaru gagal validasi tanda tangan | Rule terakhir yang valid tetap dipakai |

## B. Misuse dan Abuse Case
| ID | Kasus | Mitigasi |
|---|---|---|
| AB-01 | Kompetitor atau iseng melaporkan perusahaan sah sebagai palsu | Bukti wajib, ambang 3 akun, review admin, sanggahan (BR-52 sampai BR-54) |
| AB-02 | Halaman web berisi prompt injection untuk memanipulasi rule AI | Output JSON schema ketat, kandidat rule tidak langsung aktif (BR-40) |
| AB-03 | Spam ke endpoint rule learning untuk menghabiskan kuota AI | Rate limit per pengguna dan IP, cek rule yang sudah ada sebelum memanggil AI |
| AB-04 | Penyerang mencoba membaca data pengguna lain (IDOR) | RLS, cek kepemilikan di API, data terenkripsi |
| AB-05 | Penipu mengirim email yang meniru platform job | Skor risiko memeriksa domain pengirim; domain tidak resmi menaikkan risiko |
| AB-06 | Rule berbahaya disisipkan ke config | Tanda tangan digital dan validasi schema |
| AB-07 | Akun palsu massal untuk memanipulasi ambang laporan | Rate limit pembuatan laporan, umur akun minimal 7 hari untuk melapor (BR-56), review admin |
| AB-08 | Pencurian token sesi dari extension | Token di `chrome.storage`, masa berlaku singkat, refresh token dari Supabase |

## C. Kebutuhan Audit
1. Perubahan status rule dan kill switch tercatat di riwayat Git repo rules.
2. Laporan lowongan palsu dan keputusan admin tercatat beserta waktu.
3. Timeline status lamaran tercatat di data pengguna (terenkripsi).
