# TEST PLAN

Versi 0.1 (draf) | 9 Desember 2026 | Pemilik: Rommy | Fase 10

## 1. Ruang Lingkup
Seluruh FR-01 sampai FR-36 dan NFR-01 sampai NFR-30. Di luar lingkup: Firefox dan Safari, aplikasi mobile, Gmail API.

## 2. Lingkungan
| Environment | Dipakai untuk | Data |
|---|---|---|
| Local | Unit, integration, E2E saat development | Seed palsu, fixture teranonimkan |
| CI (GitHub Actions) | Semua tes otomatis setiap PR | Container PostgreSQL sementara, fixture |
| Staging | E2E penuh, smoke, DAST, UAT | Akun uji khusus, data palsu |
| Production | Smoke setelah deploy saja | Tidak ada pengujian dengan data pengguna |

## 3. Matriks Kompatibilitas
| Dimensi | Nilai |
|---|---|
| Browser | Chrome desktop dua versi stabil terbaru (Windows dan macOS jika tersedia) |
| Lebar layar web | 360, 768, 1024, 1440 px |
| Bahasa | id, en |
| Tema | Terang, Gelap |
| Platform job | JobStreet, Glints, Dealls, LinkedIn |

Matriks penuh (2 bahasa x 2 tema x 4 lebar) hanya untuk CUJ dan halaman utama; halaman lain cukup id-terang di 360 dan 1440 px.

## 4. Jadwal Uji per Sprint
| Sprint | Fokus pengujian |
|---|---|
| 1 | Unit kripto dengan test vector, integration API dan migrasi, pemindaian keamanan di CI |
| 2 | Golden dataset (precision, recall, klasifikasi), unit matching, status, dedup, E2E CUJ-02 dan CUJ-03 |
| 3 | pgTAP RLS dan IDOR, header keamanan, korpus prompt injection, E2E CUJ-01, CUJ-04, CUJ-05, CUJ-06, matriks UI |
| 4 | Regression penuh, DAST ZAP, pentest manual, aksesibilitas, performa, UAT, CUJ-07 |

## 5. Deliverable Uji
| Dokumen | Isi | Kapan diisi |
|---|---|---|
| TEST_SCENARIOS.md | Skenario per CUJ dan area | Sekarang |
| TEST_CASES.md | 59 test case dari acceptance criteria dan 19 negatif | Sekarang, status saat eksekusi |
| TEST_DATA_PLAN.md | Data uji dan anonimisasi | Sekarang |
| DEFECT_LOG.md | Register defect | Saat defect ditemukan |
| TEST_EXECUTION_REPORT.md | Hasil eksekusi dengan bukti | Akhir setiap sprint |
| REGRESSION_TEST_REPORT.md | Hasil regression | Sebelum rilis |
| UAT_SIGN_OFF.md | Persetujuan tester | Sprint 4 |

## 6. Risiko Pengujian
| Risiko | Mitigasi |
|---|---|
| Halaman platform dan Gmail berubah selama sprint | Fixture disimpan dengan tanggal; uji ulang dengan halaman nyata per sprint |
| E2E extension tidak stabil (flaky) | Retry terbatas, tunggu berdasarkan kondisi, bukan waktu |
| Tester UAT tidak tersedia | Rekrut sejak Sprint 2 |
| Gemini Nano tidak tersedia di runner CI | Uji dengan mock; uji nyata manual di perangkat yang memenuhi syarat |
