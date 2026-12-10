# GitHub Project Jejakerja

Skrip untuk membuat board kerja di `https://github.com/orgs/jejakerja/projects` dari dokumen perencanaan.

## Isi
| File | Fungsi |
|---|---|
| `project-data.json` | Data epic, user story, 70 task, dan pemetaan requirement. Dibuat dari `docs/planning/PRODUCT_BACKLOG.md`, `docs/requirements/`, `docs/security/SECURITY_REQUIREMENTS.md`, dan `docs/business-analysis/BUSINESS_RULES.md`. Jangan diedit manual; ubah dokumennya |
| `setup-project.mjs` | Membuat label, issue, project, field, item, sub-issue, dan dependensi lewat GitHub CLI (`gh`) |

## Yang dibuat
- 7 epic dan 26 user story di `jejakerja-docs`, setiap user story menjadi sub-issue epic-nya.
- 70 task di repo tempat pekerjaannya, menjadi sub-issue user story pertamanya. Task tanpa repo khusus (`semua`, `infra`, `brand-kit`) dibuat di `jejakerja-docs`.
- Dependensi antar task sebagai relasi "blocked by".
- 1 issue pelacak cakupan requirement (RTM) berisi 36 FR, 30 NFR, 24 SR, 40 BR, 6 KPI, dan 26 user story.
- Project `Jejakerja` dengan field: Status (Backlog, Ready, In progress, In review, Done), Estimate (jam), Priority, Sprint (iterasi 7 hari), Kategori, Work package, Release, Requirements, Task ID.

## Menjalankan
Prasyarat: Node.js 24, GitHub CLI yang sudah login dengan scope `project` (`gh auth refresh -s project`).

```powershell
node setup-project.mjs --sprint-start 2026-12-09 --dry-run   # pratinjau ke dry-run-preview.md, tanpa menyentuh GitHub
node setup-project.mjs --sprint-start 2026-12-09             # sungguhan
```

Cek dan pulihkan:
```powershell
node setup-project.mjs --sprint-start 2026-12-09 --verify                 # hanya membaca: bandingkan GitHub dengan rencana
node setup-project.mjs --sprint-start 2026-12-09 --fix                    # pulihkan judul, isi, label, status buka/tutup, item, relasi
node setup-project.mjs --sprint-start 2026-12-09 --fix --reset-fields     # juga kembalikan semua field (termasuk Status) ke rencana
```
`--verify` juga menampilkan issue dan PR terbuka dari akun lain. `--reset-fields` menimpa progres di board, jadi pakai hanya saat setup awal atau pemulihan.

Skrip aman dijalankan ulang. Issue dikenali dari penanda `<!-- jejakerja:ID -->` di body, jadi tidak dibuat dobel. Field item yang sudah terisi tidak ditimpa, sehingga status yang kamu ubah di board tetap aman.

View board (Backlog, Priority board, Team items, Roadmap, My items) dibuat manual di web karena API GitHub belum menyediakan pembuatan view.
