# INITIAL RISK REGISTER

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik risiko default: Rommy

Skala: Probability (P) dan Impact (I) bernilai 1 sampai 5. Skor = P x I. Prioritas: 15 ke atas Tinggi, 8 sampai 14 Sedang, di bawah 8 Rendah.

| ID | Risiko | P | I | Skor | Prioritas | Mitigasi |
|---|---|---|---|---|---|---|
| R-01 | Pembacaan Gmail web gagal atau rusak karena perubahan Gmail | 3 | 5 | 15 | Tinggi | Spike Hari 1; email forwarding sebagai fallback; anomaly detection pasca MVP |
| R-02 | Selector platform job berubah sehingga deteksi gagal diam-diam | 4 | 4 | 16 | Tinggi | Rule remote, kill switch, golden dataset di CI, tombol simpan manual |
| R-03 | Kebocoran data email atau lamaran | 2 | 5 | 10 | Sedang | Pemrosesan lokal, E2EE, RLS, threat model, security scan |
| R-04 | Pengguna kehilangan key enkripsi sehingga data hilang | 3 | 4 | 12 | Sedang | Passkey plus recovery code, edukasi saat onboarding |
| R-05 | Extension ditolak Chrome Web Store | 3 | 4 | 12 | Sedang | Permission minimum, privacy policy jujur, tanpa remote code |
| R-06 | Prompt injection dari halaman web memengaruhi rule AI | 3 | 4 | 12 | Sedang | Output JSON ketat, rule hasil AI hanya kandidat, validasi sebelum aktif |
| R-07 | Target 7 hari terlewat | 4 | 2 | 8 | Sedang | Scope dibekukan, item berisiko dikerjakan lebih awal, opsi tunda fitur |
| R-08 | Kuota free tier berubah atau habis | 2 | 3 | 6 | Rendah | Antrian request AI, budget alert, rule-based sebagai jalur utama |
| R-09 | Akun pengguna terdeteksi oleh platform (misalnya LinkedIn) | 2 | 4 | 8 | Sedang | Extension pasif, uji lalu lintas jaringan otomatis |
| R-10 | Laporan lowongan palsu menimbulkan masalah hukum | 2 | 4 | 8 | Sedang | Bukti wajib, ambang laporan, label netral, mekanisme sanggahan |
| R-11 | Kode hasil AI mengandung celah keamanan | 3 | 4 | 12 | Sedang | Review manual untuk auth, kripto, RLS; CodeQL, gosec, govulncheck |
| R-12 | Lamaran dari HP tidak tertangkap | 4 | 3 | 12 | Sedang | Tangkap via email; PWA share target pasca MVP |
| R-13 | Pemilik proyek menjadi satu-satunya reviewer | 4 | 3 | 12 | Sedang | CI ketat, checklist DoD, tester eksternal |

Register ini diperbarui ketika scope, arsitektur, dependency, data, atau threat berubah.
