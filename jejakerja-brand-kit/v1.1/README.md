# Jejakerja Brand Kit 1.1

Pembaruan dari kit 1.0 (9 Desember 2026). Logo, ikon, dan promo tile tetap memakai file versi 1.0 di folder induk.

## Perubahan
1. Token warna lulus WCAG 2.1 AA: tombol dan link memakai primary-600, token baru mist-600, teks badge Ditawari, Ditolak, dan Tanpa kabar digelapkan.
2. Status memakai label Indonesia dan dipetakan ke status sistem: Dilamar, Tes, Interview, Ditawari, Ditolak, Tanpa kabar, Dibatalkan.
3. Level risiko lowongan: Aman, Waspada, Bahaya.
4. Menu dashboard: Ringkasan, Semua lamaran, Perlu dicek, Wawasan, Jadwal, Lowongan berisiko, Pengaturan.
5. Mockup baru: onboarding, detail lamaran, Perlu dicek, layar kunci, backfill, pengaturan, landing bagian bawah.
6. Mode gelap: palet gelap, dashboard gelap, popup gelap.
7. Dua bahasa: popup versi English sebagai contoh; pengaturan Tampilan untuk bahasa dan tema.
8. Responsif: mockup HP untuk dashboard, detail lamaran, dan landing.

## Isi
- `png/`: hasil render, resolusi 2x
- `source/kit-v1.1.html`: sumber semua mockup, bisa dibuka langsung di browser dan diedit
- `source/*.woff2`: font Lexend dan Figtree (SIL Open Font License)
- `source/shot.py`: script render ulang PNG (`pip install playwright`, `playwright install chromium`, lalu `python shot.py` dari folder source)

Detail token ada di `docs/ui-ux/UI_DESIGN_SYSTEM.md`.
