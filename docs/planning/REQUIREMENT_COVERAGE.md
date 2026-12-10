# REQUIREMENT COVERAGE

Versi 1.0 | 10 Desember 2026 | Pemilik: Rommy | Fase 07 (pelengkap PRODUCT_BACKLOG)

Pemetaan setiap requirement ke task backlog. Dipakai untuk membuat issue di GitHub Projects (`tools/github-project`) dan diperiksa otomatis: skrip berhenti jika ada requirement tanpa task.

## Ringkasan

| Jenis | Jumlah | Tanpa task |
|---|---|---|
| FR | 36 | 0 |
| NFR | 30 | 0 |
| SR | 24 | 0 |
| BR | 40 | 0 |
| KPI | 6 | 0 |
| US | 26 | 0 |
| AC | 59 | 0 |

Jumlah task: 70.

## Functional Requirements

| ID | Requirement | Task |
|---|---|---|
| FR-01 | Sistem harus mengenali halaman detail lowongan di JobStreet, Glints, Dealls, dan LinkedIn, lalu menyimpan sementara judul, perusahaan, lokasi, dan URL | T-050, T-064 |
| FR-02 | Sistem harus mendeteksi apply yang berhasil di keempat platform dan membuat lamaran berstatus `applied` | T-050, T-064 |
| FR-03 | Pengguna harus bisa menyimpan lamaran secara manual dari halaman mana pun lewat popup | T-068 |
| FR-04 | Sistem harus bisa menonaktifkan deteksi per platform dari konfigurasi remote (kill switch) | T-063 |
| FR-05 | Sistem harus memuat rule deteksi dari konfigurasi remote yang bertanda tangan, memvalidasinya dengan schema, dan memperbaruinya minimal sekali sehari | T-037, T-063 |
| FR-06 | Saat Gmail web dibuka, sistem harus membaca email baru dari pengirim terkait lowongan | T-065 |
| FR-07 | Sistem harus melakukan backfill email lowongan 6 bulan terakhir dengan progress, jeda acak, dan bisa dilanjutkan | T-066 |
| FR-08 | Sistem harus mengklasifikasikan email menjadi `confirmation`, `assessment`, `interview`, `offer`, `rejection`, atau `other` dengan rule, lalu Gemini Nano sebagai fallback | T-033, T-065, T-067 |
| FR-09 | Sistem harus mencocokkan email ke lamaran memakai algoritma skor di `BUSINESS_RULES.md` (Fase 03) | T-034, T-065 |
| FR-10 | Sistem harus memasukkan hasil pencocokan yang ambigu ke antrian Review | T-065, T-074 |
| FR-11 | Sistem harus memperbarui status lamaran sesuai mesin status dan menandai `ghosted` setelah 30 hari tanpa kabar | T-035, T-065, T-06A |
| FR-12 | Sistem harus menggabungkan lamaran duplikat dari extension dan email | T-035 |
| FR-13 | Sistem harus mengingat pilihan pengguna di antrian Review (thread dan alias perusahaan) | T-074 |
| FR-14 | Pengguna harus bisa login dengan akun Google | T-042, T-061, T-071 |
| FR-15 | Data lamaran harus dienkripsi end-to-end di sisi klien; kunci dilindungi passkey atau passphrase plus recovery code | T-030, T-031, T-043, T-062, T-071 |
| FR-16 | Data terenkripsi harus tersinkron antara extension dan dashboard | T-030, T-044, T-062 |
| FR-17 | Pengguna harus bisa mengekspor datanya dalam CSV dan JSON | T-077 |
| FR-18 | Pengguna harus bisa menghapus akun beserta seluruh datanya | T-043, T-077 |
| FR-19 | Sistem harus mencatat versi CV per lamaran memakai hash SHA-256 yang dihitung lokal | T-064, T-075 |
| FR-20 | Dashboard harus menampilkan funnel pribadi per platform dan per versi CV | T-075 |
| FR-21 | Sistem harus memberi skor risiko lowongan palsu berbasis rule dengan tiga level | T-036, T-068, T-076 |
| FR-22 | Pengguna harus bisa melaporkan lowongan palsu dengan bukti; peringatan muncul setelah ambang laporan dari akun berbeda atau review manual | T-047, T-068, T-076 |
| FR-23 | Sistem harus menandai kemungkinan ghost job dari sinyal publik dan riwayat pribadi | T-076 |
| FR-24 | Dari email interview, sistem harus menyediakan link "Add to Google Calendar" dan file `.ics` | T-073, T-076 |
| FR-25 | Sistem harus menyarankan follow-up setelah 14 hari tanpa kabar, dengan membuka Gmail compose berisi draf | T-06A, T-073 |
| FR-26 | Sistem harus mengirim reminder dan ringkasan mingguan lewat notifikasi browser | T-06A |
| FR-27 | Untuk halaman lowongan yang belum dikenali, sistem harus menghasilkan kandidat rule dengan Gemini Flash; rule aktif setelah validasi | T-048, T-06B |
| FR-28 | Pengguna harus bisa melaporkan salah deteksi | T-047 |
| FR-29 | Sistem harus memelihara tabel alias perusahaan bersama | T-046 |
| FR-30 | Landing page dengan penjelasan produk, bagian privasi, privacy policy, dan terms of service | T-078, T-090 |
| FR-31 | Dashboard dengan tampilan tabel, kanban, dan detail lamaran beserta timeline status | T-072, T-073, T-090 |
| FR-32 | Halaman pengaturan: aktif atau nonaktif pembacaan Gmail, platform yang dipantau | T-077, T-090 |
| FR-33 | Popup extension menampilkan status halaman saat ini, 5 lamaran terakhir, dan tautan ke dashboard | T-068, T-090 |
| FR-34 | Onboarding setelah install: login, pengaturan kunci enkripsi, izin Gmail | T-069, T-090 |
| FR-35 | Pengguna harus bisa memilih bahasa antarmuka Indonesia atau Inggris untuk extension, dashboard, dan landing; default mengikuti bahasa browser dengan fallback Indonesia | T-014, T-060, T-070, T-077, T-080, T-090 |
| FR-36 | Pengguna harus bisa memilih tema Sistem, Terang, atau Gelap untuk extension dan dashboard; default Sistem | T-014, T-060, T-070, T-077, T-080, T-090 |

