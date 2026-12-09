# SECURITY REQUIREMENTS

Versi 0.1 (draf) | 9 Desember 2026 | Pemilik: Rommy | Fase 11

Acuan: OWASP ASVS Level 2. Nama bab mengikuti ASVS versi terbaru; nomor requirement ASVS yang tepat dipetakan dan diverifikasi saat eksekusi Fase 11, karena penomoran berubah antar versi.

| ID | Requirement | Bab ASVS | Ancaman | Kontrol di Jejakerja | Verifikasi | Task |
|---|---|---|---|---|---|---|
| SR-01 | Semua input di batas sistem divalidasi dengan schema dan batas ukuran | Validasi dan logika bisnis | TM-06, TM-18 | Zod di core dan extension, validator di Go, batas body | Unit, Semgrep | T-030, T-040 |
| SR-02 | Output ke HTML selalu di-escape; tidak ada `innerHTML` dari data eksternal | Encoding dan sanitasi | TM-18 | React default, lint rule | Semgrep, review | T-070, T-085 |
| SR-03 | Header keamanan diterapkan di web dan API | Keamanan frontend web | TM-18 | CSP, HSTS, X-Content-Type-Options, Referrer-Policy, frame-ancestors | ZAP, uji header | T-088 |
| SR-04 | Login hanya lewat OAuth Google via Supabase dengan PKCE dan redirect URI terdaftar | OAuth dan OIDC, autentikasi | TM-04 | Supabase Auth, `launchWebAuthFlow` | Uji manual | T-061, T-071 |
| SR-05 | Token berumur pendek, disimpan di storage extension, dihapus saat logout | Manajemen sesi | TM-01, TM-15 | `chrome.storage.session`, refresh token Supabase | Integration | T-061 |
| SR-06 | JWT diverifikasi signature, `exp`, `aud`, `iss` di setiap request | Token mandiri | TM-01 | Middleware JWKS | Unit, integration | T-042 |
| SR-07 | Setiap aksi dicek kepemilikan berdasarkan `user_id` dari token | Otorisasi | TM-11 | Filter di service Go | Uji IDOR | T-044, T-081 |
| SR-08 | Semua tabel mengaktifkan RLS dengan kebijakan teruji | Otorisasi | TM-12 | Migrasi dengan kebijakan | pgTAP | T-041, T-087 |
| SR-09 | Peran admin hanya dari klaim yang tidak bisa diubah pengguna; aksi admin dicatat | Otorisasi, logging | TM-09, TM-24 | `app_metadata.role`, log audit | Uji otorisasi | T-049 |
| SR-10 | Data lamaran dienkripsi AES-256-GCM di klien; nonce unik; data key dibungkus Argon2id dan recovery key | Kriptografi | TM-05 | Modul `crypto` core | Test vector, review manual | T-031 |
| SR-11 | Kunci data, passphrase, dan recovery code tidak pernah dikirim ke server dalam bentuk terbaca | Perlindungan data | TM-15 | Desain ADR-004 dan ADR-009 | Review jaringan | T-062 |
| SR-12 | Rule ditandatangani Ed25519, divalidasi schema, versi monoton, regex aman | Integritas, konfigurasi | TM-02, TM-21, TM-22 | Validator di core | Unit, TC-N17 | T-037, T-051 |
| SR-13 | Isi halaman dan email diperlakukan sebagai data; output AI divalidasi dan tidak langsung aktif | Validasi dan logika bisnis | TM-26 | Schema output Gemini, BR-40 | Korpus prompt injection | T-048, T-089 |
| SR-14 | Data pribadi dibersihkan sebelum dikirim ke server untuk rule learning | Perlindungan data | TM-13 | Fungsi sanitasi | Unit | T-039 |
| SR-15 | Komunikasi hanya HTTPS; CORS hanya untuk origin web dan ID extension | Komunikasi aman | TM-01 | Konfigurasi API | ZAP, uji CORS | T-040 |
| SR-16 | Rate limit dan batas ukuran di semua endpoint | Validasi dan logika bisnis | TM-19, TM-20 | Middleware | Uji beban | T-045 |
| SR-17 | Secret hanya di Secret Manager dan GitHub Secrets; tidak ada secret di repo atau extension | Konfigurasi | TM-16 | Gitleaks, push protection | CI | T-085 |
| SR-18 | Dependency dan image dipindai; build menghasilkan SBOM dan image bertanda tangan | Arsitektur dan secure coding | TM-07, TM-08 | OSV, govulncheck, Trivy, Syft, cosign, Scorecard | CI | T-085, T-086 |
| SR-19 | Log dan Sentry tidak memuat token, kunci, isi email, atau data lamaran | Logging dan error handling | TM-14 | Aturan logging, `beforeSend` | Review konfigurasi | T-040, T-060 |
| SR-20 | Error ke klien tidak membocorkan detail internal | Logging dan error handling | TM-14 | RFC 9457 dengan kode | Integration | T-040 |
| SR-21 | Pengguna bisa mengekspor dan menghapus seluruh datanya | Perlindungan data | Kepatuhan UU PDP | FR-17, FR-18 | E2E CUJ-07 | T-043, T-077 |
| SR-22 | Laporan lowongan palsu memerlukan bukti, akun minimal 7 hari, ambang 3 akun, dan sanggahan | Validasi dan logika bisnis | TM-28 | BR-52 sampai BR-56 | TC-N12, TC-N18 | T-047 |
| SR-23 | Akun cloud dan GitHub pemilik proyek memakai 2FA; CI tanpa kunci service account | Konfigurasi | TM-27 | WIF, 2FA, branch protection | Checklist setup | T-001, T-04A |
| SR-24 | Extension memakai permission minimum dan tanpa remote code | Konfigurasi | TM-02 | Manifest, rule data saja | Review manifest | T-060 |
