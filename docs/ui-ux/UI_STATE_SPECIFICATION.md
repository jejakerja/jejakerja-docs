# UI STATE SPECIFICATION

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 06

Setiap layar wajib mendefinisikan state berikut, dalam kedua bahasa dan kedua tema. Teks di bawah adalah versi Indonesia; versi Inggris ada di katalog pesan.

| Layar | Loading | Empty | Error | Success atau lainnya |
|---|---|---|---|---|
| Dashboard ringkasan | Skeleton kartu dan kanban | "Belum ada lamaran. Lamar seperti biasa, Jejakerja akan mencatatnya." + tombol Mulai backfill | "Data belum bisa dimuat." + Coba lagi | Data tampil |
| Semua lamaran | Skeleton baris tabel | Sama seperti di atas | Sama | Hasil filter kosong: "Tidak ada lamaran yang cocok dengan filter." |
| Detail lamaran | Skeleton | Tidak relevan | "Lamaran tidak ditemukan." | Item rusak: "Data lamaran ini tidak bisa dibuka." |
| Perlu dicek | Skeleton | "Semua sudah beres. Tidak ada yang perlu dicek." | Sama | Item selesai hilang dengan toast |
| Wawasan | Skeleton | "Butuh minimal 5 lamaran untuk menampilkan wawasan." | Sama | Peringatan sampel kecil (BR-64) |
| Jadwal | Skeleton | "Belum ada jadwal interview." | Sama | Data tampil |
| Pengaturan | Skeleton | Tidak relevan | Gagal simpan: toast error | Tersimpan: toast sukses |
| Layar kunci | Tombol loading saat Argon2id berjalan | Tidak relevan | "Passphrase salah." (tanpa info tambahan) | Diarahkan ke halaman tujuan |
| Popup | Skeleton singkat | Belum login: tombol Masuk; terkunci: input passphrase | Offline: "Kamu sedang offline. Data akan tersinkron nanti." | Kill switch: "Deteksi otomatis untuk platform ini sedang dimatikan. Gunakan Simpan lamaran." |
| Backfill | Progress | Tidak ada email lowongan: "Tidak ditemukan email lowongan 6 bulan terakhir." | Gmail berubah: "Pemindaian terhenti. Progresmu tersimpan." + Coba lagi | Ringkasan hasil |
| Onboarding | Tombol loading | Tidak relevan | Login gagal: pesan + Coba lagi | Langkah berikutnya |
| Laporkan lowongan | Tombol loading | Tidak relevan | Akun kurang dari 7 hari: "Kamu bisa melapor mulai tanggal X." | "Terima kasih, laporanmu tercatat." |
| Admin | Skeleton | "Tidak ada item." | Sama | Keputusan tersimpan |

## State Lintas Layar
| State | Perilaku |
|---|---|
| Sesi berakhir | Dialog login ulang, data lokal tetap |
| Kunci belum dibuka | Arahkan ke layar kunci |
| Sinkronisasi tertunda | Indikator kecil "Menyinkronkan" di header |
| Konflik | Toast "Data diperbarui dari perangkat lain" |
| Ganti bahasa | Teks berganti tanpa reload penuh; posisi scroll dan filter tetap |
| Ganti tema | Berganti langsung; tema awal dibaca sebelum render pertama agar tidak berkedip |
| Kunci pesan hilang | Tampilkan teks bahasa Indonesia sebagai fallback dan catat ke Sentry |
