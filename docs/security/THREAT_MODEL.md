# THREAT MODEL

Versi 0.1 (draf) | 9 Desember 2026 | Pemilik: Rommy | Fase 11

Metode: STRIDE per elemen dan trust boundary. Melanjutkan threat model awal di `docs/architecture/SECURITY_ARCHITECTURE.md` bagian 3 (T-01 sampai T-12), yang di sini diperluas menjadi TM-01 sampai TM-30. Diagram dan trust boundary mengacu ke `docs/analysis/SYSTEM_BOUNDARY.md` dan `DATA_FLOW_DIAGRAM.md`.

## 1. Aset
| ID | Aset | Kelas | Mengapa penting |
|---|---|---|---|
| A-01 | Data key, passphrase, recovery code | Rahasia | Membuka seluruh data pengguna |
| A-02 | Isi email lamaran | Sangat sensitif | Data pribadi, tidak boleh keluar perangkat |
| A-03 | Data lamaran (vault) | Sangat sensitif | Riwayat karier pengguna |
| A-04 | Token sesi Supabase | Sensitif | Akses akun |
| A-05 | Kunci privat penanda tangan rule | Rahasia | Mengendalikan perilaku extension semua pengguna |
| A-06 | Rule aktif dan kill switch | Integritas tinggi | Rule jahat bisa merusak deteksi semua pengguna |
| A-07 | Label lowongan palsu | Integritas tinggi | Risiko hukum dan reputasi |
| A-08 | Secret infrastruktur (database URL, key Gemini) | Rahasia | Akses backend dan biaya |
| A-09 | Akun admin | Rahasia | Mengubah label dan rule |
| A-10 | Pipeline CI dan artefak rilis | Integritas tinggi | Supply chain |

## 2. Aktor Ancaman
| ID | Aktor | Kemampuan | Motivasi |
|---|---|---|---|
| AT-01 | Penyerang internet | Memanggil API publik, membuat akun | Data pengguna, menghabiskan kuota |
| AT-02 | Pemilik halaman web jahat | Mengendalikan isi halaman yang dibaca extension | Prompt injection, memalsukan deteksi |
| AT-03 | Penipu lowongan kerja | Mengirim email dan membuat lowongan | Menghindari deteksi, meniru platform |
| AT-04 | Pengguna jahat | Akun sah | Melaporkan palsu, mengakses data orang lain |
| AT-05 | Penyerang supply chain | Paket npm atau Go berbahaya, Action pihak ketiga | Menyusupkan kode ke build |
| AT-06 | Extension lain atau malware di perangkat pengguna | Membaca storage browser | Mencuri token atau kunci |
| AT-07 | Orang dalam atau akun pemilik proyek yang dibobol | Akses GitHub, Supabase, GCP | Akses penuh infrastruktur |

## 3. Attack Surface
1. Endpoint API publik `/v1/*` dan `/v1/scam-disputes` (tanpa login).
2. Halaman web dan email yang dibaca content script.
3. File `rules.json` dan tanda tangannya.
4. Halaman onboarding, popup, dan dashboard (input pengguna).
5. Redirect OAuth.
6. Pipeline CI, dependency, dan GitHub Actions.
7. Konsol Supabase, GCP, Vercel, dan GitHub.

## 4. Ancaman (STRIDE)
Skala Likelihood (L) dan Impact (I): 1 sampai 5. Risiko = L x I.

