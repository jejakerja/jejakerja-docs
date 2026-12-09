# UI DESIGN SYSTEM

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 06

Sumber: `jejakerja-brand-kit/` versi 1.0 dan pembaruan versi 1.1 di `jejakerja-brand-kit/v1.1/`. Versi 1.1 menerapkan seluruh penyesuaian di dokumen ini. Jika berbeda, versi 1.1 dan dokumen ini yang berlaku.

## 1. Warna
### Primary, Jejak Periwinkle
| Token | Hex | Pemakaian |
|---|---|---|
| primary-50 | #F3F5FF | Latar lembut |
| primary-100 | #E6EBFF | Latar terpilih, badge |
| primary-200 | #CBD5FF | Border fokus lembut |
| primary-300 | #A9B9FD | Dekorasi saja, bukan teks |
| primary-400 | #8199FA | Dekorasi |
| primary-500 | #6383F5 | Warna brand: logo, ikon, ilustrasi, teks besar |
| primary-600 | #4B66D9 | Aksi: tombol, link, fokus |
| primary-900 | #232F66 | Teks di atas latar primary muda |

### Neutral, Mist
| Token | Hex | Pemakaian |
|---|---|---|
| mist-0 | #FFFFFF | Permukaan |
| mist-50 | #F7F8FC | Latar halaman |
| mist-100 | #EEF0F7 | Latar kartu sekunder |
| mist-200 | #DDE1EE | Garis dan border |
| mist-500 | #6B7392 | Teks sekunder di atas putih |
| mist-600 | #5F6786 | Teks sekunder di atas mist-50 dan mist-100 (token baru, lihat bagian 5) |
| mist-700 | #3E4560 | Teks isi sekunder |
| mist-900 | #1F2437 | Teks utama |
| night | #161B33 | Latar gelap |

Aturan 60-30-10: 60% latar putih atau Mist, 30% teks dan garis Mist, 10% periwinkle untuk brand dan aksi.

## 2. Status Lamaran
| Status sistem | Label Indonesia | Label Inggris | Latar | Teks |
|---|---|---|---|---|
| `applied` | Dilamar | Applied | #EEF0F7 | #3E4560 |
| `assessment` | Tes | Assessment | #E6EBFF | #3B50B0 |
| `interview` | Interview | Interview | #F1EAFE | #7048C4 |
| `offer` | Ditawari | Offer | #E3F6EC | #27704C (disesuaikan dari #2E7D55) |
| `rejected` | Ditolak | Rejected | #FDE8EA | #A0424D (disesuaikan dari #B4434F) |
| `ghosted` | Tanpa kabar | No response | #FDF3DF | #8C5C0E (disesuaikan dari #A06A12) |
| `withdrawn` | Dibatalkan | Withdrawn | #FFFFFF, border #DDE1EE | #5F6786 |

Pemetaan dari kit 1.0: badge "Review" menjadi status `assessment` (Tes), karena "Review" di sistem adalah antrian; badge "No response" menjadi `ghosted` (Tanpa kabar); status `withdrawn` (Dibatalkan) ditambahkan. Semua label berbahasa Indonesia sesuai NFR-19. Tampilan final ada di `v1.1/png/color-palette.png` dan `v1.1/png/status-badges.png`.

## 3. Level Risiko Lowongan
| Level | Label | Latar | Teks | Ikon |
|---|---|---|---|---|
| aman | Aman / Safe | #E3F6EC | #27704C | Perisai centang |
| waspada | Waspada / Caution | #FDF3DF | #8C5C0E | Segitiga peringatan |
| bahaya | Bahaya / Danger | #FDE8EA | #A0424D | Perisai silang |
Level tidak boleh dibedakan hanya dengan warna; selalu disertai label dan ikon.

## 4. Tipografi
| Peran | Font | Ukuran | Berat |
|---|---|---|---|
| Display | Lexend | 48px | 600 |
| H1 | Lexend | 32px | 600 |
| H2 | Lexend | 24px | 600 |
| H3 | Lexend | 20px | 600 (tambahan) |
| Body | Figtree | 17px web, 14px popup | 400 |
| Label dan tombol | Figtree | 15px web, 13px popup | 600 |
| Caption | Figtree | 13px web, 12px popup | 400 sampai 500 |
Font di-host sendiri (bukan dari CDN pihak ketiga) agar extension tidak memuat resource eksternal.

## 5. Penyesuaian Aksesibilitas dari Kit
Hasil pengecekan rasio kontras WCAG 2.1 (minimal 4,5:1 untuk teks normal):
| Pasangan di kit | Rasio | Status | Tindakan |
|---|---|---|---|
| Teks putih di primary-500 | 3,45 | Gagal untuk teks normal | Tombol memakai primary-600 (5,00) |
| Teks primary-500 di putih | 3,45 | Gagal | Link memakai primary-600 |
| mist-500 di mist-50 | 4,40 | Gagal | Pakai mist-600 (5,25) |
| Badge Offer | 4,46 | Gagal | Teks #27704C (5,32) |
| Badge No response | 4,18 | Gagal | Teks #8C5C0E (5,22) |
| Badge Applied, Review, Interview, Rejected | 4,64 sampai 8,29 | Lulus | Rejected tetap digelapkan ke #A0424D untuk margin di ukuran kecil |
| Teks utama mist-900 di putih | 15,38 | Lulus | Tidak ada |

