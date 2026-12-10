# ACCEPTANCE CRITERIA

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 02

Format Given/When/Then. Setiap AC punya ID `AC-<FR>.<n>`.

## FR-01 dan FR-02: Deteksi apply
- AC-01.1 Given pengguna membuka halaman detail lowongan di platform yang didukung, When halaman selesai dimuat, Then judul, perusahaan, lokasi, dan URL tersimpan sementara di extension.
- AC-02.1 Given konteks lowongan tersimpan, When halaman atau penanda sukses apply muncul, Then lamaran baru berstatus `applied` dibuat dengan tanggal hari itu.
- AC-02.2 Given penanda sukses tidak muncul, When pengguna meninggalkan halaman, Then tidak ada lamaran yang dibuat.
- AC-02.3 Given golden dataset, When CI berjalan, Then precision minimal 95% dan recall minimal 90%.

## FR-03: Simpan manual
- AC-03.1 Given pengguna di halaman mana pun, When menekan "Simpan lamaran" di popup, Then form terisi otomatis dari halaman dan bisa diedit sebelum disimpan.

## FR-04 dan FR-05: Rule remote dan kill switch
- AC-04.1 Given platform dinonaktifkan di config, When extension memuat config, Then deteksi platform itu berhenti dan popup menampilkan tombol manual.
- AC-05.1 Given file rule dengan tanda tangan tidak valid atau gagal validasi schema, When extension memuatnya, Then rule ditolak dan rule terakhir yang valid tetap dipakai.

## FR-06 sampai FR-08: Email
- AC-06.1 Given pembacaan Gmail aktif, When email dari pengirim terkait lowongan tiba dan Gmail web terbuka, Then email diproses dalam 1 menit.
- AC-06.2 Given email bukan dari pengirim terkait lowongan, When diproses, Then isinya tidak dibaca lebih lanjut dan tidak disimpan.
- AC-07.1 Given pengguna menjalankan backfill, When proses berjalan, Then progress ditampilkan dan proses bisa dilanjutkan setelah tab ditutup.
- AC-07.2 Given 100 email lowongan, When backfill berjalan, Then selesai dalam kurang dari 10 menit.
- AC-08.1 Given golden dataset email, When klasifikasi diuji, Then akurasi minimal 90%.
- AC-08.2 Given Gemini Nano tidak tersedia, When rule tidak cocok, Then email masuk antrian Review, bukan gagal diam-diam.

## FR-09 dan FR-10: Matching dan Review
- AC-09.1 Given email dengan thread atau ID lowongan yang sudah terhubung, When diproses, Then terhubung otomatis ke lamaran yang benar.
- AC-09.2 Given skor tertinggi di atas 80 dan selisih dengan kandidat kedua di atas 20, When diproses, Then terhubung otomatis.
- AC-10.1 Given beberapa kandidat dengan skor mirip, When diproses, Then email masuk antrian Review dengan 2 sampai 3 pilihan.

## FR-11: Mesin status
- AC-11.1 Given lamaran `applied` tanpa email lanjutan selama 30 hari, When pengecekan harian berjalan, Then status berubah menjadi `ghosted`.
- AC-11.2 Given email rejection untuk lamaran berstatus `offer`, When diproses, Then status tidak berubah otomatis dan masuk antrian Review.
- AC-11.3 Setiap perubahan status tercatat di timeline beserta sumbernya.

## FR-12 dan FR-13: Deduplikasi dan pembelajaran
- AC-12.1 Given lamaran dari extension dan email dengan perusahaan dan posisi sama dalam rentang 3 hari, When diproses, Then keduanya digabung menjadi satu.
- AC-13.1 Given pengguna memilih lamaran di antrian Review, When email berikutnya di thread yang sama tiba, Then terhubung otomatis tanpa Review.

## FR-14 sampai FR-18: Akun dan data
- AC-14.1 Given pengguna menekan login Google, When berhasil, Then extension dan dashboard memakai sesi akun yang sama.
- AC-15.1 Given data lamaran disimpan, When diperiksa di database, Then hanya ada ciphertext tanpa teks perusahaan atau posisi yang terbaca.
- AC-15.2 Given pengguna kehilangan passkey, When memasukkan recovery code yang benar, Then data bisa didekripsi kembali.
- AC-16.1 Given lamaran dibuat di extension, When dashboard dibuka, Then lamaran muncul dalam 1 menit.
- AC-17.1 Given pengguna menekan ekspor, When selesai, Then file CSV dan JSON berisi seluruh lamaran yang sudah didekripsi terunduh.
- AC-18.1 Given pengguna mengonfirmasi hapus akun, When proses selesai, Then seluruh data pengguna terhapus dari database dan sesi diakhiri.

## FR-19 dan FR-20: Wawasan
- AC-19.1 Given pengguna memilih file CV di form apply, When file dipilih, Then hash dihitung lokal dan file tidak pernah diunggah ke server Jejakerja.
- AC-20.1 Given versi CV dengan kurang dari 15 lamaran, When funnel ditampilkan, Then ada peringatan sampel kecil.