| ID | STRIDE | Elemen atau boundary | Ancaman | L | I | Risiko | Mitigasi | Verifikasi |
|---|---|---|---|---|---|---|---|---|
| TM-01 | S | TB-03 API | Token dicuri lalu dipakai | 2 | 4 | 8 | Token pendek, data tetap terenkripsi tanpa data key | TC-N19 |
| TM-02 | S | TB-06 rule | Rule palsu disuntikkan lewat CDN atau MITM | 2 | 5 | 10 | Ed25519, kunci publik tertanam, versi monoton | TC-N17 |
| TM-03 | S | Email | Email phishing meniru JobStreet atau Glints | 4 | 3 | 12 | Cek domain pengirim, skor risiko, tidak memperbarui status dari domain tidak resmi | TC-N16 |
| TM-04 | S | OAuth | Redirect OAuth dibajak | 1 | 4 | 4 | Redirect URI terdaftar ketat, PKCE | Uji manual |
| TM-05 | T | Vault | Ciphertext diubah di server | 1 | 4 | 4 | AES-GCM tag, item ditandai rusak | Unit core |
| TM-06 | T | TB-01 DOM | Halaman memalsukan penanda sukses apply | 3 | 2 | 6 | Penanda dari rule, deduplikasi, koreksi pengguna | Fixture negatif |
| TM-07 | T | Supply chain | Paket berbahaya masuk dependency | 2 | 5 | 10 | Lockfile, daftar dependency, OSV, Dependabot, Scorecard | CI |
| TM-08 | T | CI | Action pihak ketiga diubah pemiliknya | 2 | 5 | 10 | Pin SHA, permission `GITHUB_TOKEN` minimal | Scorecard |
| TM-09 | R | Admin | Admin menyangkal keputusan label | 2 | 3 | 6 | Log audit keputusan admin | Review log |
| TM-10 | R | Laporan | Pelapor menyangkal laporan | 2 | 2 | 4 | Laporan terikat akun dan waktu | Integration |
| TM-11 | I | API vault | IDOR membaca item pengguna lain | 3 | 5 | 15 | `user_id` dari JWT, RLS, uji pgTAP | TC-N15, T-087 |
| TM-12 | I | Supabase | Akses langsung dengan anon key melewati API | 3 | 5 | 15 | RLS di semua tabel, tidak ada tabel tanpa kebijakan | pgTAP |
| TM-13 | I | Gemini | Data pribadi ikut terkirim ke AI | 3 | 4 | 12 | Sanitasi BR-43, hanya halaman publik | Unit sanitasi |
| TM-14 | I | Log dan Sentry | Token atau isi email tercatat | 3 | 4 | 12 | Aturan logging, `beforeSend`, scrubbing | Review konfigurasi |
| TM-15 | I | Storage browser | Extension lain atau malware membaca data key | 2 | 5 | 10 | Data key di `chrome.storage.session` secara default, peringatan opsi ingat perangkat | Uji manual |
| TM-16 | I | Repo publik | Secret atau data pribadi ter-commit | 3 | 5 | 15 | Gitleaks pre-commit dan CI, push protection, anonimisasi fixture | T-085 |
| TM-17 | I | Metadata | Server mengetahui jumlah dan waktu lamaran | 5 | 1 | 5 | Diterima sesuai ADR-004, diungkap di privacy policy | Dokumen |
| TM-18 | I | Web | XSS dari isi email atau lowongan yang ditampilkan | 3 | 4 | 12 | React escape, larangan `innerHTML`, CSP ketat | T-088, Semgrep |
| TM-19 | D | Rule learning | Spam menghabiskan kuota Gemini | 4 | 2 | 8 | Rate limit, idempotency pola URL, antrian | TC-N14 |
| TM-20 | D | API publik | Banjir request ke endpoint sanggahan | 3 | 2 | 6 | Rate limit per IP, batas body | Uji beban |
| TM-21 | D | Rule | Rule rusak mematikan deteksi | 2 | 4 | 8 | Golden dataset di CI, kill switch, rule terakhir yang valid | TC-N11 |
| TM-22 | D | Regex rule | Regex jahat atau lambat (ReDoS) dari AI | 2 | 3 | 6 | Validasi regex, batas panjang, uji waktu eksekusi | Unit validator |
| TM-23 | D | Biaya | Penyalahgunaan memicu tagihan cloud | 2 | 3 | 6 | Budget alert, max instance Cloud Run 3 | Konfigurasi |
| TM-24 | E | Admin | Pengguna biasa menjadi admin | 1 | 5 | 5 | Klaim admin di `app_metadata` | Uji otorisasi |
| TM-25 | E | Internal | Endpoint internal dipanggil tanpa OIDC | 2 | 4 | 8 | Verifikasi token OIDC dan audience | Integration |
| TM-26 | E | Prompt injection | Halaman membuat AI menghasilkan rule berbahaya | 3 | 4 | 12 | Rule hanya data, schema ketat, kandidat butuh BR-40 | TC-N13, T-089 |
| TM-27 | E | Akun cloud | Akun GitHub, GCP, atau Supabase pemilik dibobol | 2 | 5 | 10 | 2FA dengan passkey atau authenticator, tanpa kunci service account, branch protection | Checklist setup |
| TM-28 | I | Laporan lowongan | Label salah merusak reputasi perusahaan (risiko hukum) | 3 | 4 | 12 | Bukti wajib, ambang 3 akun, umur akun 7 hari, sanggahan, label netral | TC-N12, TC-N18 |
| TM-29 | I | Recovery | Recovery code difoto atau disimpan sembarangan | 3 | 4 | 12 | Edukasi onboarding, recovery code tidak pernah ke server | UAT |
| TM-30 | S | Gmail | Extension membaca akun Gmail yang salah | 2 | 4 | 8 | Pilih satu akun (BR-18), konfirmasi akun | TC-N01 |

## 5. Prioritas Penanganan
Risiko 12 ke atas wajib punya kontrol terverifikasi sebelum rilis beta: TM-03, TM-11, TM-12, TM-13, TM-14, TM-16, TM-18, TM-26, TM-28, TM-29.

## 6. Risiko yang Diterima
| ID | Alasan |
|---|---|
| TM-17 | Konsekuensi desain ADR-004; diungkap di privacy policy |

## 7. Pemeliharaan
Threat model diperbarui setiap ada fitur baru, endpoint baru, perubahan permission, atau temuan pentest. Versi terakhir menjadi lampiran laporan pentest (T-08B).