## Non-Functional Requirements

| ID | Requirement | Task |
|---|---|---|
| NFR-01 | Akurasi: Precision deteksi lamaran minimal 95% | T-002, T-038 |
| NFR-02 | Akurasi: Recall deteksi lamaran minimal 90% untuk platform yang didukung | T-002, T-038 |
| NFR-03 | Akurasi: Akurasi klasifikasi email minimal 90% | T-002, T-038 |
| NFR-04 | Performa: Backfill 100 email selesai kurang dari 10 menit | T-066 |
| NFR-05 | Performa: Content script tidak menambah waktu muat halaman platform lebih dari 100 ms | T-064, T-080 |
| NFR-06 | Performa: Respons API p95 di bawah 500 ms, tidak termasuk cold start | T-044, T-04A |
| NFR-07 | Keamanan: Nol vulnerability kritis dan tinggi terbuka saat rilis | T-081, T-085, T-086, T-08A |
| NFR-08 | Keamanan: Data lamaran di server hanya disimpan sebagai ciphertext | T-041, T-044 |
| NFR-09 | Keamanan: Setiap operasi data menerapkan autentikasi dan otorisasi pemilik data (RLS dan cek di API) | T-081, T-087 |
| NFR-10 | Keamanan: Rate limit per pengguna dan per IP untuk semua endpoint | T-045 |
| NFR-11 | Keamanan: Rule dari server hanya berupa data, ditandatangani, dan divalidasi schema; tidak ada remote code | T-037, T-051, T-063 |
| NFR-12 | Keamanan: Secret tidak pernah berada di repository, extension, prompt, atau log | T-085 |
| NFR-13 | Privasi: Isi email tidak dikirim ke server; hanya hasil ekstraksi terenkripsi | T-065 |
| NFR-14 | Privasi: Teks yang dikirim ke AI server hanya berasal dari halaman lowongan publik dan sudah dibersihkan dari data pribadi | T-039, T-048, T-06B |
| NFR-15 | Kepatuhan: Memenuhi hak akses, ekspor, dan hapus data sesuai UU 27/2022 | T-043, T-077, T-078 |
| NFR-16 | Kepatuhan: Permission extension minimum, sesuai kebijakan Chrome Web Store | T-060 |
| NFR-17 | Pasif: Extension tidak membuat request tambahan, klik otomatis, atau injeksi UI di halaman platform job | T-064, T-080 |
| NFR-18 | Kompatibilitas: Mendukung Chrome desktop dua versi stabil terbaru | T-080 |
| NFR-19 | Usability: Seluruh teks antarmuka tersedia dalam bahasa Indonesia dan Inggris, tanpa teks yang tertanam di kode | T-014, T-060, T-070 |
| NFR-20 | Aksesibilitas: Dashboard menargetkan WCAG 2.1 level AA | T-082 |
| NFR-21 | Reliability: Kegagalan AI atau server tidak menghentikan deteksi berbasis rule dan simpan manual | T-062, T-067 |
| NFR-22 | Reliability: Data yang belum tersinkron disimpan di antrian lokal dan dikirim ulang | T-062 |
| NFR-23 | Maintainability: Rule per platform bisa diperbarui tanpa merilis ulang extension | T-051, T-063 |
| NFR-24 | Maintainability: Setiap repo memiliki lint, test, dan CI yang wajib lulus sebelum merge | T-011 |
| NFR-25 | Observability: Error dicatat di Sentry per environment tanpa token atau isi email | T-040, T-060, T-070 |
| NFR-26 | Biaya: Biaya operasional bulanan Rp0 selama tahap awal | T-001, T-091 |
| NFR-27 | Lingkungan: Local, staging, dan production terpisah; data production tidak pernah disalin ke environment lain | T-001, T-091 |
| NFR-28 | Responsif: Landing dan dashboard bisa dipakai penuh pada lebar 360 sampai 1920 px tanpa scroll horizontal pada halaman (kecuali kanban yang bisa digeser); onboarding extension responsif; popup mengikuti batas ukuran popup Chrome | T-070, T-080, T-090 |
| NFR-29 | Aksesibilitas: Mode terang dan gelap sama-sama memenuhi kontras WCAG 2.1 AA | T-082 |
| NFR-30 | Usability: Tidak ada kedipan tema yang salah saat halaman dimuat | T-070 |

