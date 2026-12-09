# IMPLEMENTATION PLAN

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 07

## 1. Strategi
1. Risiko terbesar dikerjakan paling awal: spike Gmail web (T-020) di hari pertama Sprint 1.
2. Vertical slice sesuai `docs/business-analysis/MVP_PRIORITIZATION.md` bagian 6; setiap slice berakhir di staging.
3. Kontrak dulu: OpenAPI (T-012), schema core (T-030), dan schema rule (T-050) disepakati sebelum kode yang memakainya.
4. Logika bisnis ditulis di `jejakerja-core` dengan tes, baru dipasang ke extension dan web.
5. Setiap PR kecil dan bisa direview dalam kurang dari 30 menit.

## 2. Urutan Vertical Slice
| Slice | Isi | Task utama | Sprint |
|---|---|---|---|
| VS-00 | Fondasi repo, CI, kontrak | T-001, T-010 sampai T-014 | 1 |
| VS-01 | Spike Gmail web | T-020 | 1 |
| VS-02 | Login, kripto, vault terenkripsi tersinkron, tampil di dashboard | T-030, T-031, T-041 sampai T-044, T-061, T-062, T-070, T-071 | 1 sampai 2 |
| VS-03 | Deteksi apply 4 platform | T-050, T-051, T-063, T-064 | 2 |
| VS-04 | Email, matching, Review, status | T-032 sampai T-035, T-065, T-074 | 2 |
| VS-05 | Backfill | T-066 | 2 |
| VS-06 | Popup, onboarding, pengaturan, landing, risiko, laporan | T-036, T-047, T-068, T-069, T-077, T-078 | 3 |
| VS-07 | Fitur Should dan admin | T-048, T-049, T-06A, T-06B, T-075, T-076, T-079 | 3 sampai 4 |
| VS-08 | Kualitas dan UAT | T-080 sampai T-084 | 4 |

## 2a. Pekerjaan Paralel
| Pekerjaan | Kapan | Acuan |
|---|---|---|
| Desain lengkap di Google Stitch (T-090) | Mulai paralel dengan Sprint 1, wajib selesai di awal Sprint 2 sebelum T-070 | `jejakerja-brand-kit/stitch/DESIGN.md` dan `STITCH_PROMPTS.md` |
| Rencana QA dan security | Sebelum Sprint 1 (selesai) | `docs/testing/`, `docs/security/` |
| Belajar security per sprint | Setiap sprint | `docs/security/SECURITY_LEARNING_PLAN.md` |
| Draf rencana rilis dan operasional (Fase 12 sampai 14) | Menjelang akhir Sprint 3 | Panduan SDLC |

## 3. Cara Kerja dengan AI Coding Agent
1. Setiap repo punya `CLAUDE.md` dan `docs/rules/` (lihat `docs/rules/README.md`).
2. Prompt per task menyertakan: ID task, FR dan AC, file acuan, batasan, dan definisi selesai.
3. Agent menjelaskan rencana sebelum perubahan non-trivial; pemilik proyek menyetujui.
4. Agent tidak boleh: deploy production, memakai secret production, menambah dependency atau permission tanpa izin, melemahkan tes.
5. Kode `crypto`, auth, RLS, dan permission extension direview manual baris per baris.

## 4. Kebijakan Review
| Jenis perubahan | Review |
|---|---|
| Umum | Self-review dengan checklist DoD, CI hijau |
| Kripto, auth, RLS, permission, migrasi | Review manual mendalam dan uji keamanan terkait |
| Kontrak (OpenAPI, schema) | Cek dampak ke semua repo pemakai |
| UI | Cek 2 bahasa, 2 tema, 4 lebar layar |

Karena proyek dikerjakan sendiri, review independen digantikan oleh CI ketat, checklist, dan sesi review terpisah dengan Claude yang tidak ikut menulis kode tersebut.

## 5. Change Control
1. Perubahan scope atau requirement: catat CR di `REQUIREMENTS_CHANGE_LOG.md`, nilai dampak ke estimasi dan sprint, lalu putuskan.
2. Perubahan arsitektur: ADR baru.
3. Item baru di tengah sprint hanya masuk jika ada item lain dengan estimasi setara yang dikeluarkan.

## 6. Pelaporan dan Eskalasi
| Kegiatan | Frekuensi | Media |
|---|---|---|
| Progres task | Harian | GitHub Projects |
| Review sprint dan retrospective | Akhir sprint | `docs/planning/sprints/SPRINT_N_REVIEW.md` |
| Risk register | Akhir sprint | `docs/initiation/INITIAL_RISK_REGISTER.md` |

Eskalasi: hambatan lebih dari 1 hari atau risiko baru berskor 15 ke atas langsung dibahas dengan Claude untuk opsi, lalu diputuskan pemilik proyek.
