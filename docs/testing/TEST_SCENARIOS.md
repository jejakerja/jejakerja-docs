# TEST SCENARIOS

Versi 0.1 (draf) | 9 Desember 2026 | Pemilik: Rommy | Fase 10

| ID | Skenario | CUJ atau area | Requirement | Test case terkait |
|---|---|---|---|---|
| TS-01 | Pengguna baru menyelesaikan onboarding lengkap | CUJ-01 | FR-14, FR-15, FR-34 | AC-14.x, AC-15.x, AC-34.x |
| TS-02 | Pengguna menolak pembacaan Gmail saat onboarding | CUJ-01 | FR-32 | AC-32.1 |
| TS-03 | Melamar di Glints, lamaran tercatat dan tampil di dashboard | CUJ-02 | FR-01, FR-02, FR-16 | AC-02.x, AC-16.1 |
| TS-04 | Ulangi TS-03 untuk JobStreet, Dealls, LinkedIn | CUJ-02 | FR-01, FR-02 | AC-02.x |
| TS-05 | Simpan manual dari situs perusahaan | CUJ-02 | FR-03 | AC-03.1 |
| TS-06 | Platform terkena kill switch | CUJ-02 | FR-04 | AC-04.1 |
| TS-07 | Email konfirmasi, tes, interview, offer, rejection memperbarui status | CUJ-03 | FR-06, FR-08, FR-09, FR-11 | AC-06.x sampai AC-11.x |
| TS-08 | Email ambigu masuk Perlu dicek lalu diselesaikan | CUJ-03 | FR-10, FR-13 | AC-10.1, AC-13.1 |
| TS-09 | Lamaran tanpa kabar 30 hari menjadi Tanpa kabar | CUJ-03 | FR-11 | AC-11.1 |
| TS-10 | Backfill 100 email selesai dan bisa dilanjutkan | CUJ-04 | FR-07 | AC-07.x |
| TS-11 | Membuka dashboard di perangkat kedua | CUJ-05 | FR-15, FR-16 | AC-15.x, AC-16.1 |
| TS-12 | Pemulihan dengan recovery code | CUJ-06 | FR-15 | AC-15.2 |
| TS-13 | Ekspor CSV dan JSON | CUJ-07 | FR-17 | AC-17.1 |
| TS-14 | Hapus akun | CUJ-07 | FR-18 | AC-18.1 |
| TS-15 | Lowongan dengan permintaan uang diberi level Bahaya | Keamanan pelamar | FR-21 | AC-21.1 |
| TS-16 | Laporan lowongan palsu dari 3 akun berbeda | Keamanan pelamar | FR-22 | AC-22.x |
| TS-17 | Indikator ghost job | Wawasan | FR-23 | AC-23.1 |
| TS-18 | Versi CV dan funnel | Wawasan | FR-19, FR-20 | AC-19.1, AC-20.1 |
| TS-19 | Tambah interview ke kalender dan tulis follow-up | Asisten | FR-24, FR-25 | AC-24.1, AC-25.1 |
| TS-20 | Halaman tak dikenal menghasilkan kandidat rule yang belum aktif | Rule | FR-27 | AC-27.x |
| TS-21 | Ganti bahasa dan tema, muat ulang tanpa kedipan | Tampilan | FR-35, FR-36 | AC-35.x, AC-36.x |
| TS-22 | Dashboard dan landing di 360 px | Responsif | NFR-28 | AC-R.x |
| TS-23 | Pengguna A tidak bisa mengakses data pengguna B | Keamanan | NFR-09 | TC-N15 |
| TS-24 | Prompt injection pada halaman lowongan | Keamanan | NFR-14, BR-40 | TC-N13 |
| TS-25 | Rule palsu ditolak | Keamanan | NFR-11 | TC-N17 |
| TS-26 | Extension tidak menambah lalu lintas ke platform | Pasif | NFR-17 | Uji perbandingan jaringan |
| TS-27 | Offline lalu online, data tersinkron tanpa duplikat | Keandalan | NFR-22 | TC-N05 |