## Security Requirements

| ID | Requirement | Task |
|---|---|---|
| SR-01 | Semua input di batas sistem divalidasi dengan schema dan batas ukuran | T-030, T-040 |
| SR-02 | Output ke HTML selalu di-escape; tidak ada `innerHTML` dari data eksternal | T-070, T-085 |
| SR-03 | Header keamanan diterapkan di web dan API | T-088 |
| SR-04 | Login hanya lewat OAuth Google via Supabase dengan PKCE dan redirect URI terdaftar | T-061, T-071 |
| SR-05 | Token berumur pendek, disimpan di storage extension, dihapus saat logout | T-061 |
| SR-06 | JWT diverifikasi signature, `exp`, `aud`, `iss` di setiap request | T-042 |
| SR-07 | Setiap aksi dicek kepemilikan berdasarkan `user_id` dari token | T-044, T-081 |
| SR-08 | Semua tabel mengaktifkan RLS dengan kebijakan teruji | T-041, T-087 |
| SR-09 | Peran admin hanya dari klaim yang tidak bisa diubah pengguna; aksi admin dicatat | T-049 |
| SR-10 | Data lamaran dienkripsi AES-256-GCM di klien; nonce unik; data key dibungkus Argon2id dan recovery key | T-031 |
| SR-11 | Kunci data, passphrase, dan recovery code tidak pernah dikirim ke server dalam bentuk terbaca | T-062 |
| SR-12 | Rule ditandatangani Ed25519, divalidasi schema, versi monoton, regex aman | T-037, T-051 |
| SR-13 | Isi halaman dan email diperlakukan sebagai data; output AI divalidasi dan tidak langsung aktif | T-048, T-089 |
| SR-14 | Data pribadi dibersihkan sebelum dikirim ke server untuk rule learning | T-039 |
| SR-15 | Komunikasi hanya HTTPS; CORS hanya untuk origin web dan ID extension | T-040 |
| SR-16 | Rate limit dan batas ukuran di semua endpoint | T-045 |
| SR-17 | Secret hanya di Secret Manager dan GitHub Secrets; tidak ada secret di repo atau extension | T-085, T-093 |
| SR-18 | Dependency dan image dipindai; build menghasilkan SBOM dan image bertanda tangan | T-085, T-086 |
| SR-19 | Log dan Sentry tidak memuat token, kunci, isi email, atau data lamaran | T-040, T-060 |
| SR-20 | Error ke klien tidak membocorkan detail internal | T-040 |
| SR-21 | Pengguna bisa mengekspor dan menghapus seluruh datanya | T-043, T-077 |
| SR-22 | Laporan lowongan palsu memerlukan bukti, akun minimal 7 hari, ambang 3 akun, dan sanggahan | T-047 |
| SR-23 | Akun cloud dan GitHub pemilik proyek memakai 2FA; CI tanpa kunci service account | T-001, T-04A |
| SR-24 | Extension memakai permission minimum dan tanpa remote code | T-060 |

