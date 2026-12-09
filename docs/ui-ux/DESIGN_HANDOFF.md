# DESIGN HANDOFF

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 06

## 1. Sumber Kebenaran
| Hal | Sumber |
|---|---|
| Warna, tipografi, spasi, radius | `UI_DESIGN_SYSTEM.md` (menang jika berbeda dari gambar kit) |
| Navigasi dan rute | `INFORMATION_ARCHITECTURE.md` |
| Alur | `USER_FLOW.md` |
| State layar | `UI_STATE_SPECIFICATION.md` |
| Tampilan visual | `jejakerja-brand-kit/v1.2/stitch/` setelah T-090 selesai, `jejakerja-brand-kit/v1.1/` sebelumnya, 1.0 untuk logo dan ikon |
| Design system untuk Stitch | `jejakerja-brand-kit/stitch/DESIGN.md` (turunan dokumen ini; jika berbeda, dokumen ini yang berlaku) |

## 2. Implementasi Token
1. Token didefinisikan sebagai CSS variables dan diekspor ke konfigurasi Tailwind di `jejakerja-web` dan `jejakerja-extension`.
2. Nilai token disalin ke kedua repo dari satu file sumber (`tokens.json`) yang disimpan di `jejakerja-core` agar tidak berbeda.
3. Tema shadcn/ui memetakan `--primary` ke primary-600, `--ring` ke primary-600, `--muted-foreground` ke mist-600.

## 2a. Bahasa, Tema, dan Responsif
| Hal | Web (Next.js) | Extension (WXT) |
|---|---|---|
| Bahasa | `next-intl`; landing memakai rute `/` dan `/en`, dashboard membaca pengaturan pengguna | i18next dengan katalog yang sama dari `jejakerja-core`; `_locales/id` dan `_locales/en` hanya untuk nama dan deskripsi di manifest dan Chrome Web Store |
| Tema | Tailwind `darkMode: "class"`, `next-themes`, script kecil di `<head>` untuk mencegah kedipan | Kelas `dark` di root popup dan onboarding dari `chrome.storage` sebelum render |
| Token | CSS variables untuk terang dan gelap dari `tokens.json` | Sama |
| Responsif | Breakpoint Tailwind `md` 768, `lg` 1024, `xl` 1440 | Popup tetap 360 px; onboarding mengikuti breakpoint |
| Uji | Playwright: matriks 2 bahasa x 2 tema x 4 lebar untuk halaman utama | Playwright: popup 2 bahasa x 2 tema |

## 3. Komponen Prioritas untuk Sprint
| Urutan | Komponen | Dipakai di |
|---|---|---|
| 1 | Badge status dan risiko | Semua layar |
| 2 | Layar kunci dan onboarding | VS-02 |
| 3 | Popup utama | VS-02, VS-03 |
| 4 | Kanban dan tabel | VS-02 |
| 5 | Perlu dicek | VS-04 |
| 6 | Progress backfill | VS-05 |
| 7 | Landing lengkap | VS-06 |

## 4. Aturan untuk AI Coding Agent
1. Jangan memakai warna di luar token.
2. Jangan memakai teks putih di atas primary-500.
3. Tidak ada teks UI yang ditulis langsung di komponen; semua lewat katalog pesan `id` dan `en`. CI gagal jika ada kunci yang tidak ada di salah satu katalog.
5. Setiap layar wajib dicek di kedua tema dan di lebar 360 px.
4. Setiap layar baru wajib menyertakan state dari `UI_STATE_SPECIFICATION.md`.

## 5. Keputusan yang Sudah Ditetapkan
1. Label status final: Dilamar, Tes, Interview, Ditawari, Ditolak, Tanpa kabar, Dibatalkan (Inggris: Applied, Assessment, Interview, Offer, Rejected, No response, Withdrawn).
3. Dua bahasa, mode gelap, dan responsif masuk scope MVP (CR-06).
2. Warna brand mengikuti brand kit: Jejak Periwinkle. Dokumen discovery sudah disesuaikan.

## 6. Status Quality Gate Fase 06
Lulus pada 9 Desember 2026. Alur utama, layar, state, komponen, aksesibilitas, dua bahasa, mode gelap, dan responsif disetujui pemilik proyek. Mockup acuan: brand kit 1.1.
