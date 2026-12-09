# API SPECIFICATION

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

Base URL: `https://api.<domain>/v1`. Format JSON, error RFC 9457 (ADR-011). Dokumen ini menjadi dasar `openapi.yaml` yang dibuat pada Hari 1 implementasi dan dipakai untuk generate klien.

Header umum:
- `Authorization: Bearer <JWT Supabase>` kecuali endpoint publik
- `Idempotency-Key: <uuid>` untuk semua POST dan PUT yang mengubah data
- `X-Request-Id` dikembalikan di setiap respons

## 1. Kesehatan
| Method | Path | Auth | Keterangan |
|---|---|---|---|
| GET | /healthz | Publik | Status layanan dan koneksi database |

## 2. Akun dan Kunci
| Method | Path | Auth | Keterangan |
|---|---|---|---|
| GET | /v1/me | User | Profil, umur akun, status onboarding |
| DELETE | /v1/me | User | Hapus akun dan seluruh data (FR-18) |
| GET | /v1/keys | User | Material kunci terbungkus |
| PUT | /v1/keys | User | Simpan atau ganti material kunci; wajib `key_version` naik |

## 3. Vault (sinkronisasi)
| Method | Path | Auth | Keterangan |
|---|---|---|---|
| GET | /v1/vault?since=<cursor>&limit=200 | User | Item berubah sejak kursor, termasuk tombstone |
| PUT | /v1/vault/items | User | Upsert batch maksimal 100 item |

Contoh body PUT:
```json
{
  "items": [
    {
      "id": "0193b5f0-...",
      "item_type": "application",
      "ciphertext": "base64...",
      "nonce": "base64...",
      "key_version": 1,
      "base_version": 3,
      "client_updated_at": "2026-12-08T10:00:00Z",
      "deleted": false
    }
  ]
}
```
Respons per item: `ok` dengan `version` baru, atau `conflict` dengan item server terbaru.

## 4. Pengetahuan Bersama
| Method | Path | Auth | Keterangan |
|---|---|---|---|
| GET | /v1/companies/resolve?domain=&name=&ats_tenant= | User | Perusahaan kanonik dan alias |
| POST | /v1/companies/aliases | User | Usulan alias dari Review (FR-13, FR-29) |
| POST | /v1/rules/learn | User | Kirim halaman publik tersanitasi; 202 jika masuk antrian, 200 jika rule sudah ada |
| POST | /v1/rules/candidates/{id}/confirm | User | Konfirmasi kandidat rule (BR-40) |
| POST | /v1/reports/detection | User | Laporan salah deteksi (FR-28) |
| POST | /v1/reports/scam | User | Laporan lowongan palsu dengan bukti (FR-22, BR-52, BR-56) |
| GET | /v1/scam-labels?hash= | User | Status label lowongan |
| POST | /v1/scam-disputes | Publik, rate limit per IP | Sanggahan perusahaan |
| GET | /v1/risk/domain?domain= | User | Umur domain dari RDAP (cache 7 hari) |

## 5. Admin (klaim `role=admin` di JWT)
| Method | Path | Keterangan |
|---|---|---|
| GET | /v1/admin/rule-candidates?status= | Daftar kandidat |
| POST | /v1/admin/rule-candidates/{id}/decision | `approve` atau `reject` |
| GET | /v1/admin/scam-reports?status= | Daftar laporan |
| POST | /v1/admin/scam-labels/{hash}/decision | `label`, `dismiss`, `revoke` |
| GET | /v1/admin/scam-disputes | Daftar sanggahan |
| GET | /v1/admin/detection-reports | Daftar laporan salah deteksi |

## 6. Internal
| Method | Path | Auth | Keterangan |
|---|---|---|---|
| POST | /internal/jobs/rules | OIDC dari Cloud Scheduler | Proses antrian rule learning |

## 7. Validasi
| Field | Aturan |
|---|---|
| ciphertext | Base64, maks 64 KB setelah decode |
| nonce | Tepat 12 byte |
| item_type | Enum |
| page_text | Maks 20000 karakter |
| url | Skema https, panjang maks 2048 |
| evidence | 20 sampai 2000 karakter |
| domain | Hostname valid |

## 8. Rate Limit Awal (per pengguna, kecuali dinyatakan lain)
| Endpoint | Batas |
|---|---|
| PUT /v1/vault/items | 60 per menit |
| POST /v1/rules/learn | 20 per jam |
| POST /v1/reports/scam | 10 per hari |
| POST /v1/scam-disputes | 5 per hari per IP |
| Lainnya | 120 per menit |