## Business Rules

| ID | Requirement | Task |
|---|---|---|
| BR-01 | Lamaran otomatis hanya dibuat jika penanda sukses apply terdeteksi, bukan saat tombol apply diklik | T-064 |
| BR-02 | Setiap lamaran wajib memiliki perusahaan, posisi, tanggal, dan sumber (`platform`, `email`, atau `manual`) | T-030 |
| BR-03 | Lamaran dianggap duplikat jika `company_id` sama, posisi ternormalisasi sama, dan tanggal berselisih maksimal 3 hari; duplikat digabung, data yang lebih lengkap dipertahankan | T-035 |
| BR-04 | Melamar ulang ke lowongan yang sama setelah lebih dari 3 hari dicatat sebagai lamaran baru | T-035 |
| BR-10 | Hanya email dari daftar pengirim atau domain terkait lowongan yang diproses; email lain tidak dibaca | T-065 |
| BR-11 | Jenis email: `confirmation`, `assessment`, `interview`, `offer`, `rejection`, `other`; email `other` diabaikan | T-033 |
| BR-12 | Perusahaan ditentukan berurutan: tenant ATS dari subdomain atau link, lalu domain pengirim ke tabel alias, lalu fuzzy match nama ternormalisasi (Jaro-Winkler minimal 0,9) | T-032 |
| BR-13 | Normalisasi nama: huruf kecil, hapus "PT", "Tbk", "Indonesia", dan tanda baca | T-032 |
| BR-14 | Kandidat lamaran: `company_id` sama, `applied_at` sebelum tanggal email, maksimal 180 hari | T-034 |
| BR-15 | Skor: ID atau URL lowongan cocok +100; thread sudah terhubung +100; kemiripan posisi 0 sampai +40; platform cocok +10; kebaruan 0 sampai +10; transisi status tidak wajar -20 | T-034 |
| BR-16 | Keputusan: skor tertinggi di atas 80 dan selisih dengan kandidat kedua di atas 20, hubungkan otomatis; satu kandidat dengan perusahaan cocok, hubungkan otomatis; skor mirip, masuk Review; tanpa kandidat dan jenis `confirmation`, buat lamaran baru; tanpa kandidat dan jenis lain, buat lamaran baru berlabel "ditemukan dari email" | T-034 |
| BR-17 | Pilihan pengguna di Review disimpan sebagai pemetaan thread dan alias, dan berlaku untuk email berikutnya | T-034, T-074 |
| BR-18 | Pengguna memilih tepat satu akun Gmail yang dipantau; akun lain tidak dibaca (EC-01) | T-065, T-077 |
| BR-20 | Status: `applied`, `assessment`, `interview`, `offer`, `rejected`, `ghosted`, `withdrawn` | T-035 |
| BR-21 | Transisi otomatis yang sah: applied ke assessment, interview, offer, atau rejected; assessment ke interview, offer, atau rejected; interview ke interview (tahap lanjutan), offer, atau rejected; ghosted ke status mana pun jika ada email baru | T-035 |
| BR-22 | Status otomatis tidak boleh mundur; transisi tidak sah masuk Review | T-035 |
| BR-23 | `ghosted` diberikan otomatis setelah 30 hari tanpa email lanjutan, hanya dari `applied` atau `assessment` | T-035, T-06A |
| BR-24 | Pengguna boleh mengubah status apa pun secara manual, termasuk `withdrawn`; perubahan manual tidak ditimpa otomatis kecuali ada email baru yang lebih baru | T-035, T-073 |
| BR-25 | Setiap perubahan status dicatat di timeline beserta sumber dan waktunya | T-035, T-073 |
| BR-26 | Jika extension dan dashboard mengubah lamaran yang sama, perubahan dengan `updated_at` terbaru yang berlaku (EC-13) | T-035, T-044 |
| BR-30 | Saran follow-up muncul sekali setelah 14 hari tanpa kabar, hanya untuk status `applied` atau `assessment` | T-06A |
| BR-31 | Sistem tidak pernah mengirim email atas nama pengguna | T-06A |
| BR-32 | Link kalender hanya dibuat jika tanggal dan jam berhasil diekstrak; jika tidak, tombol tidak ditampilkan | T-073 |
| BR-40 | Kandidat rule dari AI aktif hanya setelah dikonfirmasi minimal 3 pengguna berbeda atau disetujui admin | T-089 |
| BR-41 | Rule berisi data saja (pola URL, selector, teks penanda), tanpa kode | T-037, T-050 |
| BR-42 | Kill switch berlaku untuk semua pengguna maksimal 24 jam setelah dipublikasikan, atau segera saat extension dibuka | T-063 |
| BR-43 | Data yang dikirim ke server untuk rule learning hanya berasal dari halaman lowongan publik dan sudah dibersihkan dari email, nomor telepon, dan nama pengguna | T-039 |
| BR-50 | Skor risiko lowongan dihitung dari sinyal: permintaan uang, email gratisan untuk perusahaan besar, kontak hanya WhatsApp, link pendek, domain tidak cocok atau baru, gaji tidak wajar, desakan waktu, laporan pengguna | T-036 |
| BR-51 | Level risiko: aman, waspada, bahaya; permintaan uang langsung menghasilkan level bahaya | T-036 |
| BR-52 | Laporan lowongan palsu wajib disertai bukti; satu akun hanya bisa melaporkan satu lowongan sekali | T-047 |
| BR-53 | Label laporan muncul setelah 3 laporan dari akun berbeda atau review admin, dengan teks "dilaporkan oleh X pengguna" | T-047 |
| BR-54 | Sanggahan perusahaan ditinjau admin; label bisa dicabut | T-047, T-079 |
| BR-55 | Indikator ghost job muncul jika lowongan tayang lebih dari 60 hari, sering di-repost, berlabel "urgently hiring" terus-menerus, atau perusahaan tidak pernah membalas lamaran pengguna sebelumnya | T-036, T-076 |
| BR-56 | Akun harus berumur minimal 7 hari sebelum bisa melaporkan lowongan palsu | T-047 |
| BR-60 | Data lamaran hanya disimpan di server dalam bentuk ciphertext | T-041, T-044 |
| BR-61 | Isi email tidak pernah dikirim ke server | T-065 |
| BR-62 | File CV tidak pernah diunggah ke server Jejakerja; hanya hash, nama file, dan ukuran yang dicatat, terenkripsi | T-064 |
| BR-63 | Hapus akun menghapus seluruh data pengguna di server tanpa sisa, kecuali laporan lowongan palsu yang dianonimkan | T-043 |
| BR-64 | Statistik versi CV dengan kurang dari 15 lamaran diberi peringatan sampel kecil | T-075 |
| BR-65 | Kunci enkripsi tidak pernah dikirim ke server dalam bentuk yang bisa dibaca | T-031, T-062 |

