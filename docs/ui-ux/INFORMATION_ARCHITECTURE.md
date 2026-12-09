# INFORMATION ARCHITECTURE

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 06

## 1. Landing (publik)
Rute bahasa Indonesia tanpa prefiks; bahasa Inggris memakai prefiks `/en` (contoh `/en/privacy`). Dashboard tidak memakai prefiks bahasa karena bahasa diambil dari pengaturan pengguna.

| Rute | Isi | FR |
|---|---|---|
| `/` | Hero, fitur, cara kerja, keamanan, FAQ, CTA pasang | FR-30 |
| `/privasi` | Privacy policy | FR-30 |
| `/ketentuan` | Terms of service | FR-30 |
| `/sanggahan` | Form sanggahan perusahaan | FR-22 |

## 2. Dashboard (login dan kunci terbuka)
Navigasi di kit 1.0: Dashboard, Semua lamaran, Kalender, Versi CV, Lowongan mencurigakan, Pengaturan. Navigasi final (diterapkan di kit 1.1):
| Rute | Menu | Isi | FR | Perubahan dari kit |
|---|---|---|---|---|
| `/app` | Ringkasan | Kartu statistik, kanban, aktivitas terbaru | FR-31 | Tetap |
| `/app/lamaran` | Semua lamaran | Tabel dengan filter dan pencarian | FR-31 | Tetap |
| `/app/lamaran/[id]` | (detail) | Data, timeline, email terkait, versi CV, risiko, aksi | FR-11, FR-24, FR-25 | Belum ada di kit |
| `/app/perlu-dicek` | Perlu dicek | Antrian Review dengan jumlah di badge menu | FR-10 | Menu baru |
| `/app/wawasan` | Wawasan | Funnel per platform dan per versi CV | FR-19, FR-20 | Menggantikan "Versi CV" dan menggabungkan funnel |
| `/app/jadwal` | Jadwal | Daftar interview mendatang dengan tombol tambah ke Google Calendar | FR-24 | Menggantikan "Kalender"; bukan kalender penuh karena di luar scope |
| `/app/lowongan-berisiko` | Lowongan berisiko | Lowongan dengan level waspada atau bahaya, laporan milik pengguna | FR-21, FR-22, FR-23 | Ganti nama dari "Lowongan mencurigakan" |
| `/app/pengaturan` | Pengaturan | Akun, Tampilan (bahasa dan tema), Gmail, platform, keamanan kunci, ekspor, hapus akun | FR-17, FR-18, FR-32, FR-35, FR-36 | Ditambah bagian Tampilan |
| `/app/kunci` | (gerbang) | Masukkan passphrase atau recovery code | FR-15 | Belum ada di kit |

## 3. Extension
| Layar | Isi | FR |
|---|---|---|
| Popup: utama | Statistik singkat, status halaman saat ini, lamaran terbaru, buka dashboard | FR-33 |
| Popup: halaman lowongan | Badge risiko, alasan, tombol laporkan | FR-21, FR-22 |
| Popup: simpan manual | Form terisi dari halaman | FR-03 |
| Popup: terkunci | Masukkan passphrase | FR-15 |
| Popup: laporkan salah deteksi | Form singkat | FR-28 |
| Popup: menu | Ganti bahasa dan tema cepat | FR-35, FR-36 |
| Onboarding (tab) | Selamat datang, login, buat passphrase, recovery code, Gmail, backfill | FR-34, FR-07 |

## 4. Admin
| Rute | Isi |
|---|---|
| `/admin/rule` | Kandidat rule dan keputusan |
| `/admin/laporan` | Laporan lowongan dan sanggahan |
| `/admin/salah-deteksi` | Laporan salah deteksi |

## 5. Navigasi di Layar Kecil
Di bawah 768 px, sidebar diganti bottom navigation: Ringkasan, Lamaran, Perlu dicek, Wawasan, Lainnya. Menu Lainnya berisi Jadwal, Lowongan berisiko, dan Pengaturan.

## 6. Navigasi dan Penamaan
1. Menu utama maksimal 8 item.
2. Badge angka hanya pada "Perlu dicek".
3. Istilah konsisten: "lamaran", "perlu dicek", "tanpa kabar", "lowongan berisiko".
