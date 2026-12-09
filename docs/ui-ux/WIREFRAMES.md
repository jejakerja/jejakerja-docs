# WIREFRAMES

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 06

## 1. Mockup Brand Kit versi 1.1
Seluruh layar di bawah tersedia sebagai PNG di `jejakerja-brand-kit/v1.1/png/` dengan sumber HTML yang bisa diedit di `jejakerja-brand-kit/v1.1/source/kit-v1.1.html`.

| Layar | File | Status |
|---|---|---|
| Sistem warna | `color-palette.png` | Diperbarui dari 1.0: token aksesibilitas, mist-600, status Indonesia, level risiko |
| Badge status dan risiko | `status-badges.png` | Diperbarui dari 1.0: 7 status, 3 level risiko |
| Dashboard ringkasan | `ui-dashboard.png` | Diperbarui dari 1.0: menu baru, 6 kolom kanban termasuk Ditolak |
| Popup extension | `ui-extension-popup.png` | Diperbarui dari 1.0: status halaman saat ini dan badge risiko |
| Onboarding (recovery code) | `ui-onboarding.png` | Baru |
| Detail lamaran | `ui-lamaran-detail.png` | Baru |
| Perlu dicek | `ui-perlu-dicek.png` | Baru |
| Layar kunci | `ui-layar-kunci.png` | Baru |
| Backfill | `ui-backfill.png` | Baru |
| Pengaturan | `ui-pengaturan.png` | Baru |
| Landing bagian bawah | `ui-landing-bawah.png` | Baru |
| Landing hero | `../png/ui-landing-hero.png` (1.0) | Tidak berubah |
| Sistem warna gelap | `color-palette-dark.png` | Baru |
| Dashboard gelap | `ui-dashboard-dark.png` | Baru |
| Popup gelap, bahasa Inggris | `ui-extension-popup-dark-en.png` | Baru |
| Tampilan HP: dashboard, detail, landing | `ui-mobile.png` | Baru |

Pengaturan (`ui-pengaturan.png`) kini berisi bagian Tampilan untuk bahasa dan tema.

Layar yang belum punya mockup (Wawasan, Jadwal, Lowongan berisiko, langkah onboarding lain, panel admin) memakai wireframe teks di bagian 2 dan bisa dibuat dengan Google Stitch atau dengan menambah bagian di file sumber HTML.

## 2. Wireframe Teks
### W-01 Onboarding (5 langkah, tab 640px)
```
[logo]                                     Langkah 1 dari 5
Selamat datang di Jejakerja
Kamu fokus melamar, Jejakerja yang mencatat setiap jejaknya.
- Membaca halaman lowongan saat kamu melamar
- Membaca email dari pengirim lowongan saja
- Data dienkripsi, hanya kamu yang bisa membaca
[Mulai]
```
Langkah berikutnya: Login Google, Buat passphrase (indikator kekuatan), Recovery code (grid 8 kelompok, tombol salin dan unduh, konfirmasi), Gmail dan backfill.

### W-02 Detail Lamaran
```
< Semua lamaran
Frontend Developer                     [Interview]
PT Contoh Teknologi · Glints · dilamar 3 Des 2026
[Buka lowongan] [Ubah status v] [Tulis follow-up] [Tambah ke kalender]
--------------------------------------------------------------
Timeline                         | Info
o Interview, dari email, 7 Des    | Versi CV: cv-frontend-v2.pdf
o Dilamar, dari Glints, 3 Des     | Risiko: Aman
                                  | Catatan: [.............]
```

### W-03 Perlu Dicek
```
Perlu dicek (3)
+----------------------------------------------------------+
| Email dari no-reply@greenhouse.io · Interview · 8 Des     |
| "Undangan interview tahap 2 ..."                          |
| Untuk lamaran yang mana?                                  |
| ( ) QA Engineer, PT Sampel Digital                        |
| ( ) Software Tester, PT Sampel Digital                    |
| [Simpan] [Lamaran baru] [Abaikan]                         |
+----------------------------------------------------------+
```

### W-04 Wawasan
Kartu funnel (Dilamar, Tes, Interview, Ditawari) dengan persentase konversi; tab per platform dan per versi CV; peringatan sampel kecil.

### W-05 Pengaturan
Bagian: Akun, Gmail (toggle dan akun terpilih), Platform dipantau (toggle per platform), Keamanan (ganti passphrase, ingat perangkat), Data (ekspor CSV, ekspor JSON), Zona bahaya (hapus akun).

### W-06 Layar Kunci
Logo, "Masukkan passphrase untuk membuka datamu", input, tombol Buka, link "Pakai recovery code".

### W-07 Popup di Halaman Lowongan
```
[logo] jejakerja                       12 lamaran
Halaman ini: Lowongan Glints
[Waspada] Kontak hanya lewat WhatsApp
          Domain email bukan domain perusahaan
[Laporkan lowongan]
----------------------------------------
Terbaru ...
[Buka dashboard]
```

### W-08 Backfill
Progress bar, teks "Memindai 47 dari 120 email", daftar lamaran yang baru ditemukan, tombol Jeda.

### W-09 Landing Bagian Bawah
Fitur (4 keunggulan), Cara kerja (3 langkah), Keamanan (apa yang dibaca dan tidak), FAQ, Footer (privasi, ketentuan, sanggahan, kontak).
