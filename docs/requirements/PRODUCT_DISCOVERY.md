# PRODUCT DISCOVERY

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 02

## 1. Sumber Elicitation
| Sumber | Metode | Catatan |
|---|---|---|
| Pemilik proyek (pencari kerja aktif) | Diskusi kebutuhan dengan Claude, 25 November sampai 8 Desember 2026 | Sumber utama requirement |
| Produk sejenis di Chrome Web Store dan Product Hunt | Research | Pipeline, Job Application Tracker Pro, Prowl, Applendium, Trackr, SkillSynchrony |
| Proyek open source | Research | apply-potato, careersync, job-app-tracker |
| Dokumentasi Google | Document review | Restricted scope Gmail, CASA, Prompt API Chrome, kuota Gemini |
| Panduan SDLC proyek | Document review | Professional AI-Assisted Software Engineering, revisi 8 Desember 2026 |

Keterbatasan: belum ada interview dengan calon pengguna selain pemilik proyek. Validasi dilakukan saat UAT bersama tester (SH-03).

## 2. Persona
### P-01 Pencari kerja aktif (fresh graduate)
- Melamar 20 sampai 100 lowongan lintas JobStreet, Glints, Dealls, LinkedIn, dan situs perusahaan.
- Melamar dari laptop dan HP.
- Kesulitan mengingat sudah melamar ke mana, status terakhir, dan kapan harus follow-up.

### P-02 Pencari kerja yang peduli privasi
- Ragu memberi akses inbox ke aplikasi pihak ketiga.
- Mau memakai tracker jika email diproses lokal dan data terenkripsi.

## 3. Pain Points
| ID | Pain point |
|---|---|
| PP-01 | Mencatat lamaran manual memakan waktu dan sering terlupa |
| PP-02 | Status lamaran tersebar di banyak email dan platform |
| PP-03 | Tidak tahu lamaran mana yang perlu di-follow-up |
| PP-04 | Tidak bisa menilai platform atau versi CV yang efektif |
| PP-05 | Sulit membedakan lowongan asli dan penipuan |
| PP-06 | Tracker yang ada tidak mendukung platform Indonesia |
| PP-07 | Khawatir memberi akses email ke layanan pihak ketiga |

## 4. Temuan Pasar
1. Extension tracker otomatis sudah banyak, tetapi berfokus pada LinkedIn, Indeed, dan ATS global.
2. Tracker berbasis Gmail API terkendala biaya verifikasi restricted scope dan CASA.
3. Akurasi parsing email adalah keluhan berulang pada produk sejenis.
4. Banyak extension sejenis memiliki pengguna sangat sedikit, sehingga distribusi adalah tantangan nyata.

## 5. Diferensiasi
1. Dukungan JobStreet, Glints, dan Dealls.
2. Pemrosesan email lokal dan enkripsi end-to-end.
3. Tracking versi CV dan deteksi lowongan palsu.
4. Gratis tanpa biaya CASA berkat pendekatan Gmail web.

## 6. Keputusan atas Pertanyaan Terbuka
| ID | Pertanyaan | Keputusan |
|---|---|---|
| OQ-01 | Nama produk | Jejakerja. Domain belum ditentukan |
| OQ-02 | Batas waktu ghosted | 30 hari |
| OQ-03 | Jeda follow-up otomatis | 14 hari |
| OQ-04 | Rentang backfill | 6 bulan |
| OQ-05 | Ambang laporan lowongan palsu | 3 laporan dari akun berbeda, atau review manual |

## 7. Positioning Merek
1. Nama: Jejakerja, gabungan "jejak" dan "kerja": jejak menuju kerja.
2. Tagline: "Kamu fokus melamar, Jejakerja yang mencatat setiap jejaknya."
3. Keunggulan yang dikomunikasikan: otomatis, aman, pelindung pelamar, asisten.
4. Filosofi logo: titik jejak yang makin terang (setiap lamaran tercatat) dan huruf j sebagai tujuan diterima kerja.
5. Warna utama Jejak Periwinkle (#6383F5) dengan neutral Mist, sesuai brand kit versi 1.0. Wordmark memakai satu warna gelap (#1F2437) sesuai brand kit.
6. Tagline di brand kit: "Setiap jejak membawamu ke kerja." Tagline pitch tetap dipakai untuk presentasi dan landing.
