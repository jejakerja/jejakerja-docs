# FUNCTIONAL REQUIREMENTS

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 02

Dokumen ini juga berfungsi sebagai SRS. FRD terpisah tidak dibuat karena proyek dikerjakan perorangan.

Prioritas MoSCoW: M (Must), S (Should), C (Could). Komponen: EXT (extension), WEB (landing dan dashboard), API (backend Go), RUL (repo rules).

## A. Deteksi Lamaran (Extension)
| ID | Requirement | Prioritas | Komponen | Sumber |
|---|---|---|---|---|
| FR-01 | Sistem harus mengenali halaman detail lowongan di JobStreet, Glints, Dealls, dan LinkedIn, lalu menyimpan sementara judul, perusahaan, lokasi, dan URL | M | EXT | PP-01 |
| FR-02 | Sistem harus mendeteksi apply yang berhasil di keempat platform dan membuat lamaran berstatus `applied` | M | EXT | PP-01 |
| FR-03 | Pengguna harus bisa menyimpan lamaran secara manual dari halaman mana pun lewat popup | M | EXT | PP-01 |
| FR-04 | Sistem harus bisa menonaktifkan deteksi per platform dari konfigurasi remote (kill switch) | M | EXT, RUL | R-02 |
| FR-05 | Sistem harus memuat rule deteksi dari konfigurasi remote yang bertanda tangan, memvalidasinya dengan schema, dan memperbaruinya minimal sekali sehari | M | EXT, RUL | R-02 |

## B. Email (Extension)
| ID | Requirement | Prioritas | Komponen | Sumber |
|---|---|---|---|---|
| FR-06 | Saat Gmail web dibuka, sistem harus membaca email baru dari pengirim terkait lowongan | M | EXT | PP-02 |
| FR-07 | Sistem harus melakukan backfill email lowongan 6 bulan terakhir dengan progress, jeda acak, dan bisa dilanjutkan | M | EXT | PP-01 |
| FR-08 | Sistem harus mengklasifikasikan email menjadi `confirmation`, `assessment`, `interview`, `offer`, `rejection`, atau `other` dengan rule, lalu Gemini Nano sebagai fallback | M | EXT | PP-02 |
| FR-09 | Sistem harus mencocokkan email ke lamaran memakai algoritma skor di `BUSINESS_RULES.md` (Fase 03) | M | EXT | PP-02 |
| FR-10 | Sistem harus memasukkan hasil pencocokan yang ambigu ke antrian Review | M | EXT, WEB | PP-02 |
| FR-11 | Sistem harus memperbarui status lamaran sesuai mesin status dan menandai `ghosted` setelah 30 hari tanpa kabar | M | EXT | PP-03 |
| FR-12 | Sistem harus menggabungkan lamaran duplikat dari extension dan email | M | EXT | PP-01 |
| FR-13 | Sistem harus mengingat pilihan pengguna di antrian Review (thread dan alias perusahaan) | S | EXT, API | PP-02 |

## C. Akun, Privasi, dan Data
| ID | Requirement | Prioritas | Komponen | Sumber |
|---|---|---|---|---|
| FR-14 | Pengguna harus bisa login dengan akun Google | M | WEB, EXT, API | |
| FR-15 | Data lamaran harus dienkripsi end-to-end di sisi klien; kunci dilindungi passkey atau passphrase plus recovery code | M | EXT, WEB | PP-07 |
| FR-16 | Data terenkripsi harus tersinkron antara extension dan dashboard | M | EXT, WEB, API | |
| FR-17 | Pengguna harus bisa mengekspor datanya dalam CSV dan JSON | M | WEB | UU PDP |
| FR-18 | Pengguna harus bisa menghapus akun beserta seluruh datanya | M | WEB, API | UU PDP |

## D. Wawasan
| ID | Requirement | Prioritas | Komponen | Sumber |
|---|---|---|---|---|
| FR-19 | Sistem harus mencatat versi CV per lamaran memakai hash SHA-256 yang dihitung lokal | S | EXT | PP-04 |
| FR-20 | Dashboard harus menampilkan funnel pribadi per platform dan per versi CV | S | WEB | PP-04 |
| FR-21 | Sistem harus memberi skor risiko lowongan palsu berbasis rule dengan tiga level | M | EXT | PP-05 |
| FR-22 | Pengguna harus bisa melaporkan lowongan palsu dengan bukti; peringatan muncul setelah ambang laporan dari akun berbeda atau review manual | S | EXT, API | PP-05 |
| FR-23 | Sistem harus menandai kemungkinan ghost job dari sinyal publik dan riwayat pribadi | S | EXT | PP-03 |

## E. Asisten
| ID | Requirement | Prioritas | Komponen | Sumber |
|---|---|---|---|---|
| FR-24 | Dari email interview, sistem harus menyediakan link "Add to Google Calendar" dan file `.ics` | S | EXT, WEB | PP-03 |
| FR-25 | Sistem harus menyarankan follow-up setelah 14 hari tanpa kabar, dengan membuka Gmail compose berisi draf | S | EXT, WEB | PP-03 |
| FR-26 | Sistem harus mengirim reminder dan ringkasan mingguan lewat notifikasi browser | C | EXT | PP-03 |

## F. Rule dan Kontribusi (Backend)
| ID | Requirement | Prioritas | Komponen | Sumber |
|---|---|---|---|---|
| FR-27 | Untuk halaman lowongan yang belum dikenali, sistem harus menghasilkan kandidat rule dengan Gemini Flash; rule aktif setelah validasi | S | API, RUL | R-02 |
| FR-28 | Pengguna harus bisa melaporkan salah deteksi | M | EXT, API | R-02 |
| FR-29 | Sistem harus memelihara tabel alias perusahaan bersama | S | API | PP-02 |

## G. Antarmuka
| ID | Requirement | Prioritas | Komponen | Sumber |
|---|---|---|---|---|
| FR-30 | Landing page dengan penjelasan produk, bagian privasi, privacy policy, dan terms of service | M | WEB | Kebijakan Chrome Web Store |
| FR-31 | Dashboard dengan tampilan tabel, kanban, dan detail lamaran beserta timeline status | M | WEB | PP-02 |
| FR-32 | Halaman pengaturan: aktif atau nonaktif pembacaan Gmail, platform yang dipantau | M | WEB, EXT | PP-07 |
| FR-33 | Popup extension menampilkan status halaman saat ini, 5 lamaran terakhir, dan tautan ke dashboard | M | EXT | |
| FR-34 | Onboarding setelah install: login, pengaturan kunci enkripsi, izin Gmail | M | EXT, WEB | PP-07 |
| FR-35 | Pengguna harus bisa memilih bahasa antarmuka Indonesia atau Inggris untuk extension, dashboard, dan landing; default mengikuti bahasa browser dengan fallback Indonesia | M | EXT, WEB | CR-06 |
| FR-36 | Pengguna harus bisa memilih tema Sistem, Terang, atau Gelap untuk extension dan dashboard; default Sistem | M | EXT, WEB | CR-06 |
