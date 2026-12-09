# ADR-013: Repo Publik dan Toolchain DevSecOps

Status: Accepted (disetujui 9 Desember 2026) | Tanggal: 9 Desember 2026 | Pemutus: Rommy

## Konteks
Proyek ini juga menjadi portofolio software engineering dan security. Pemilik proyek ingin keamanan yang bisa dibuktikan dan dipahami, dengan biaya Rp0.

## Keputusan
1. Semua repo dibuat publik di GitHub. Tidak ada secret di repo; data pengguna terenkripsi end-to-end; kunci penanda tangan rule hanya di GitHub Secrets.
2. Toolchain DevSecOps:
| Lapisan | Alat |
|---|---|
| SAST | CodeQL, Semgrep, gosec (golangci-lint), eslint-plugin-security |
| SCA | Dependabot, govulncheck, OSV-Scanner, npm audit |
| Secret | Gitleaks (pre-commit dan CI), GitHub secret scanning dengan push protection |
| Container | Trivy, image distroless non-root |
| Supply chain | SBOM CycloneDX, cosign, OpenSSF Scorecard, GitHub Actions dipin ke SHA |
| DAST | OWASP ZAP baseline di CI, Burp Suite Community manual |
| Database | pgTAP untuk RLS, uji IDOR otomatis |
| Web | Header CSP, HSTS, X-Content-Type-Options, Referrer-Policy |
| AI | Korpus uji prompt injection |
3. Kerangka: STRIDE, OWASP ASVS Level 2, OWASP Top 10, CVSS untuk menilai temuan.

## Konsekuensi
- Kode dan riwayat commit terlihat publik; disiplin secret dan fixture teranonimkan menjadi wajib.
- CodeQL dan secret scanning tersedia gratis untuk repo publik; ketentuan aktual dicek saat setup.
- Menambah sekitar 25 jam pekerjaan DevSecOps (CR-08), terbagi ke 4 sprint.

## Alternatif yang Dipertimbangkan
Repo privat (fitur keamanan GitHub tertentu mungkin berbayar dan kurang bernilai portofolio); alat komersial (biaya).
