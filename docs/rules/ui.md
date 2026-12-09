# Konsistensi UI

Acuan: `docs/ui-ux/UI_DESIGN_SYSTEM.md`, `UI_STATE_SPECIFICATION.md`, dan mockup di `jejakerja-brand-kit/` (v1.2/stitch jika sudah ada, selain itu v1.1). Kode hasil Stitch hanya referensi visual, tidak disalin.

## Design System
- Pakai design token dari `@jejakerja/core/tokens` (warna terang dan gelap, spacing, tipografi, radius, shadow, breakpoint). Dilarang hardcode nilai.
- Tombol dan link memakai `action` (primary-600 terang, #8199FA gelap). Dilarang teks putih di atas primary-500.
- Pakai komponen shadcn/ui yang sudah bertema. Komponen baru hanya jika belum ada yang cocok, dibuat reusable di folder komponen bersama.
- Dilarang membuat varian komponen satu kali pakai.

## State
- Komponen interaktif: default, hover, focus, active, disabled, loading.
- Tampilan data: loading, kosong, error, sukses, sebagian.
- Tombol aksi dinonaktifkan saat proses berjalan.

## Pola Perilaku
- Pola yang sama berperilaku sama di semua halaman: posisi aksi utama, konfirmasi aksi berbahaya, toast, navigasi.
- Format tanggal, angka, dan waktu relatif memakai util bersama berbasis `Intl` sesuai bahasa aktif.
- Pesan error satu gaya: apa yang salah + apa yang harus dilakukan.

## Bahasa
- Satu istilah untuk satu konsep: lamaran, perlu dicek, tanpa kabar, lowongan berisiko (Inggris: application, needs review, no response, risky job).
- Tidak ada teks yang ditulis langsung di komponen; semua lewat katalog `id` dan `en`.

## Tema, Aksesibilitas, Responsif
- Setiap layar dicek di tema terang dan gelap.
- Label pada input, kontras WCAG AA, navigasi keyboard, alt pada gambar, `lang` sesuai bahasa.
- Diuji di lebar 360, 768, 1024, dan 1440 px. Popup extension di 360 px.
