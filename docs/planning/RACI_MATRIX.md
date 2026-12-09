# RACI MATRIX

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 07

R: Responsible (mengerjakan), A: Accountable (bertanggung jawab akhir, menyetujui), C: Consulted, I: Informed.

| Aktivitas | Rommy | Claude (asisten dokumen dan analisis) | Claude Code (AI coding agent) | Tester UAT |
|---|---|---|---|---|
| Scope, prioritas, change request | A, R | C | I | I |
| Requirement dan acceptance criteria | A, R | C | I | C |
| Arsitektur dan ADR | A, R | C | C | I |
| Desain UI/UX | A, R | C | I | C |
| Implementasi kode | A | C | R | I |
| Review kode umum | A, R | C | C | I |
| Review kripto, auth, RLS, permission | A, R | C | I | I |
| Tes otomatis | A | C | R | I |
| Uji keamanan | A, R | C | C | I |
| UAT | A | I | I | R |
| Deploy staging | A | I | R (lewat CI) | I |
| Deploy production | A, R | I | Dilarang | I |
| Persetujuan quality gate fase | A, R | C | I | I |
| Insiden production | A, R | C | C | I |

Prinsip: AI tidak pernah Accountable. Keputusan, persetujuan risiko, dan rilis selalu di tangan pemilik proyek.
