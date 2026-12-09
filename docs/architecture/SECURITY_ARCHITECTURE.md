# SECURITY ARCHITECTURE

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

Threat model lengkap dibuat di Fase 11 (`THREAT_MODEL.md`). Dokumen ini berisi klasifikasi data, kontrol utama, dan threat model awal.

## 1. Klasifikasi Data
| Kelas | Contoh | Perlindungan |
|---|---|---|
| Rahasia | Data key, passphrase, recovery code | Tidak pernah keluar perangkat dalam bentuk terbaca |
| Sangat sensitif | Isi email, data lamaran, versi CV | Isi email tidak keluar perangkat; lamaran hanya sebagai ciphertext |
| Sensitif | Token sesi, alamat email akun, laporan dengan ID pelapor | HTTPS, RLS, tidak dicatat di log |
| Internal | Antrian rule, log teknis | Akses worker dan admin |
| Publik | Rule aktif, alias perusahaan, label lowongan | Bertanda tangan atau read-only |

## 2. Kontrol Utama
| Area | Kontrol |
|---|---|
| Kriptografi | WebCrypto AES-256-GCM, nonce acak 96-bit per enkripsi, Argon2id, HKDF; tidak ada algoritma buatan sendiri |
| Extension | Permission minimum, host permission terbatas, CSP default MV3, tanpa remote code, validasi pesan antar konteks |
| Rule | Ed25519, JSON schema, versi monoton naik (cegah rollback) |
| API | JWT, RLS, rate limit, validasi input, batas ukuran body, CORS hanya untuk origin web dan ID extension |
| AI | Sanitasi data pribadi, output JSON schema, kandidat tidak langsung aktif |
| Secret | Secret Manager, GitHub Secrets, Workload Identity Federation (tanpa file kunci service account) |
| Supply chain | Lockfile, Dependabot, govulncheck, npm audit, CodeQL, secret scanning |
| Container | Image distroless, non-root, scan image di CI |

## 3. Threat Model Awal (STRIDE)
| ID | Kategori | Ancaman | Mitigasi |
|---|---|---|---|
| T-01 | Spoofing | Token pengguna dicuri dan dipakai | Token berumur pendek, penyimpanan extension, data tetap terenkripsi |
| T-02 | Spoofing | Rule palsu disuntikkan | Ed25519 dan kunci publik tertanam |
| T-03 | Tampering | Ciphertext diubah di server | AES-GCM gagal verifikasi, item ditandai rusak |
| T-04 | Tampering | Halaman web memanipulasi content script | Data DOM tidak dieksekusi, validasi schema di background |
| T-05 | Repudiation | Admin menyangkal keputusan label | Log audit keputusan admin |
| T-06 | Information disclosure | IDOR pada vault | RLS dan filter `user_id` dari token |
| T-07 | Information disclosure | Data pribadi bocor ke Gemini | Sanitasi, hanya halaman publik (BR-43) |
| T-08 | Information disclosure | Data bocor lewat log atau Sentry | Aturan logging, scrubbing di SDK Sentry |
| T-09 | Denial of service | Spam rule learning menghabiskan kuota | Rate limit, idempotency pola URL |
| T-10 | Denial of service | Rule rusak menghentikan deteksi | Rule terakhir yang valid, kill switch |
| T-11 | Elevation of privilege | Pengguna menjadi admin | Klaim di `app_metadata`, hanya bisa diubah lewat dashboard Supabase |
| T-12 | Elevation of privilege | Prompt injection mengubah rule menjadi berbahaya | Rule hanya data, kandidat butuh validasi |

## 4. Permission Extension (rencana awal)
| Permission | Alasan |
|---|---|
| `storage` | Vault lokal dan pengaturan |
| `alarms` | Pengecekan harian |
| `notifications` | Reminder |
| `identity` | Login |
| `activeTab`, `scripting` | Simpan manual di situs yang tidak dikenali |
| Host: domain JobStreet, Glints, Dealls, LinkedIn, `mail.google.com` | Deteksi otomatis dan baca email |
| Host: domain API dan Supabase Storage | Sinkronisasi dan rule |