## FR-21 sampai FR-23: Keamanan pelamar
- AC-21.1 Given lowongan meminta transfer biaya, When halaman atau email diproses, Then peringatan level "bahaya" ditampilkan beserta alasannya.
- AC-22.1 Given laporan tanpa bukti, When dikirim, Then laporan ditolak.
- AC-22.2 Given laporan dari akun berbeda belum mencapai ambang, When pengguna lain membuka lowongan itu, Then belum ada peringatan.
- AC-22.3 Label yang ditampilkan berbunyi "dilaporkan oleh X pengguna", bukan "penipuan".
- AC-23.1 Given lowongan tayang lebih dari 60 hari atau sering di-repost, When dibuka, Then ditampilkan indikator kemungkinan ghost job.

## FR-24 sampai FR-26: Asisten
- AC-24.1 Given email interview berisi tanggal dan jam, When ditampilkan, Then tombol kalender membuka Google Calendar dengan data terisi.
- AC-24.2 Given email interview berisi tanggal dan jam, When pengguna memilih unduh `.ics`, Then file `.ics` berisi tanggal, jam, dan judul interview.
- AC-24.3 Given email interview tanpa tanggal atau jam yang jelas, When ditampilkan, Then tombol kalender dan unduhan `.ics` tidak ditampilkan.
- AC-25.1 Given lamaran 14 hari tanpa kabar, When pengguna menekan follow-up, Then Gmail compose terbuka dengan draf terisi dan tidak ada email yang terkirim otomatis.
- AC-26.1 Given reminder aktif, When jadwal tiba, Then notifikasi browser muncul.
- AC-26.2 Given reminder aktif, When satu minggu berakhir, Then ringkasan mingguan muncul sebagai notifikasi browser.

## FR-27 sampai FR-29: Rule dan kontribusi
- AC-27.1 Given halaman lowongan tidak dikenali, When dikirim ke server, Then hanya URL, judul, dan teks halaman publik yang dikirim, tanpa data pribadi.
- AC-27.2 Given kandidat rule dari AI, When belum divalidasi, Then rule tidak aktif untuk pengguna mana pun.
- AC-28.1 Given pengguna melaporkan salah deteksi, When terkirim, Then laporan tercatat dengan versi rule dan platform.
- AC-29.1 Given koreksi alias perusahaan, When diterapkan, Then matching pengguna lain memakai alias tersebut.

## FR-30 sampai FR-34: Antarmuka
- AC-30.1 Landing page memuat tautan privacy policy dan terms of service yang bisa diakses tanpa login.
- AC-31.1 Dashboard menampilkan tabel dan kanban; perpindahan status di kanban tersimpan.
- AC-32.1 Given pembacaan Gmail dimatikan, When Gmail web dibuka, Then extension tidak membaca email apa pun.
- AC-33.1 Popup menampilkan status halaman saat ini dan 5 lamaran terakhir.
- AC-34.1 Onboarding tidak bisa dilewati sebelum kunci enkripsi dan recovery code dibuat.

## FR-35: Bahasa
- AC-35.1 Given browser berbahasa Inggris dan pengguna belum memilih bahasa, When extension atau dashboard dibuka pertama kali, Then antarmuka tampil dalam bahasa Inggris.
- AC-35.2 Given browser berbahasa selain Indonesia dan Inggris, When dibuka pertama kali, Then antarmuka tampil dalam bahasa Indonesia.
- AC-35.3 Given pengguna mengganti bahasa di Pengaturan, When disimpan, Then extension dan dashboard memakai bahasa itu tanpa reload penuh dan pilihan tersinkron antar perangkat.
- AC-35.4 Landing tersedia di `/` (Indonesia) dan `/en` (Inggris) dengan atribut `lang` dan tautan `hreflang` yang benar.
- AC-35.5 Draf follow-up memakai bahasa antarmuka dan bisa diganti sebelum Gmail compose dibuka.
- AC-35.6 Tidak ada kunci pesan yang hilang di kedua bahasa (dicek otomatis di CI).

## FR-36: Tema
- AC-36.1 Given tema Sistem, When perangkat memakai mode gelap, Then extension dan dashboard tampil gelap.
- AC-36.2 Given pengguna memilih Terang atau Gelap, When halaman dimuat ulang, Then tema tetap dan tidak ada kedipan tema lain.
- AC-36.3 Semua pasangan teks dan latar di kedua tema lulus kontras WCAG AA.

## NFR-28: Responsif
- AC-R.1 Given lebar layar 360 px, When dashboard dibuka, Then navigasi pindah ke bottom navigation, kartu statistik menjadi 2 kolom, kanban diganti daftar dengan filter status, dan tidak ada scroll horizontal pada halaman.
- AC-R.2 Given lebar layar 768 sampai 1023 px, When dashboard dibuka, Then sidebar bisa diciutkan dan kanban bisa digeser horizontal.
- AC-R.3 Tabel Semua lamaran berubah menjadi daftar kartu di bawah 768 px.
- AC-R.4 Landing di HP menampilkan informasi bahwa extension dipasang dari Chrome desktop.