## KPI

| ID | Requirement | Task |
|---|---|---|
| KPI-01 | Precision deteksi lamaran: Minimal 95% | T-038 |
| KPI-02 | Recall deteksi lamaran (platform yang didukung): Minimal 90% | T-038 |
| KPI-03 | Akurasi klasifikasi status email: Minimal 90% | T-038 |
| KPI-04 | Waktu backfill 100 email: Kurang dari 10 menit | T-066 |
| KPI-05 | Vulnerability kritis dan tinggi terbuka saat rilis: 0 | T-081, T-08B |
| KPI-06 | Tester UAT yang menyetujui: Minimal 3 | T-084 |

## User Stories

| ID | Judul | Task |
|---|---|---|
| US-01 | Lamaran tercatat otomatis di JobStreet, Glints, Dealls, LinkedIn | T-050, T-064 |
| US-02 | Simpan lamaran manual dengan satu klik | T-068 |
| US-03 | Lamaran lama dari email ikut tercatat (backfill) | T-066 |
| US-04 | Lamaran yang sama tidak tercatat dua kali | T-035 |
| US-05 | Status lamaran berubah otomatis dari email | T-033, T-034, T-035, T-065, T-067, T-06A |
| US-06 | Ditanya saat sistem ragu email untuk lamaran mana | T-065, T-074 |
| US-07 | Lamaran tanpa kabar ditandai ghosted | T-035, T-065, T-06A |
| US-08 | Data lamaran terenkripsi end-to-end | T-030, T-031, T-043, T-044, T-062, T-071 |
| US-09 | Mematikan pembacaan Gmail kapan saja | T-077, T-090 |
| US-10 | Ekspor dan hapus seluruh data | T-043, T-077 |
| US-11 | Onboarding singkat dan transparan | T-042, T-061, T-069, T-071, T-090 |
| US-12 | Versi CV dengan respons terbanyak | T-064, T-075 |
| US-13 | Tahap paling sering gagal | T-075 |
| US-14 | Peringatan lowongan terindikasi penipuan | T-036, T-047, T-068, T-076 |
| US-15 | Indikator lowongan yang tidak benar-benar merekrut | T-076 |
| US-16 | Jadwal interview ke kalender sekali klik | T-073, T-076 |
| US-17 | Pengingat dan bantuan menulis follow-up | T-06A, T-073 |
| US-18 | Melaporkan salah deteksi | T-047 |
| US-19 | Mematikan deteksi platform tanpa rilis ulang | T-037, T-063 |
| US-20 | Sistem belajar mengenali halaman lowongan baru | T-046, T-048, T-06B |
| US-21 | Landing dan kebijakan privasi sebelum install | T-078, T-090 |
| US-22 | Semua lamaran dalam tabel dan kanban | T-072, T-073, T-090 |
| US-23 | Ringkasan cepat di popup extension | T-068, T-090 |
| US-24 | Bahasa Indonesia dan Inggris | T-014, T-060, T-070, T-077, T-080, T-090 |
| US-25 | Mode gelap atau ikuti perangkat | T-014, T-060, T-070, T-077, T-080, T-090 |
| US-26 | Dashboard dan landing nyaman di HP | T-070, T-080, T-090 |

