# DATABASE DESIGN

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

PostgreSQL di Supabase. Semua tabel di schema `public` mengaktifkan RLS. Waktu disimpan sebagai `timestamptz` (UTC). Primary key memakai UUID v7 yang dibuat aplikasi.

## 1. Data Pengguna (terenkripsi)
### user_keys
| Kolom | Tipe | Keterangan |
|---|---|---|
| user_id | uuid PK, FK auth.users ON DELETE CASCADE | |
| key_version | int not null | Naik saat ganti passphrase |
| wrapped_by_passphrase | bytea not null | Data key dibungkus kunci turunan Argon2id |
| passphrase_salt | bytea not null | |
| kdf_params | jsonb not null | memory, iterations, parallelism |
| wrapped_by_recovery | bytea not null | Data key dibungkus recovery key |
| created_at, updated_at | timestamptz | |

### vault_items
| Kolom | Tipe | Keterangan |
|---|---|---|
| id | uuid PK | Dibuat klien |
| user_id | uuid not null, FK auth.users ON DELETE CASCADE | |
| item_type | text not null | `application`, `review`, `settings`, `cv_version` |
| ciphertext | bytea not null | AES-256-GCM |
| nonce | bytea not null | 12 byte |
| key_version | int not null | |
| version | bigint not null | Naik setiap update, untuk deteksi konflik |
| client_updated_at | timestamptz not null | Dasar BR-26 |
| server_updated_at | timestamptz not null default now() | Kursor sinkronisasi |
| deleted | boolean not null default false | Tombstone untuk sinkronisasi hapus |

Index: `(user_id, server_updated_at)`; check `octet_length(ciphertext) <= 65536`.

Metadata yang terlihat server: `item_type`, jumlah item, ukuran, dan waktu. Diterima sesuai ADR-004.

### user_profile
| Kolom | Tipe | Keterangan |
|---|---|---|
| user_id | uuid PK, FK auth.users ON DELETE CASCADE | |
| created_at | timestamptz | Dasar umur akun (BR-56) |
| onboarding_done | boolean | |

## 2. Pengetahuan Bersama (publik, tidak berisi data pribadi)
### companies
| id uuid PK | canonical_name text | domains text[] | verified boolean | created_at |
|---|---|---|---|---|

### company_aliases
| id uuid PK | company_id FK | alias_normalized text | kind text (`name`, `domain`, `ats_tenant`) | source text (`admin`, `review`, `ai`) | created_at |
|---|---|---|---|---|---|
Unique `(kind, alias_normalized)`.

### rule_jobs
| Kolom | Tipe |
|---|---|
| id | uuid PK |
| pattern_hash | text unique (idempotency) |
| url, title | text |
| page_text | text, maks 20000 karakter, sudah disanitasi |
| status | text (`queued`, `processing`, `done`, `failed`) |
| attempts | int |
| last_error | text |
| created_at, processed_at | timestamptz |

### rule_candidates
| id uuid PK | domain text | url_pattern text | rule jsonb | status text (`candidate`, `active`, `rejected`, `disabled`) | confirmations int | job_id FK | created_at | activated_at |
|---|---|---|---|---|---|---|---|---|

### rule_confirmations
| candidate_id FK | user_id FK ON DELETE CASCADE | created_at |
|---|---|---|
PK `(candidate_id, user_id)`.

### detection_reports
| id | user_id FK ON DELETE SET NULL | platform | rule_version | url | kind (`missed`, `wrong`) | note | created_at |
|---|---|---|---|---|---|---|---|

### scam_reports
| id | job_url_hash text | job_url text | domain text | reporter_id FK ON DELETE SET NULL | evidence text | status | created_at |
|---|---|---|---|---|---|---|---|
Unique `(job_url_hash, reporter_id)`.

### scam_labels
| job_url_hash PK | report_count int | status (`pending`, `labeled`, `disputed`, `revoked`) | updated_at |
|---|---|---|---|

### scam_disputes
| id | job_url_hash | contact_email | message | status | created_at |
|---|---|---|---|---|---|

### domain_age_cache
| domain PK | registered_at timestamptz null | checked_at timestamptz |
|---|---|---|

### idempotency_keys
| key text | user_id uuid | status_code int | created_at |
|---|---|---|---|
PK `(user_id, key)`, dihapus otomatis setelah 24 jam.

## 3. Transaction Boundaries
1. Upsert batch `vault_items`: satu transaksi per batch; konflik versi dikembalikan per item, bukan membatalkan batch.
2. Laporan lowongan: insert `scam_reports` dan update `scam_labels` dalam satu transaksi.
3. Worker: `SELECT ... FOR UPDATE SKIP LOCKED LIMIT 5` pada `rule_jobs`.
4. Hapus akun: hapus `auth.users` (cascade ke data pengguna), anonimkan laporan via `ON DELETE SET NULL`.

## 4. Strategi Perubahan Skema
1. golang-migrate, file migrasi bernomor di `jejakerja-api/db/migrations`.
2. Hanya perubahan kompatibel ke belakang di satu rilis (expand, lalu contract di rilis berikutnya).
3. Migrasi diuji di local, lalu staging, baru production.

## 5. Backup
Kebijakan backup Supabase untuk free tier harus dicek ulang saat setup. Jika tidak memadai, GitHub Actions terjadwal menjalankan `pg_dump` mingguan, mengenkripsi hasilnya, dan menyimpannya di bucket Google Cloud Storage privat. Uji restore dilakukan minimal sekali sebelum rilis publik.
