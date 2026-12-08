# STAKEHOLDER REGISTER

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy

| ID | Stakeholder | Peran | Kepentingan | Pengaruh | Keterlibatan |
|---|---|---|---|---|---|
| SH-01 | Rommy | Sponsor, product owner, process owner, developer, reviewer, approver rilis | Produk berfungsi, portofolio, dipakai sendiri | Tinggi | Seluruh fase |
| SH-02 | Pencari kerja (pengguna akhir) | Pengguna | Pencatatan otomatis, privasi, gratis | Tinggi | Discovery, UAT, feedback |
| SH-03 | Tester beta (minimal 3, belum ditentukan) | UAT dan penyedia data golden dataset | Alat yang membantu, data aman | Sedang | Fase 10 dan 12 |
| SH-04 | Google (Chrome Web Store dan Gmail) | Regulator platform | Kepatuhan kebijakan extension dan data pengguna | Tinggi | Fase 11 sampai 13 |
| SH-05 | Platform job (JobStreet, Glints, Dealls, LinkedIn) | Pihak eksternal | ToS dipatuhi, tidak ada scraping atau otomasi | Tinggi | Desain extension |
| SH-06 | Perusahaan perekrut | Pihak terdampak | Tidak dilabeli palsu secara keliru | Sedang | Fitur laporan lowongan palsu |
| SH-07 | Penyedia layanan (Supabase, Google Cloud, Vercel, Gemini) | Vendor | Penggunaan sesuai kuota dan ketentuan | Sedang | Fase 08 dan 14 |
| SH-08 | AI (Claude, Claude Code, Google Stitch) | Asisten | Bekerja sesuai `AI_TOOLING_POLICY.md` | Tidak punya wewenang keputusan | Seluruh fase |

## Matriks Keputusan
| Keputusan | Pemberi keputusan |
|---|---|
| Scope, prioritas, perubahan requirement | SH-01 |
| Arsitektur dan ADR | SH-01 |
| Penerimaan risiko | SH-01 |
| UAT | SH-03, disetujui SH-01 |
| Rilis ke production | SH-01 |

## Komunikasi
- Kemajuan dicatat lewat issue dan Pull Request di GitHub.
- Feedback tester dikumpulkan lewat issue template atau formulir.
