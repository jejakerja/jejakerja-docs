# BUSINESS PROCESS ANALYSIS

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 03

## BP-01 Onboarding
1. Pengguna install extension dari Chrome Web Store.
2. Halaman onboarding terbuka otomatis.
3. Login Google.
4. Membuat kunci enkripsi: passkey atau passphrase.
5. Sistem menampilkan recovery code; pengguna wajib mengonfirmasi sudah menyimpannya.
6. Pengguna memilih mengaktifkan pembacaan Gmail atau tidak.
7. Jika aktif, sistem menawarkan backfill.
Keluaran: akun aktif, kunci siap, preferensi tersimpan.

## BP-02 Pencatatan Lamaran Otomatis
1. Pengguna membuka halaman detail lowongan di platform yang didukung.
2. Extension menyimpan konteks lowongan dan menghitung skor risiko.
3. Pengguna mengisi form apply; jika memilih file CV, hash dihitung lokal.
4. Penanda sukses apply muncul.
5. Extension membuat lamaran berstatus `applied`, mengecek duplikat, mengenkripsi, lalu menyinkronkan.

## BP-03 Pencatatan Manual
1. Pengguna membuka popup di halaman yang tidak dikenali.
2. Menekan "Simpan lamaran"; form terisi dari halaman.
3. Pengguna mengoreksi lalu menyimpan.
4. Secara opsional, halaman publik dikirim ke server untuk rule learning (BP-07).

## BP-04 Pemrosesan Email
1. Gmail web dibuka dan pembacaan aktif.
2. Extension mengambil email dari pengirim terkait lowongan.
3. Klasifikasi jenis email.
4. Matching ke lamaran sesuai BR-10 sampai BR-16.
5. Pembaruan status sesuai mesin status BR-20 sampai BR-24, atau masuk antrian Review.

## BP-05 Backfill
1. Pengguna memulai backfill.
2. Extension menjalankan pencarian Gmail dengan rentang 6 bulan.
3. Thread dibuka satu per satu dengan jeda acak.
4. Setiap email diproses seperti BP-04, diurutkan dari yang paling lama.
5. Checkpoint disimpan; proses bisa dilanjutkan.

## BP-06 Review
1. Pengguna membuka antrian Review di dashboard.
2. Memilih lamaran yang benar, membuat lamaran baru, atau mengabaikan email.
3. Sistem menyimpan pilihan sebagai pemetaan thread dan alias.

## BP-07 Rule Learning
1. Extension mengirim URL, judul, dan teks halaman lowongan publik yang sudah dibersihkan.
2. Server memeriksa apakah pola sudah punya rule.
3. Jika belum, request masuk antrian dan diproses Gemini Flash.
4. Hasil disimpan sebagai kandidat rule.
5. Kandidat aktif setelah validasi (BR-40).
6. Rule aktif didistribusikan lewat config bertanda tangan.

## BP-08 Laporan Lowongan Palsu
1. Pengguna menekan "Laporkan lowongan" dan melampirkan bukti.
2. Server mencatat laporan per akun.
3. Setelah ambang tercapai atau direview admin, lowongan diberi label.
4. Perusahaan dapat mengajukan sanggahan lewat kontak di landing page; admin meninjau.

## BP-09 Follow-up dan Reminder
1. Pengecekan harian di extension.
2. Lamaran 14 hari tanpa kabar memicu saran follow-up.
3. Pengguna menekan tombol; Gmail compose terbuka dengan draf.
4. Pengguna sendiri yang mengirim.

## BP-10 Ekspor dan Hapus Akun
1. Ekspor: data didekripsi di browser, lalu diunduh sebagai CSV dan JSON.
2. Hapus: pengguna mengonfirmasi, server menghapus seluruh data pengguna, sesi diakhiri, data lokal extension dihapus.

## BP-11 Operasional Admin
1. Memantau laporan salah deteksi.
2. Memvalidasi kandidat rule dan laporan lowongan palsu.
3. Menggunakan kill switch saat deteksi platform rusak.