## 6. Spasi, Radius, Bayangan
| Token | Nilai |
|---|---|
| Skala spasi | 4, 8, 12, 16, 24, 32, 48, 64 px |
| Radius kecil (badge, input) | 8px |
| Radius sedang (kartu, tombol) | 12px |
| Radius besar (panel, ikon aplikasi) | 20px |
| Bayangan kartu | 0 1px 2px rgba(31,36,55,0.06), 0 4px 12px rgba(31,36,55,0.04) |

## 7. Komponen
Berbasis shadcn/ui dengan tema di atas: Button (primary, secondary, ghost, destructive), Input, Select, Dialog, Sheet, Tabs, Table, Badge (status dan risiko), Card statistik, Kartu kanban, Toast, Tooltip, Progress (backfill), Empty state, Skeleton.

## 8. Aset
| Aset | Lokasi kit | Pemakaian |
|---|---|---|
| Ikon 16, 32, 48, 128 | `png/icon-*.png` | Manifest extension |
| Ikon 512 | `png/icon-512.png` | Chrome Web Store |
| Promo tile | `png/store-promo-tile.png` | Chrome Web Store |
| Logo utama, gelap, lembut, bertumpuk | `svg/logo-*.svg` | Web dan materi |
| Wordmark | `svg/wordmark.svg` | Header |
Ukuran promo tile harus dicek terhadap ketentuan Chrome Web Store saat publikasi.

## 9. Bahasa (FR-35)
1. Dua katalog pesan: `id` (default) dan `en`, disimpan di `jejakerja-core/i18n/` dan dipakai bersama oleh extension dan web.
2. Default mengikuti bahasa browser; selain Indonesia dan Inggris jatuh ke Indonesia.
3. Pilihan pengguna disimpan di item `settings` (terenkripsi, tersinkron) dan cache lokal agar tampilan awal tidak menunggu sinkronisasi.
4. Format tanggal, angka, dan waktu relatif memakai `Intl` sesuai bahasa (contoh: "3 Des 2026" dan "Dec 3, 2026").
5. Panjang teks bahasa Inggris dan Indonesia berbeda; komponen tidak boleh bergantung pada lebar teks tetap.
6. Rule klasifikasi email tetap dwibahasa, tidak bergantung pada bahasa antarmuka.

## 10. Mode Gelap (FR-36)
| Token | Terang | Gelap |
|---|---|---|
| bg | #F7F8FC | #121629 |
| surface | #FFFFFF | #1A1F38 |
| surface-2 (kolom, latar sekunder) | #EEF0F7 | #161B33 |
| border | #DDE1EE | #2E3556 |
| text | #1F2437 | #E8EBF7 |
| text-2 | #5F6786 | #A3AAC6 |
| action (tombol, link, fokus) | #4B66D9, teks putih | #8199FA, teks #121629 |
| selected (menu aktif) | #E6EBFF, teks #232F66 | #26305E, teks #C9D3FF |

Status gelap:
| Status | Latar | Teks | Rasio |
|---|---|---|---|
| applied | #2A3150 | #C9CEE3 | 8,12 |
| assessment | #26305E | #B7C4FF | 7,41 |
| interview | #33285A | #D2BDFB | 7,80 |
| offer, aman | #163B2C | #8FE0B5 | 7,96 |
| rejected, bahaya | #43202A | #F5A3AC | 7,25 |
| ghosted, waspada | #3D2E14 | #F2C879 | 8,32 |
| withdrawn | #1A1F38, border #2E3556 | #A3AAC6 | 7,03 |

Rasio teks utama dan sekunder: 15,06 dan 7,78 di latar halaman; tombol 6,71; link 6,07. Logo dan ikon tidak berubah di mode gelap (ikon periwinkle tetap terbaca di latar gelap).

## 11. Responsif
| Breakpoint | Lebar | Dashboard | Landing |
|---|---|---|---|
| sm | kurang dari 768 px | Bottom navigation 5 item (Ringkasan, Lamaran, Perlu dicek, Wawasan, Lainnya); statistik 2 kolom; kanban diganti daftar dengan chip filter status; tabel menjadi kartu; aksi detail ditumpuk | Satu kolom, CTA lebar penuh, menu hamburger, info bahwa extension dipasang dari Chrome desktop |
| md | 768 sampai 1023 px | Sidebar ringkas (ikon) yang bisa dibuka; statistik 2 kolom; kanban digeser horizontal | Dua kolom pada bagian fitur |
| lg | 1024 sampai 1439 px | Sidebar penuh; statistik 4 kolom; kanban digeser jika kolom tidak muat | Tata letak penuh |
| xl | 1440 px ke atas | Tata letak acuan mockup | Tata letak acuan mockup |

Popup extension memakai lebar tetap 360 px dan tinggi maksimal 600 px sesuai batas popup Chrome; isi panjang di-scroll di dalam popup. Halaman onboarding mengikuti breakpoint web.
