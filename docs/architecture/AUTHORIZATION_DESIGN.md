# AUTHORIZATION DESIGN

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

## 1. Prinsip
1. Deny by default.
2. Pertahanan berlapis: cek di API Go dan RLS di PostgreSQL.
3. Peran admin dari klaim `app_metadata.role = "admin"` di JWT, diatur manual lewat Supabase, tidak bisa diubah pengguna.

## 2. Koneksi Database
| Pemakai | Koneksi | Catatan |
|---|---|---|
| Endpoint pengguna | Role `authenticated` dengan JWT pengguna diteruskan (`request.jwt.claims`) | RLS aktif penuh |
| Worker dan endpoint admin | Role khusus `jejakerja_worker` dengan hak minimum per tabel | Bukan `service_role`; tidak punya akses ke `vault_items` dan `user_keys` |

## 3. Kebijakan RLS
| Tabel | SELECT | INSERT | UPDATE | DELETE |
|---|---|---|---|---|
| vault_items | `user_id = auth.uid()` | `user_id = auth.uid()` | `user_id = auth.uid()` | `user_id = auth.uid()` |
| user_keys | `user_id = auth.uid()` | `user_id = auth.uid()` | `user_id = auth.uid()` | Tidak (cascade dari hapus akun) |
| user_profile | `user_id = auth.uid()` | Trigger saat signup | `user_id = auth.uid()` | Tidak |
| companies, company_aliases | Semua pengguna login | Worker dan admin | Worker dan admin | Admin |
| rule_candidates | Status `active` untuk semua; lainnya admin | Worker | Worker dan admin | Admin |
| rule_confirmations | Milik sendiri | `user_id = auth.uid()` | Tidak | Tidak |
| detection_reports | Admin | `user_id = auth.uid()` | Admin | Admin |
| scam_reports | Admin | `reporter_id = auth.uid()` dan umur akun minimal 7 hari | Admin | Admin |
| scam_labels | Semua pengguna login | Worker | Worker dan admin | Admin |
| scam_disputes | Admin | Lewat API publik | Admin | Admin |
| rule_jobs, domain_age_cache, idempotency_keys | Tidak ada akses langsung pengguna | API dan worker | API dan worker | Worker |

## 4. Otorisasi di API
| Endpoint | Cek |
|---|---|
| /v1/vault, /v1/keys, /v1/me | Pengguna login; semua query difilter `user_id` dari token, bukan dari body |
| /v1/reports/scam | BR-52 dan BR-56 |
| /v1/admin/* | Klaim admin, dicatat di log audit |
| /internal/* | Token OIDC Cloud Scheduler dengan audience dan service account yang diharapkan |

## 5. Uji Wajib
1. IDOR: pengguna A tidak bisa membaca, mengubah, atau menghapus item pengguna B lewat API maupun langsung ke Supabase dengan anon key.
2. Pengguna biasa tidak bisa memanggil endpoint admin.
3. Endpoint internal menolak request tanpa OIDC.
