# TEST DATA PLAN

Versi 0.1 (draf) | 9 Desember 2026 | Pemilik: Rommy | Fase 10

## 1. Prinsip
1. Tidak ada data pribadi nyata atau secret production di data uji.
2. Fixture dari halaman dan email asli wajib dianonimkan sebelum di-commit (repo publik, ADR-013).
3. Data uji bisa dibuat ulang dengan script (deterministik).

## 2. Jenis Data
| Data | Sumber | Lokasi | Pemakai |
|---|---|---|---|
| Golden dataset halaman lowongan dan sukses apply | Halaman nyata 4 platform, disimpan sebagai HTML | `jejakerja-rules/fixtures/pages/` | Evaluasi rule, tes detektor |
| Golden dataset email | Email lamaran pemilik proyek dan tester (dengan izin) | `jejakerja-rules/fixtures/emails/` | Evaluasi klasifikasi dan matching |
| Label kebenaran | Anotasi manual (jenis halaman, jenis email, lamaran yang benar) | `fixtures/**/labels.json` | Perhitungan precision dan recall |
| Seed database | Script | `jejakerja-api/db/seed/` | Integration test, staging |
| Akun uji | Akun Google khusus pengujian | Staging saja | E2E, UAT |
| Korpus prompt injection | Disusun manual dari pola serangan umum | `jejakerja-api/testdata/injection/` | T-089 |
| Test vector kripto | Vektor resmi standar (AES-GCM, HKDF, Argon2id, Ed25519) | `jejakerja-core/test/vectors/` | Tes kripto |

## 3. Prosedur Anonimisasi
1. Ganti nama orang, email, nomor telepon, alamat, dan NIK dengan nilai palsu yang konsisten (script `anonymize`).
2. Hapus token, ID sesi, cookie, dan parameter URL pelacakan.
3. Pertahankan struktur DOM, kelas, atribut, dan teks penanda karena itu yang diuji.
4. Review manual sebelum commit; Gitleaks dan pemeriksa pola data pribadi berjalan di pre-commit.

## 4. Target Jumlah
| Dataset | Minimal Sprint 2 | Minimal rilis beta |
|---|---|---|
| Halaman per platform | 10 | 25 |
| Email per jenis (5 jenis) | 8 | 20 |
| Email ambigu atau sulit | 10 | 30 |

## 5. Reset Environment
- Local dan CI: database dibuat ulang dari migrasi dan seed setiap kali tes.
- Staging: script reset menghapus data akun uji saja; tidak pernah menyentuh akun lain.
