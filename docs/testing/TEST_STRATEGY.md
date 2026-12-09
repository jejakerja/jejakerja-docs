# TEST STRATEGY

Versi 0.1 (draf) | 9 Desember 2026 | Pemilik: Rommy | Fase 10

## 1. Tujuan
Membuktikan bahwa Jejakerja mencatat lamaran dengan akurat, menjaga data pengguna tetap privat, dan tetap berfungsi saat platform, Gmail, atau layanan eksternal berubah.

## 2. Pendekatan Berbasis Risiko
| Area | Risiko (register) | Intensitas uji |
|---|---|---|
| Kripto dan vault | R-03, R-04 | Sangat tinggi: unit dengan test vector, review manual, uji pemulihan |
| Otorisasi dan RLS | R-03 | Sangat tinggi: pgTAP, uji IDOR otomatis, DAST |
| Deteksi apply dan klasifikasi email | R-01, R-02 | Sangat tinggi: golden dataset di CI dengan ambang KPI |
| Matching, status, dedup | R-02 | Tinggi: unit test dengan kasus edge |
| Rule learning dan AI | R-06 | Tinggi: korpus prompt injection, validasi schema |
| Sinkronisasi dan offline | R-03 | Tinggi: integration test konflik dan idempotency |
| UI dua bahasa, dua tema, responsif | Kualitas | Sedang: E2E matriks pada alur kritis |
| Landing dan halaman statis | Kualitas | Rendah: smoke dan aksesibilitas |

## 3. Level Tes
| Level | Cakupan | Alat | Kapan |
|---|---|---|---|
| Unit | Modul core, service Go, util | Vitest, go test | Setiap PR |
| Integration | API dengan database nyata, RLS, golden dataset, adapter dengan fixture HTML | testcontainers, pgTAP, Vitest | Setiap PR |
| Contract | OpenAPI vs implementasi dan klien, schema rule | Validasi OpenAPI, ajv | Setiap PR |
| End-to-end | Alur kritis di browser dengan extension termuat | Playwright | Setiap PR ke main (subset), harian penuh |
| Regression | Seluruh suite otomatis | CI | Setiap rilis |
| Smoke | Health check dan alur login di environment target | Playwright, curl | Setiap deploy |
| Security | SAST, SCA, secret, DAST, uji manual | Toolchain ADR-013, Burp Suite | Setiap PR dan per sprint |
| Accessibility | WCAG 2.1 AA kedua tema | axe, Lighthouse, keyboard, NVDA | Per sprint dan sebelum rilis |
| Performance | NFR-04, NFR-05, NFR-06 | Playwright tracing, k6 sederhana | Sprint 3 dan 4 |
| UAT | Alur nyata bersama tester | Skenario UAT | Sprint 4 |

## 4. Alur Kritis (Critical User Journey)
1. CUJ-01 Onboarding: install, login, passphrase, recovery code, Gmail.
2. CUJ-02 Melamar di platform dan lamaran tercatat.
3. CUJ-03 Email balasan memperbarui status, termasuk Perlu dicek.
4. CUJ-04 Backfill 6 bulan.
5. CUJ-05 Buka dashboard di perangkat lain dengan passphrase.
6. CUJ-06 Pulihkan akses dengan recovery code.
7. CUJ-07 Ekspor dan hapus akun.

## 5. Kriteria Masuk dan Keluar
Masuk: item memenuhi Definition of Ready, environment uji tersedia, data uji siap.

Keluar (rilis beta):
1. Semua test case CUJ lulus di staging.
2. KPI-01 sampai KPI-04 tercapai.
3. Tidak ada defect blocker atau critical terbuka tanpa keputusan risiko formal.
4. Tidak ada vulnerability kritis atau tinggi terbuka (KPI-05).
5. UAT disetujui minimal 3 tester (KPI-06).

## 6. Klasifikasi Defect
| Severity | Definisi | Contoh |
|---|---|---|
| Blocker | Alur kritis tidak bisa dipakai atau data bocor | Data pengguna lain terbaca |
| Critical | Fungsi utama salah tanpa jalan keluar | Status lamaran salah tanpa bisa dikoreksi |
| Major | Fungsi salah tapi ada jalan keluar | Deteksi platform gagal, simpan manual masih jalan |
| Minor | Gangguan kecil | Teks terpotong di 360 px |
| Trivial | Kosmetik | Spasi tidak rata |

Prioritas (P1 sampai P4) ditentukan dari severity dan jumlah pengguna terdampak.

## 7. Tanggung Jawab
Pemilik proyek menyusun dan menyetujui; Claude Code menulis dan menjalankan tes otomatis; tester menjalankan UAT. Lihat `docs/planning/RACI_MATRIX.md`.
