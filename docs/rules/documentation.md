# Dokumentasi dan Traceability

## Kapan Dokumen Wajib Diperbarui
| Perubahan | Dokumen |
|---|---|
| Perilaku produk berubah atau requirement baru | `REQUIREMENTS_CHANGE_LOG.md` (CR baru), FR atau NFR terkait, acceptance criteria |
| Aturan bisnis berubah | `BUSINESS_RULES.md` |
| Keputusan arsitektur atau teknologi | ADR baru di `docs/architecture/ADR/` |
| Endpoint atau skema berubah | `openapi.yaml`, `API_SPECIFICATION.md`, `DATABASE_DESIGN.md` |
| Task selesai | Kolom Implementasi dan Test di traceability matrix (link PR dan file tes) |
| Tampilan atau token berubah | `UI_DESIGN_SYSTEM.md` dan brand kit |
| Rilis | `CHANGELOG.md` repo terkait |

## Prinsip
- Dokumen bukti (hasil tes, UAT, deployment) hanya berisi bukti nyata.
- Dokumen dan kode tidak boleh saling bertentangan; jika ditemukan, perbaiki salah satunya di PR yang sama atau buat issue.
- Tidak memakai karakter em dash di dokumen.
- README setiap repo berisi: tujuan repo, cara menjalankan lokal, perintah tes, dan tautan ke dokumen di jejakerja-docs.
