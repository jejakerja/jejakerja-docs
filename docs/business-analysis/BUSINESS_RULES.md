# BUSINESS RULES

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 03

## A. Lamaran
| ID | Aturan |
|---|---|
| BR-01 | Lamaran otomatis hanya dibuat jika penanda sukses apply terdeteksi, bukan saat tombol apply diklik |
| BR-02 | Setiap lamaran wajib memiliki perusahaan, posisi, tanggal, dan sumber (`platform`, `email`, atau `manual`) |
| BR-03 | Lamaran dianggap duplikat jika `company_id` sama, posisi ternormalisasi sama, dan tanggal berselisih maksimal 3 hari; duplikat digabung, data yang lebih lengkap dipertahankan |
| BR-04 | Melamar ulang ke lowongan yang sama setelah lebih dari 3 hari dicatat sebagai lamaran baru |

## B. Klasifikasi dan Matching Email
| ID | Aturan |
|---|---|
| BR-10 | Hanya email dari daftar pengirim atau domain terkait lowongan yang diproses; email lain tidak dibaca |
| BR-11 | Jenis email: `confirmation`, `assessment`, `interview`, `offer`, `rejection`, `other`; email `other` diabaikan |
| BR-12 | Perusahaan ditentukan berurutan: tenant ATS dari subdomain atau link, lalu domain pengirim ke tabel alias, lalu fuzzy match nama ternormalisasi (Jaro-Winkler minimal 0,9) |
| BR-13 | Normalisasi nama: huruf kecil, hapus "PT", "Tbk", "Indonesia", dan tanda baca |
| BR-14 | Kandidat lamaran: `company_id` sama, `applied_at` sebelum tanggal email, maksimal 180 hari |
| BR-15 | Skor: ID atau URL lowongan cocok +100; thread sudah terhubung +100; kemiripan posisi 0 sampai +40; platform cocok +10; kebaruan 0 sampai +10; transisi status tidak wajar -20 |
| BR-16 | Keputusan: skor tertinggi di atas 80 dan selisih dengan kandidat kedua di atas 20, hubungkan otomatis; satu kandidat dengan perusahaan cocok, hubungkan otomatis; skor mirip, masuk Review; tanpa kandidat dan jenis `confirmation`, buat lamaran baru; tanpa kandidat dan jenis lain, buat lamaran baru berlabel "ditemukan dari email" |
| BR-17 | Pilihan pengguna di Review disimpan sebagai pemetaan thread dan alias, dan berlaku untuk email berikutnya |
| BR-18 | Pengguna memilih tepat satu akun Gmail yang dipantau; akun lain tidak dibaca (EC-01) |

## C. Mesin Status
| ID | Aturan |
|---|---|
| BR-20 | Status: `applied`, `assessment`, `interview`, `offer`, `rejected`, `ghosted`, `withdrawn` |
| BR-21 | Transisi otomatis yang sah: applied ke assessment, interview, offer, atau rejected; assessment ke interview, offer, atau rejected; interview ke interview (tahap lanjutan), offer, atau rejected; ghosted ke status mana pun jika ada email baru |
| BR-22 | Status otomatis tidak boleh mundur; transisi tidak sah masuk Review |
| BR-23 | `ghosted` diberikan otomatis setelah 30 hari tanpa email lanjutan, hanya dari `applied` atau `assessment` |
| BR-24 | Pengguna boleh mengubah status apa pun secara manual, termasuk `withdrawn`; perubahan manual tidak ditimpa otomatis kecuali ada email baru yang lebih baru |
| BR-25 | Setiap perubahan status dicatat di timeline beserta sumber dan waktunya |
| BR-26 | Jika extension dan dashboard mengubah lamaran yang sama, perubahan dengan `updated_at` terbaru yang berlaku (EC-13) |

## D. Asisten
| ID | Aturan |
|---|---|
| BR-30 | Saran follow-up muncul sekali setelah 14 hari tanpa kabar, hanya untuk status `applied` atau `assessment` |
| BR-31 | Sistem tidak pernah mengirim email atas nama pengguna |
| BR-32 | Link kalender hanya dibuat jika tanggal dan jam berhasil diekstrak; jika tidak, tombol tidak ditampilkan |

## E. Rule dan Kontribusi
| ID | Aturan |
|---|---|
| BR-40 | Kandidat rule dari AI aktif hanya setelah dikonfirmasi minimal 3 pengguna berbeda atau disetujui admin |
| BR-41 | Rule berisi data saja (pola URL, selector, teks penanda), tanpa kode |
| BR-42 | Kill switch berlaku untuk semua pengguna maksimal 24 jam setelah dipublikasikan, atau segera saat extension dibuka |
| BR-43 | Data yang dikirim ke server untuk rule learning hanya berasal dari halaman lowongan publik dan sudah dibersihkan dari email, nomor telepon, dan nama pengguna |

## F. Keamanan Pelamar
| ID | Aturan |
|---|---|
| BR-50 | Skor risiko lowongan dihitung dari sinyal: permintaan uang, email gratisan untuk perusahaan besar, kontak hanya WhatsApp, link pendek, domain tidak cocok atau baru, gaji tidak wajar, desakan waktu, laporan pengguna |
| BR-51 | Level risiko: aman, waspada, bahaya; permintaan uang langsung menghasilkan level bahaya |
| BR-52 | Laporan lowongan palsu wajib disertai bukti; satu akun hanya bisa melaporkan satu lowongan sekali |
| BR-53 | Label laporan muncul setelah 3 laporan dari akun berbeda atau review admin, dengan teks "dilaporkan oleh X pengguna" |
| BR-54 | Sanggahan perusahaan ditinjau admin; label bisa dicabut |
| BR-55 | Indikator ghost job muncul jika lowongan tayang lebih dari 60 hari, sering di-repost, berlabel "urgently hiring" terus-menerus, atau perusahaan tidak pernah membalas lamaran pengguna sebelumnya |
| BR-56 | Akun harus berumur minimal 7 hari sebelum bisa melaporkan lowongan palsu |

## G. Data dan Privasi
| ID | Aturan |
|---|---|
| BR-60 | Data lamaran hanya disimpan di server dalam bentuk ciphertext |
| BR-61 | Isi email tidak pernah dikirim ke server |
| BR-62 | File CV tidak pernah diunggah ke server Jejakerja; hanya hash, nama file, dan ukuran yang dicatat, terenkripsi |
| BR-63 | Hapus akun menghapus seluruh data pengguna di server tanpa sisa, kecuali laporan lowongan palsu yang dianonimkan |
| BR-64 | Statistik versi CV dengan kurang dari 15 lamaran diberi peringatan sampel kecil |
| BR-65 | Kunci enkripsi tidak pernah dikirim ke server dalam bentuk yang bisa dibaca |

## Status Quality Gate Fase 03
Lulus pada 8 Desember 2026. Alur bisnis, role, business rules, exception utama, dan scope MVP disetujui process owner (Rommy).
