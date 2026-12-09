# NON-FUNCTIONAL REQUIREMENTS

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 02

| ID | Kategori | Requirement | Ukuran verifikasi | Prioritas |
|---|---|---|---|---|
| NFR-01 | Akurasi | Precision deteksi lamaran minimal 95% | Golden dataset di CI (KPI-01) | M |
| NFR-02 | Akurasi | Recall deteksi lamaran minimal 90% untuk platform yang didukung | Golden dataset di CI (KPI-02) | M |
| NFR-03 | Akurasi | Akurasi klasifikasi email minimal 90% | Golden dataset di CI (KPI-03) | M |
| NFR-04 | Performa | Backfill 100 email selesai kurang dari 10 menit | Uji di staging (KPI-04) | M |
| NFR-05 | Performa | Content script tidak menambah waktu muat halaman platform lebih dari 100 ms | Pengukuran Playwright | S |
| NFR-06 | Performa | Respons API p95 di bawah 500 ms, tidak termasuk cold start | Monitoring | S |
| NFR-07 | Keamanan | Nol vulnerability kritis dan tinggi terbuka saat rilis | Scan dan pentest (KPI-05) | M |
| NFR-08 | Keamanan | Data lamaran di server hanya disimpan sebagai ciphertext | Review skema dan uji | M |
| NFR-09 | Keamanan | Setiap operasi data menerapkan autentikasi dan otorisasi pemilik data (RLS dan cek di API) | Uji IDOR | M |
| NFR-10 | Keamanan | Rate limit per pengguna dan per IP untuk semua endpoint | Uji beban | M |
| NFR-11 | Keamanan | Rule dari server hanya berupa data, ditandatangani, dan divalidasi schema; tidak ada remote code | Review dan uji | M |
| NFR-12 | Keamanan | Secret tidak pernah berada di repository, extension, prompt, atau log | Secret scanning di CI | M |
| NFR-13 | Privasi | Isi email tidak dikirim ke server; hanya hasil ekstraksi terenkripsi | Review lalu lintas jaringan | M |
| NFR-14 | Privasi | Teks yang dikirim ke AI server hanya berasal dari halaman lowongan publik dan sudah dibersihkan dari data pribadi | Review dan uji | M |
| NFR-15 | Kepatuhan | Memenuhi hak akses, ekspor, dan hapus data sesuai UU 27/2022 | Checklist kepatuhan | M |
| NFR-16 | Kepatuhan | Permission extension minimum, sesuai kebijakan Chrome Web Store | Review manifest | M |
| NFR-17 | Pasif | Extension tidak membuat request tambahan, klik otomatis, atau injeksi UI di halaman platform job | Uji perbandingan lalu lintas jaringan otomatis | M |
| NFR-18 | Kompatibilitas | Mendukung Chrome desktop dua versi stabil terbaru | Uji manual dan CI | M |
| NFR-19 | Usability | Seluruh teks antarmuka tersedia dalam bahasa Indonesia dan Inggris, tanpa teks yang tertanam di kode | Cek katalog pesan dan uji kedua bahasa | M |
| NFR-20 | Aksesibilitas | Dashboard menargetkan WCAG 2.1 level AA | Audit Lighthouse dan axe | S |
| NFR-21 | Reliability | Kegagalan AI atau server tidak menghentikan deteksi berbasis rule dan simpan manual | Uji failure mode | M |
| NFR-22 | Reliability | Data yang belum tersinkron disimpan di antrian lokal dan dikirim ulang | Uji offline | M |
| NFR-23 | Maintainability | Rule per platform bisa diperbarui tanpa merilis ulang extension | Uji update config | M |
| NFR-24 | Maintainability | Setiap repo memiliki lint, test, dan CI yang wajib lulus sebelum merge | Branch protection | M |
| NFR-25 | Observability | Error dicatat di Sentry per environment tanpa token atau isi email | Review konfigurasi | S |
| NFR-26 | Biaya | Biaya operasional bulanan Rp0 selama tahap awal | Tagihan dan budget alert | M |
| NFR-27 | Lingkungan | Local, staging, dan production terpisah; data production tidak pernah disalin ke environment lain | Review konfigurasi | M |
| NFR-28 | Responsif | Landing dan dashboard bisa dipakai penuh pada lebar 360 sampai 1920 px tanpa scroll horizontal pada halaman (kecuali kanban yang bisa digeser); onboarding extension responsif; popup mengikuti batas ukuran popup Chrome | Uji Playwright di 360, 768, 1024, 1440 px | M |
| NFR-29 | Aksesibilitas | Mode terang dan gelap sama-sama memenuhi kontras WCAG 2.1 AA | Audit kontras kedua tema | M |
| NFR-30 | Usability | Tidak ada kedipan tema yang salah saat halaman dimuat | Uji muat ulang di kedua tema | S |