## Pemetaan Tambahan

NFR, BR, dan KPI berikut bersifat lintas fitur sehingga tidak tertulis di kolom requirement backlog. Task di bawah bertanggung jawab memenuhi dan membuktikannya.

| ID | Task |
|---|---|
| NFR-04 | T-066 |
| NFR-05 | T-064, T-080 |
| NFR-06 | T-044, T-04A |
| NFR-08 | T-041, T-044 |
| NFR-11 | T-037, T-051, T-063 |
| NFR-13 | T-065 |
| NFR-14 | T-039, T-06B, T-048 |
| NFR-15 | T-043, T-077, T-078 |
| NFR-16 | T-060 |
| NFR-17 | T-064, T-080 |
| NFR-18 | T-080 |
| NFR-19 | T-014, T-060, T-070 |
| NFR-21 | T-062, T-067 |
| NFR-22 | T-062 |
| NFR-23 | T-051, T-063 |
| NFR-25 | T-040, T-060, T-070 |
| NFR-26 | T-001, T-091 |
| NFR-30 | T-070 |
| BR-01 | T-064 |
| BR-02 | T-030 |
| BR-03 | T-035 |
| BR-04 | T-035 |
| BR-10 | T-065 |
| BR-11 | T-033 |
| BR-17 | T-034, T-074 |
| BR-18 | T-065, T-077 |
| BR-23 | T-06A |
| BR-24 | T-073 |
| BR-25 | T-073 |
| BR-26 | T-044 |
| BR-30 | T-06A |
| BR-31 | T-06A |
| BR-32 | T-073 |
| BR-41 | T-037, T-050 |
| BR-42 | T-063 |
| BR-52 | T-047 |
| BR-53 | T-047 |
| BR-54 | T-047, T-079 |
| BR-55 | T-036, T-076 |
| BR-56 | T-047 |
| BR-60 | T-041, T-044 |
| BR-61 | T-065 |
| BR-62 | T-064 |
| BR-63 | T-043 |
| BR-64 | T-075 |
| BR-65 | T-031, T-062 |
| KPI-01 | T-038 |
| KPI-02 | T-038 |
| KPI-03 | T-038 |
| KPI-04 | T-066 |
| KPI-05 | T-081, T-08B |
| KPI-06 | T-084 |
