# COMPONENT MAPPING

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 04

Singkatan komponen:
- EXT-CSP content script platform; EXT-CSG content script Gmail; EXT-BG background worker; EXT-UI popup, onboarding, opsi
- WEB-L landing; WEB-D dashboard
- API-C API inti; API-W worker antrian
- DB Supabase; RUL repo rules

| FR | Kapabilitas | Komponen utama | Komponen pendukung |
|---|---|---|---|
| FR-01 | Ekstraksi konteks lowongan | EXT-CSP | RUL |
| FR-02 | Deteksi sukses apply | EXT-CSP | EXT-BG, RUL |
| FR-03 | Simpan manual | EXT-UI | EXT-BG |
| FR-04 | Kill switch | RUL | EXT-BG |
| FR-05 | Muat dan verifikasi rule | EXT-BG | RUL |
| FR-06 | Baca email | EXT-CSG | EXT-BG |
| FR-07 | Backfill | EXT-CSG | EXT-BG, EXT-UI |
| FR-08 | Klasifikasi email | EXT-BG | Gemini Nano |
| FR-09 | Matching | EXT-BG | API-C (alias) |
| FR-10 | Antrian Review | EXT-BG | WEB-D |
| FR-11 | Mesin status | EXT-BG | WEB-D |
| FR-12 | Deduplikasi | EXT-BG | |
| FR-13 | Belajar dari Review | EXT-BG | API-C |
| FR-14 | Login | WEB-D, EXT-UI | DB (Auth) |
| FR-15 | Enkripsi | EXT-BG, WEB-D | DB (kunci terbungkus) |
| FR-16 | Sinkronisasi | EXT-BG, WEB-D | API-C, DB |
| FR-17 | Ekspor | WEB-D | |
| FR-18 | Hapus akun | WEB-D | API-C, DB |
| FR-19 | Versi CV | EXT-CSP | EXT-BG |
| FR-20 | Funnel | WEB-D | |
| FR-21 | Skor risiko | EXT-BG | API-C (RDAP, label laporan) |
| FR-22 | Laporan lowongan palsu | EXT-UI | API-C, DB |
| FR-23 | Ghost job | EXT-BG | EXT-CSP |
| FR-24 | Kalender | WEB-D, EXT-UI | |
| FR-25 | Follow-up | EXT-BG, WEB-D | |
| FR-26 | Reminder | EXT-BG | |
| FR-27 | Rule learning | API-C, API-W | Gemini Flash, RUL |
| FR-28 | Laporan salah deteksi | EXT-UI | API-C, DB |
| FR-29 | Alias perusahaan | API-C | DB |
| FR-30 | Landing | WEB-L | |
| FR-31 | Dashboard | WEB-D | |
| FR-32 | Pengaturan | WEB-D, EXT-UI | EXT-BG |
| FR-33 | Popup | EXT-UI | EXT-BG |
| FR-34 | Onboarding | EXT-UI | WEB-D |

## Catatan Desain Penting
1. Logika bisnis inti (matching, mesin status, deduplikasi) berada di extension karena data hanya terbaca di sisi klien (E2EE). Server Go tidak bisa menjalankan logika ini.
2. Dashboard memerlukan modul yang sama untuk menampilkan dan mengubah status. Modul ini sebaiknya ditulis sekali dalam TypeScript dan dipakai bersama oleh extension dan web. Bentuk pembagiannya (package npm privat atau salinan versi) diputuskan sebagai ADR di Fase 05.
3. API Go menangani hal yang tidak butuh data pengguna dalam bentuk terbaca: auth, ciphertext, laporan, rule, alias, RDAP.
