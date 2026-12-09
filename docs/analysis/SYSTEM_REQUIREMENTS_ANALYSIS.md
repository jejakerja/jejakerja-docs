# SYSTEM REQUIREMENTS ANALYSIS

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 04

## 1. Ringkasan
Dokumen ini menerjemahkan requirement Fase 02 dan business rules Fase 03 menjadi perilaku sistem. Rincian ada di dokumen pendamping:
- `SYSTEM_BOUNDARY.md`: batas sistem, aktor, trust boundary, konteks Level 0
- `DATA_FLOW_DIAGRAM.md`: aliran data Level 1
- `STATE_TRANSITION_DIAGRAM.md`: siklus hidup objek
- `COMPONENT_MAPPING.md`: pemetaan FR ke komponen
- `INTEGRATION_ANALYSIS.md`: integrasi, failure mode, timeout, retry
- `ERROR_HANDLING_SPECIFICATION.md`: error, logging, siklus hidup data, observability

## 2. Functional Decomposition
| Kapabilitas | Sub-kapabilitas | FR |
|---|---|---|
| K-01 Akuisisi data | Deteksi apply, simpan manual, baca email, backfill | FR-01 sampai FR-03, FR-06, FR-07 |
| K-02 Pemrosesan | Klasifikasi, matching, deduplikasi, mesin status, Review | FR-08 sampai FR-13 |
| K-03 Penyimpanan aman | Enkripsi, sinkronisasi, ekspor, hapus | FR-15 sampai FR-18 |
| K-04 Wawasan | Versi CV, funnel, risiko, ghost job | FR-19 sampai FR-23 |
| K-05 Asisten | Kalender, follow-up, reminder | FR-24 sampai FR-26 |
| K-06 Pengetahuan bersama | Rule remote, kill switch, rule learning, alias, laporan | FR-04, FR-05, FR-22, FR-27 sampai FR-29 |
| K-07 Antarmuka dan akses | Login, landing, dashboard, pengaturan, popup, onboarding | FR-14, FR-30 sampai FR-34 |

## 3. Input, Proses, Output Utama
| Proses | Input | Proses | Output |
|---|---|---|---|
| Deteksi apply | DOM halaman, rule | Ekstraksi, deteksi sukses, deduplikasi | Lamaran `applied` terenkripsi |
| Pemrosesan email | Email Gmail | Klasifikasi, matching, mesin status | Status baru atau item Review |
| Rule learning | Halaman publik | Sanitasi, antrian, Gemini Flash, validasi | Rule aktif bertanda tangan |
| Skor risiko | Teks lowongan, domain, laporan | Penjumlahan sinyal BR-50 | Level aman, waspada, bahaya |

## 4. Event Sistem
| Event | Pemicu | Penangan |
|---|---|---|
| `job_page_viewed` | Halaman lowongan dimuat | EXT-CSP |
| `apply_succeeded` | Penanda sukses terdeteksi | EXT-BG |
| `email_received` | Email lowongan terlihat di Gmail | EXT-CSG |
| `review_resolved` | Pengguna menjawab Review | EXT-BG |
| `daily_check` | `chrome.alarms` sekali sehari | Ghosted, follow-up, pembaruan rule |
| `rules_updated` | Versi rule baru tersedia | EXT-BG |
| `rule_job_due` | Jadwal worker | API-W |

## 5. Asumsi Tersembunyi yang Sudah Dibuka
1. Logika inti berada di klien karena E2EE (lihat `COMPONENT_MAPPING.md`).
2. Status `ghosted` dan follow-up dihitung di extension, sehingga hanya berjalan saat browser aktif. Pengecekan dijalankan saat browser dibuka jika jadwal terlewat.
3. Gmail hanya terbaca saat dibuka di browser desktop; ini batas produk, bukan bug.
4. Data lamaran tidak bisa dipakai server untuk notifikasi email; semua notifikasi berasal dari browser.

## 6. Kebutuhan Operasional dan Handover
1. Admin memantau laporan salah deteksi dan antrian rule mingguan.
2. Runbook kill switch disiapkan di Fase 14.
3. Health endpoint API tersedia untuk uptime monitor.

## 7. Status Quality Gate Fase 04
Lulus pada 8 Desember 2026. Pemilik proyek menyetujui tiga konsekuensi: logika inti di extension, pengecekan ghosted dan follow-up hanya saat browser aktif, dan notifikasi hanya dari browser.
