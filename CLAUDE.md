# Aturan Proyek Jejakerja (WAJIB)

Sistem ini dipakai banyak orang dan menyimpan data pribadi yang terenkripsi. Setiap perubahan berisiko berdampak ke repo lain. Jika aturan tidak bisa dipenuhi, BERHENTI dan jelaskan. Dilarang melanggar diam-diam.

## Konteks
- Repo: jejakerja-docs (dokumentasi SDLC, brand kit, aturan bersama)
- Repo lain: jejakerja-core, jejakerja-api, jejakerja-extension, jejakerja-web, jejakerja-rules
- Panduan proses: Professional AI-Assisted Software Engineering (15 fase, quality gate per fase)

## Baca sebelum bekerja
- Aturan bersama: docs/rules/ (sumber utama; repo kode menyalin folder ini). Untuk pekerjaan dokumen, baca docs/rules/documentation.md dan docs/rules/ai-agent.md
- Template CLAUDE.md per repo: docs/rules/templates/
- Requirement: docs/requirements/; business rules: docs/business-analysis/BUSINESS_RULES.md
- Keputusan: docs/architecture/ADR/ (berfungsi sebagai docs/decisions/)
- Environment dan rilis: docs/environments.md, docs/deployment.md, docs/rules/environments-release.md
- UI: docs/ui-ux/ dan jejakerja-brand-kit/v1.1/

## Cara kerja dokumen
1. Setiap perubahan requirement dicatat di docs/requirements/REQUIREMENTS_CHANGE_LOG.md sebagai CR baru.
2. Fase berikutnya dimulai hanya setelah quality gate fase sebelumnya disetujui pemilik proyek.
3. Dokumen bukti (hasil tes, deployment, UAT) hanya diisi dengan bukti nyata, tidak dikarang.
4. Dilarang memakai karakter em dash.
5. Jika ragu, TANYA.
