# ERROR HANDLING SPECIFICATION

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 04

## 1. Prinsip
1. Gagal dengan aman: kegagalan AI, server, atau rule tidak boleh menghentikan deteksi berbasis rule dan simpan manual (NFR-21).
2. Tidak gagal diam-diam: setiap kegagalan yang memengaruhi data pengguna harus terlihat (notifikasi, Review, atau status).
3. Tidak membocorkan informasi: pesan error ke pengguna dan log tidak berisi token, kunci, isi email, atau detail internal.

## 2. Format Error API
Mengikuti RFC 9457 (Problem Details), `Content-Type: application/problem+json`.
```json
{
  "type": "https://jejakerja.example/errors/rate-limited",
  "title": "Terlalu banyak permintaan",
  "status": 429,
  "code": "RATE_LIMITED",
  "request_id": "req_01J..."
}
```
Domain `jejakerja.example` adalah placeholder sampai domain ditentukan.

## 3. Katalog Kode Error
| Kode | HTTP | Arti | Pesan ke pengguna |
|---|---|---|---|
| UNAUTHENTICATED | 401 | Token tidak ada atau kedaluwarsa | Sesi berakhir, silakan login lagi |
| FORBIDDEN | 403 | Bukan pemilik data atau bukan admin | Kamu tidak punya akses ke data ini |
| NOT_FOUND | 404 | Data tidak ada | Data tidak ditemukan |
| VALIDATION_FAILED | 422 | Input tidak valid | Data yang dikirim tidak valid |
| CONFLICT | 409 | Versi data lebih baru di server | Data diperbarui dari perangkat lain |
| RATE_LIMITED | 429 | Melewati batas | Terlalu banyak permintaan, coba lagi sebentar |
| REPORT_NOT_ALLOWED | 403 | Umur akun kurang dari 7 hari atau sudah melapor | Kamu belum bisa melaporkan lowongan ini |
| PAYLOAD_TOO_LARGE | 413 | Teks halaman terlalu panjang | Halaman terlalu besar untuk diproses |
| UPSTREAM_UNAVAILABLE | 503 | Gemini atau RDAP tidak tersedia | Fitur ini sedang tidak tersedia |
| INTERNAL | 500 | Error tak terduga | Terjadi kesalahan, coba lagi nanti |

## 4. Penanganan di Extension
| Situasi | Perilaku |
|---|---|
| Rule tidak bisa dimuat atau tidak valid | Pakai rule terakhir yang valid; catat ke Sentry |
| Platform terkena kill switch | Popup menampilkan "Deteksi otomatis sedang dimatikan, gunakan simpan manual" |
| Ekstraksi halaman gagal sebagian | Simpan yang berhasil, tandai kolom kosong untuk dilengkapi |
| Klasifikasi email tidak yakin | Masuk Review |
| Gmail berubah saat backfill | Status backfill `error`, checkpoint tersimpan, pesan jelas |
| Offline atau API gagal | Antrian lokal dengan backoff (INT-04) |
| Konflik sinkronisasi | BR-26 |
| Kunci tidak tersedia | Minta passkey atau recovery code; data tidak ditampilkan tanpa kunci |
| Dekripsi gagal (data rusak) | Item ditandai rusak, tidak menghentikan item lain; dicatat tanpa isi |

## 5. Penanganan di Dashboard
1. Setiap halaman punya state loading, kosong, error, dan sukses.
2. Error jaringan menampilkan tombol coba lagi.
3. Error 401 mengarahkan ke login.

## 6. Logging
| Boleh dicatat | Tidak boleh dicatat |
|---|---|
| `request_id`, kode error, endpoint, durasi, versi rule, platform, versi extension, environment | Token, kunci, isi email, ciphertext utuh, nama perusahaan atau posisi pengguna, alamat email pengguna |

Retensi log aplikasi: 30 hari.

## 7. Audit dan Siklus Hidup Data
| Data | Retensi | Penghapusan |
|---|---|---|
| Ciphertext lamaran | Sampai pengguna menghapus akun | Hapus akun (BR-63) |
| Antrian rule learning | Dihapus setelah diproses, maksimal 30 hari | Otomatis oleh worker |
| Kandidat rule | Permanen (data publik) | Manual oleh admin |
| Laporan lowongan palsu | Permanen; ID pelapor dianonimkan saat akun dihapus | BR-63 |
| Log aplikasi dan Sentry | 30 hari | Otomatis |
| Backup database | Mengikuti kebijakan Supabase | Otomatis |

## 8. Kebutuhan Observability
1. Error rate API per endpoint dan per environment.
2. Jumlah item antrian rule learning dan umur item tertua.
3. Rasio deteksi berhasil per platform (dasar anomaly detection pasca MVP).
4. Kegagalan verifikasi rule di extension.
5. Uptime endpoint health API.
