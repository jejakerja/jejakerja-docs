# PROJECT CHARTER

| Atribut | Nilai |
|---|---|
| Nama proyek | Jejakerja |
| Versi dokumen | 1.0 (disetujui) |
| Tanggal | 8 Desember 2026 |
| Pemilik proyek | Rommy |
| Fase SDLC | 01 Project Initiation & Feasibility |
| Tingkat penerapan | Standard, dengan kontrol Critical untuk komponen Gmail, autentikasi, dan enkripsi |

## 1. Latar Belakang
Pencari kerja di Indonesia melamar melalui banyak kanal sekaligus: JobStreet, Glints, Dealls, LinkedIn, dan situs karier perusahaan. Riwayat lamaran tersebar di banyak platform dan inbox email. Pencatatan manual di spreadsheet jarang konsisten, sehingga pencari kerja kehilangan jejak lamaran, terlambat menindaklanjuti, dan tidak bisa mengevaluasi strategi melamarnya.

## 2. Pernyataan Masalah
Tidak ada alat yang mencatat lamaran kerja secara otomatis lintas platform yang umum dipakai di Indonesia, tanpa input manual dan tanpa mengorbankan privasi email pengguna.

## 3. Tujuan Proyek
1. Mencatat lamaran kerja secara otomatis dari platform yang didukung dan dari email konfirmasi.
2. Memperbarui status lamaran (assessment, interview, offer, rejected, ghosted) secara otomatis dari email.
3. Menjaga privasi pengguna melalui pemrosesan lokal dan enkripsi end-to-end.
4. Memberi wawasan yang bisa ditindaklanjuti: funnel pribadi, performa versi CV, dan peringatan lowongan berisiko.
5. Menjadi portofolio software engineering, QA, dan security bagi pemilik proyek.

## 4. Ruang Lingkup Ringkas
Rincian lengkap ada di `docs/initiation/PROJECT_SCOPE.md`.
- Chrome extension, dashboard web, landing page, dan backend API.
- Biaya operasional Rp0 pada tahap awal, tanpa VPS.

## 5. Kriteria Keberhasilan (disetujui)
Lihat `docs/initiation/BUSINESS_CASE.md` bagian KPI.

## 6. Pendekatan Delivery
- Polyrepo: `jejakerja-docs`, `jejakerja-api`, `jejakerja-web`, `jejakerja-extension`, `jejakerja-rules`.
- AI-assisted development: Claude untuk discovery dan dokumen, Google Stitch untuk UI/UX, Claude Code untuk implementasi, GitHub untuk version control dan CI.
- Target MVP siap beta: 4 sprint x 7 hari (sekitar 240 jam, kapasitas 10 jam per hari), sesuai `docs/planning/RELEASE_PLAN.md` (CR-07).
- Publikasi ke Chrome Web Store berada di luar target 4 sprint.

## 7. Peran dan Tanggung Jawab
Pemilik proyek memegang seluruh peran manusia dalam panduan (sponsor, product owner, process owner, reviewer, approver rilis). AI tidak boleh menyetujui risiko, mengakses production, atau merilis tanpa izin eksplisit pemilik proyek. Rincian di `docs/initiation/STAKEHOLDER_REGISTER.md`.

## 8. Mekanisme Keputusan dan Eskalasi
- Keputusan scope, arsitektur, dan risiko dicatat sebagai ADR atau di change log requirement.
- Perubahan scope setelah charter disetujui harus melewati change management.
- Tidak ada eskalasi eksternal karena proyek dijalankan perorangan.

## 9. Asumsi Utama
1. Pembacaan Gmail web oleh extension layak secara teknis (divalidasi lewat spike Hari 1).
2. Free tier Supabase, Cloud Run, Vercel, dan Gemini mencukupi selama tahap awal.
3. Pemilik proyek memiliki minimal 3 tester untuk UAT.

## 10. Persetujuan
| Peran | Nama | Keputusan | Tanggal |
|---|---|---|---|
| Pemilik proyek | Rommy | Disetujui | 8 Desember 2026 |

## 11. Status Quality Gate Fase 01
Lulus pada 8 Desember 2026. Masalah dan tujuan disepakati, stakeholder teridentifikasi, scope awal jelas, kelayakan dinilai, dan pemilik proyek menyetujui kelanjutan ke Fase 02.
