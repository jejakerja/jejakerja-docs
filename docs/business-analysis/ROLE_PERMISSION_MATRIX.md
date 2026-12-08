# ROLE PERMISSION MATRIX

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 03

## Peran
| Peran | Deskripsi |
|---|---|
| Guest | Pengunjung landing page tanpa login |
| User | Pengguna terdaftar |
| Admin | Pemilik proyek; mengelola rule, laporan, dan kill switch |
| System | Proses otomatis (extension, worker antrian) |

## Matriks
| Aksi | Guest | User | Admin | System |
|---|---|---|---|---|
| Melihat landing, privacy policy, ToS | Ya | Ya | Ya | Tidak |
| Login | Ya | Ya | Ya | Tidak |
| Membaca dan mengubah lamaran milik sendiri | Tidak | Ya | Hanya miliknya sendiri | Ya, hanya di perangkat pengguna |
| Membaca lamaran pengguna lain | Tidak | Tidak | Tidak (data terenkripsi) | Tidak |
| Ekspor dan hapus data sendiri | Tidak | Ya | Ya | Tidak |
| Melaporkan salah deteksi | Tidak | Ya | Ya | Tidak |
| Melaporkan lowongan palsu | Tidak | Ya | Ya | Tidak |
| Mengajukan sanggahan lowongan | Ya, lewat kontak | Ya | Tidak relevan | Tidak |
| Mengirim halaman publik untuk rule learning | Tidak | Ya | Ya | Ya |
| Membuat kandidat rule | Tidak | Tidak | Ya | Ya (worker AI) |
| Mengaktifkan rule | Tidak | Tidak | Ya | Ya, jika memenuhi BR-40 |
| Mengubah kill switch | Tidak | Tidak | Ya | Tidak |
| Memvalidasi laporan lowongan palsu | Tidak | Tidak | Ya | Tidak |
| Mengedit tabel alias perusahaan | Tidak | Mengusulkan | Ya | Ya, dari pilihan Review |
| Mengakses production | Tidak | Tidak | Ya, lewat pipeline | Tidak |

## Segregation of Duties
Proyek dikerjakan perorangan sehingga pemisahan tugas penuh tidak memungkinkan. Kompensasi:
1. Perubahan rule dan kill switch wajib lewat Pull Request dan CI.
2. Deploy production memerlukan approval manual di GitHub Environments.
3. Admin tidak punya akses ke isi data pengguna karena E2EE.
4. Akun admin aplikasi terpisah dari akun pengguna biasa milik pemilik proyek.
