# SECURITY LEARNING PLAN

Versi 0.1 (draf) | 9 Desember 2026 | Pemilik: Rommy | Pendukung Fase 11

Tujuan: pemilik proyek memahami setiap kontrol keamanan yang dibangun, bukan hanya memasangnya. Setiap materi dipasangkan dengan task di sprint yang sama dan menghasilkan bukti portofolio.

| Sprint | Materi | Sumber belajar | Praktik di Jejakerja | Bukti portofolio |
|---|---|---|---|---|
| 1 | Dasar OWASP Top 10, secret management, supply chain | OWASP Top 10, dokumentasi Gitleaks dan CodeQL | T-085: coba commit key palsu dan lihat Gitleaks menolaknya; baca hasil CodeQL pertama | Pipeline security dengan badge |
| 1 | Kriptografi terapan | Dokumentasi WebCrypto, panduan Argon2 (RFC 9106), AES-GCM | T-031: jelaskan sendiri alur kunci di README core | Diagram alur kunci |
| 2 | Autentikasi dan token | PortSwigger Academy: Authentication, JWT | T-042, T-061: coba token kedaluwarsa dan token dengan signature salah | Catatan uji token |
| 3 | Access control dan IDOR | PortSwigger Academy: Access control | T-087: tulis tes pgTAP, lalu serang endpoint sendiri dengan Burp | Tes RLS dan IDOR |
| 3 | XSS, CSP, header | PortSwigger Academy: XSS, CORS | T-088: uji CSP dengan payload XSS di fixture | Hasil uji header |
| 3 | Keamanan aplikasi AI | OWASP Top 10 for LLM Applications | T-089: susun korpus prompt injection dan ukur hasilnya | Tulisan teknis prompt injection |
| 4 | DAST dan pentest | Dokumentasi OWASP ZAP, Burp Suite Community | T-08A, T-081: jalankan ZAP, uji manual alur kritis | Laporan pentest dengan CVSS |
| 4 | Supply chain lanjutan | Dokumentasi SBOM CycloneDX, Sigstore cosign, OpenSSF Scorecard | T-086: tanda tangani image dan verifikasi | Rilis bertanda tangan dan SBOM |

Setelah MVP: pertimbangkan sertifikasi pemula (misalnya CompTIA Security+ atau eJPT) untuk melengkapi bukti praktik.
