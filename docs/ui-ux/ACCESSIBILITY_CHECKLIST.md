# ACCESSIBILITY CHECKLIST

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 06

Target: WCAG 2.1 level AA (NFR-20). Kolom status diisi saat Fase 10.

| ID | Kriteria | Penerapan | Status |
|---|---|---|---|
| A-01 | Kontras teks minimal 4,5:1, teks besar 3:1 | Token di UI_DESIGN_SYSTEM bagian 5 | TBD |
| A-02 | Informasi tidak hanya lewat warna | Badge status dan risiko selalu berisi teks, risiko memakai ikon | TBD |
| A-03 | Semua fungsi bisa dipakai dengan keyboard | Tab order logis, kanban punya alternatif ubah status lewat menu | TBD |
| A-04 | Fokus terlihat | Ring fokus primary-600 2px | TBD |
| A-05 | Label form eksplisit | Setiap input punya label terlihat | TBD |
| A-06 | Pesan error terhubung ke field | `aria-describedby` | TBD |
| A-07 | Struktur heading benar | Satu H1 per halaman | TBD |
| A-08 | Elemen dinamis diumumkan | Toast dan progress memakai `aria-live` | TBD |
| A-09 | Target sentuh minimal 24x24 px | Tombol dan badge interaktif | TBD |
| A-10 | Teks bisa diperbesar sampai 200% tanpa kehilangan fungsi | Layout responsif | TBD |
| A-11 | Gerakan bisa dikurangi | Hormati `prefers-reduced-motion` | TBD |
| A-12 | Bahasa halaman ditandai | `lang="id"` atau `lang="en"` sesuai pilihan, `hreflang` di landing | TBD |
| A-13 | Gambar bermakna punya teks alternatif | Logo dan ilustrasi | TBD |
| A-14 | Recovery code bisa dibaca screen reader | Dibaca per kelompok, tombol salin | TBD |
| A-15 | Kontras lulus di mode gelap | Token bagian 10 UI_DESIGN_SYSTEM | TBD |
| A-16 | Tidak ada scroll horizontal halaman di 360 px | Breakpoint bagian 11 UI_DESIGN_SYSTEM | TBD |
| A-17 | Pilihan tema menghormati `prefers-color-scheme` | Tema Sistem | TBD |

Alat uji: axe DevTools, Lighthouse, navigasi keyboard manual, NVDA di Windows.
