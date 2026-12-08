# USE CASE SPECIFICATION

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 03

Aktor: Pengguna, Admin, Sistem (extension dan backend), Layanan eksternal (Gmail web, Supabase, Gemini).

## UC-01 Onboarding
- Aktor: Pengguna
- FR: FR-14, FR-15, FR-32, FR-34
- Precondition: extension terpasang.
- Alur utama: BP-01 langkah 1 sampai 7.
- Alur alternatif: pengguna menolak Gmail; sistem tetap berjalan dengan deteksi apply dan simpan manual.
- Exception: login gagal, sistem menampilkan pesan dan tombol ulang; pengguna menutup onboarding sebelum recovery code dikonfirmasi, onboarding dilanjutkan saat extension dibuka lagi.
- Postcondition: akun dan kunci aktif.

## UC-02 Mencatat Lamaran Otomatis
- Aktor: Pengguna, Sistem
- FR: FR-01, FR-02, FR-12, FR-19, FR-21
- Precondition: login, platform tidak terkena kill switch.
- Alur utama: BP-02.
- Alur alternatif: penanda sukses tidak muncul, tidak ada lamaran yang dibuat; pengguna bisa memakai UC-03.
- Exception: rule gagal dimuat, extension memakai rule terakhir yang valid.
- Postcondition: lamaran `applied` tersimpan terenkripsi.

## UC-03 Menyimpan Lamaran Manual
- Aktor: Pengguna
- FR: FR-03
- Alur utama: BP-03.
- Postcondition: lamaran tersimpan.

## UC-04 Memproses Email
- Aktor: Sistem
- FR: FR-06, FR-08, FR-09, FR-11
- Precondition: pembacaan Gmail aktif, Gmail web terbuka.
- Alur utama: BP-04.
- Alur alternatif: klasifikasi tidak yakin, email masuk Review.
- Exception: akun Gmail yang terbuka berbeda dari akun yang dipilih pengguna, sistem menanyakan konfirmasi sebelum membaca.
- Postcondition: status lamaran diperbarui atau item Review dibuat.

## UC-05 Backfill
- Aktor: Pengguna, Sistem
- FR: FR-07
- Alur utama: BP-05.
- Exception: Gmail membatasi akses atau halaman berubah, backfill berhenti dengan pesan dan checkpoint tersimpan.

## UC-06 Menyelesaikan Review
- Aktor: Pengguna
- FR: FR-10, FR-13
- Alur utama: BP-06.

## UC-07 Melihat Dashboard dan Funnel
- Aktor: Pengguna
- FR: FR-20, FR-31
- Precondition: login dan kunci terbuka.
- Alur utama: data diunduh, didekripsi di browser, ditampilkan.
- Exception: kunci tidak tersedia, pengguna diminta passkey atau recovery code.

## UC-08 Melaporkan Lowongan Palsu
- Aktor: Pengguna, Admin
- FR: FR-22
- Alur utama: BP-08.

## UC-09 Follow-up dan Kalender
- Aktor: Pengguna, Sistem
- FR: FR-24, FR-25, FR-26
- Alur utama: BP-09.

## UC-10 Ekspor dan Hapus Akun
- Aktor: Pengguna
- FR: FR-17, FR-18
- Alur utama: BP-10.
- Postcondition hapus: tidak ada data pengguna tersisa di server.

## UC-11 Rule Learning
- Aktor: Sistem, Admin
- FR: FR-27, FR-29
- Alur utama: BP-07.

## UC-12 Melaporkan Salah Deteksi
- Aktor: Pengguna
- FR: FR-28

## UC-13 Mengelola Kill Switch
- Aktor: Admin
- FR: FR-04, FR-05
- Alur utama: admin mengubah status platform di repo rules lewat Pull Request; config bertanda tangan dipublikasikan.
