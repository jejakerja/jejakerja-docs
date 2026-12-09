# TEST CASES

Versi 0.1 (draf) | 9 Desember 2026 | Pemilik: Rommy | Fase 10

Test case diturunkan langsung dari `docs/requirements/ACCEPTANCE_CRITERIA.md`: satu acceptance criteria minimal satu test case. Test case negatif tambahan dari edge case dan abuse case ada di bagian 2. Kolom Status dan Bukti diisi saat eksekusi (TEST_EXECUTION_REPORT).

## 1. Test Case dari Acceptance Criteria
| TC | AC | Area | Prasyarat | Langkah | Hasil yang diharapkan | Level | Status |
|---|---|---|---|---|---|---|---|
| TC-001 | AC-01.1 | FR-01 dan FR-02: Deteksi apply | pengguna membuka halaman detail lowongan di platform yang didukung | halaman selesai dimuat | judul, perusahaan, lokasi, dan URL tersimpan sementara di extension | Integration | Belum dijalankan |
| TC-002 | AC-02.1 | FR-01 dan FR-02: Deteksi apply | konteks lowongan tersimpan | halaman atau penanda sukses apply muncul | lamaran baru berstatus `applied` dibuat dengan tanggal hari itu | Integration | Belum dijalankan |
| TC-003 | AC-02.2 | FR-01 dan FR-02: Deteksi apply | penanda sukses tidak muncul | pengguna meninggalkan halaman | tidak ada lamaran yang dibuat | Integration | Belum dijalankan |
| TC-004 | AC-02.3 | FR-01 dan FR-02: Deteksi apply | golden dataset | CI berjalan | precision minimal 95% dan recall minimal 90% | Integration (golden dataset) | Belum dijalankan |
| TC-005 | AC-03.1 | FR-03: Simpan manual | pengguna di halaman mana pun | menekan "Simpan lamaran" di popup | form terisi otomatis dari halaman dan bisa diedit sebelum disimpan | E2E (Playwright) | Belum dijalankan |
| TC-006 | AC-04.1 | FR-04 dan FR-05: Rule remote dan kill switch | platform dinonaktifkan di config | extension memuat config | deteksi platform itu berhenti dan popup menampilkan tombol manual | E2E (Playwright) | Belum dijalankan |
| TC-007 | AC-05.1 | FR-04 dan FR-05: Rule remote dan kill switch | file rule dengan tanda tangan tidak valid atau gagal validasi schema | extension memuatnya | rule ditolak dan rule terakhir yang valid tetap dipakai | Integration | Belum dijalankan |
| TC-008 | AC-06.1 | FR-06 sampai FR-08: Email | pembacaan Gmail aktif | email dari pengirim terkait lowongan tiba dan Gmail web terbuka | email diproses dalam 1 menit | Integration | Belum dijalankan |
| TC-009 | AC-06.2 | FR-06 sampai FR-08: Email | email bukan dari pengirim terkait lowongan | diproses | isinya tidak dibaca lebih lanjut dan tidak disimpan | Integration | Belum dijalankan |
| TC-010 | AC-07.1 | FR-06 sampai FR-08: Email | pengguna menjalankan backfill | proses berjalan | progress ditampilkan dan proses bisa dilanjutkan setelah tab ditutup | Integration | Belum dijalankan |
| TC-011 | AC-07.2 | FR-06 sampai FR-08: Email | 100 email lowongan | backfill berjalan | selesai dalam kurang dari 10 menit | Integration | Belum dijalankan |
| TC-012 | AC-08.1 | FR-06 sampai FR-08: Email | golden dataset email | klasifikasi diuji | akurasi minimal 90% | Integration (golden dataset) | Belum dijalankan |
| TC-013 | AC-08.2 | FR-06 sampai FR-08: Email | Gemini Nano tidak tersedia | rule tidak cocok | email masuk antrian Review, bukan gagal diam-diam | Integration | Belum dijalankan |
| TC-014 | AC-09.1 | FR-09 dan FR-10: Matching dan Review | email dengan thread atau ID lowongan yang sudah terhubung | diproses | terhubung otomatis ke lamaran yang benar | Unit (core) | Belum dijalankan |
| TC-015 | AC-09.2 | FR-09 dan FR-10: Matching dan Review | skor tertinggi di atas 80 dan selisih dengan kandidat kedua di atas 20 | diproses | terhubung otomatis | Unit (core) | Belum dijalankan |
| TC-016 | AC-10.1 | FR-09 dan FR-10: Matching dan Review | beberapa kandidat dengan skor mirip | diproses | email masuk antrian Review dengan 2 sampai 3 pilihan | Unit (core) | Belum dijalankan |
| TC-017 | AC-11.1 | FR-11: Mesin status | lamaran `applied` tanpa email lanjutan selama 30 hari | pengecekan harian berjalan | status berubah menjadi `ghosted` | Unit (core) | Belum dijalankan |
| TC-018 | AC-11.2 | FR-11: Mesin status | email rejection untuk lamaran berstatus `offer` | diproses | status tidak berubah otomatis dan masuk antrian Review | Unit (core) | Belum dijalankan |
| TC-019 | AC-11.3 | FR-11: Mesin status | Sistem di staging dengan data uji | Verifikasi kondisi | Setiap perubahan status tercatat di timeline beserta sumbernya | Unit (core) | Belum dijalankan |
| TC-020 | AC-12.1 | FR-12 dan FR-13: Deduplikasi dan pembelajaran | lamaran dari extension dan email dengan perusahaan dan posisi sama dalam rentang 3 hari | diproses | keduanya digabung menjadi satu | Unit (core) | Belum dijalankan |
| TC-021 | AC-13.1 | FR-12 dan FR-13: Deduplikasi dan pembelajaran | pengguna memilih lamaran di antrian Review | email berikutnya di thread yang sama tiba | terhubung otomatis tanpa Review | Unit (core) | Belum dijalankan |
| TC-022 | AC-14.1 | FR-14 sampai FR-18: Akun dan data | pengguna menekan login Google | berhasil | extension dan dashboard memakai sesi akun yang sama | E2E (Playwright) | Belum dijalankan |
| TC-023 | AC-15.1 | FR-14 sampai FR-18: Akun dan data | data lamaran disimpan | diperiksa di database | hanya ada ciphertext tanpa teks perusahaan atau posisi yang terbaca | Integration (API + DB) | Belum dijalankan |
| TC-024 | AC-15.2 | FR-14 sampai FR-18: Akun dan data | pengguna kehilangan passkey | memasukkan recovery code yang benar | data bisa didekripsi kembali | Integration | Belum dijalankan |
| TC-025 | AC-16.1 | FR-14 sampai FR-18: Akun dan data | lamaran dibuat di extension | dashboard dibuka | lamaran muncul dalam 1 menit | E2E (Playwright) | Belum dijalankan |
| TC-026 | AC-17.1 | FR-14 sampai FR-18: Akun dan data | pengguna menekan ekspor | selesai | file CSV dan JSON berisi seluruh lamaran yang sudah didekripsi terunduh | Integration | Belum dijalankan |
| TC-027 | AC-18.1 | FR-14 sampai FR-18: Akun dan data | pengguna mengonfirmasi hapus akun | proses selesai | seluruh data pengguna terhapus dari database dan sesi diakhiri | Integration (API + DB) | Belum dijalankan |
| TC-028 | AC-19.1 | FR-19 dan FR-20: Wawasan | pengguna memilih file CV di form apply | file dipilih | hash dihitung lokal dan file tidak pernah diunggah ke server Jejakerja | Integration | Belum dijalankan |
| TC-029 | AC-20.1 | FR-19 dan FR-20: Wawasan | versi CV dengan kurang dari 15 lamaran | funnel ditampilkan | ada peringatan sampel kecil | Integration | Belum dijalankan |
| TC-030 | AC-21.1 | FR-21 sampai FR-23: Keamanan pelamar | lowongan meminta transfer biaya | halaman atau email diproses | peringatan level "bahaya" ditampilkan beserta alasannya | Unit (core) | Belum dijalankan |
| TC-031 | AC-22.1 | FR-21 sampai FR-23: Keamanan pelamar | laporan tanpa bukti | dikirim | laporan ditolak | Integration | Belum dijalankan |
| TC-032 | AC-22.2 | FR-21 sampai FR-23: Keamanan pelamar | laporan dari akun berbeda belum mencapai ambang | pengguna lain membuka lowongan itu | belum ada peringatan | Integration | Belum dijalankan |
| TC-033 | AC-22.3 | FR-21 sampai FR-23: Keamanan pelamar | Sistem di staging dengan data uji | Verifikasi kondisi | Label yang ditampilkan berbunyi "dilaporkan oleh X pengguna", bukan "penipuan" | Integration | Belum dijalankan |
| TC-034 | AC-23.1 | FR-21 sampai FR-23: Keamanan pelamar | lowongan tayang lebih dari 60 hari atau sering di-repost | dibuka | ditampilkan indikator kemungkinan ghost job | Integration | Belum dijalankan |
| TC-035 | AC-24.1 | FR-24 sampai FR-26: Asisten | email interview berisi tanggal dan jam | ditampilkan | tombol kalender membuka Google Calendar dengan data terisi | Integration | Belum dijalankan |
| TC-036 | AC-25.1 | FR-24 sampai FR-26: Asisten | lamaran 14 hari tanpa kabar | pengguna menekan follow-up | Gmail compose terbuka dengan draf terisi dan tidak ada email yang terkirim otomatis | Integration | Belum dijalankan |
| TC-037 | AC-26.1 | FR-24 sampai FR-26: Asisten | reminder aktif | jadwal tiba | notifikasi browser muncul | Integration | Belum dijalankan |
| TC-038 | AC-27.1 | FR-27 sampai FR-29: Rule dan kontribusi | halaman lowongan tidak dikenali | dikirim ke server | hanya URL, judul, dan teks halaman publik yang dikirim, tanpa data pribadi | Integration | Belum dijalankan |
| TC-039 | AC-27.2 | FR-27 sampai FR-29: Rule dan kontribusi | kandidat rule dari AI | belum divalidasi | rule tidak aktif untuk pengguna mana pun | Integration | Belum dijalankan |
| TC-040 | AC-28.1 | FR-27 sampai FR-29: Rule dan kontribusi | pengguna melaporkan salah deteksi | terkirim | laporan tercatat dengan versi rule dan platform | Integration | Belum dijalankan |
| TC-041 | AC-29.1 | FR-27 sampai FR-29: Rule dan kontribusi | koreksi alias perusahaan | diterapkan | matching pengguna lain memakai alias tersebut | Integration | Belum dijalankan |
| TC-042 | AC-30.1 | FR-30 sampai FR-34: Antarmuka | Sistem di staging dengan data uji | Verifikasi kondisi | Landing page memuat tautan privacy policy dan terms of service yang bisa diakses tanpa login | E2E (Playwright) | Belum dijalankan |
| TC-043 | AC-31.1 | FR-30 sampai FR-34: Antarmuka | Sistem di staging dengan data uji | Verifikasi kondisi | Dashboard menampilkan tabel dan kanban; perpindahan status di kanban tersimpan | E2E (Playwright) | Belum dijalankan |
| TC-044 | AC-32.1 | FR-30 sampai FR-34: Antarmuka | pembacaan Gmail dimatikan | Gmail web dibuka | extension tidak membaca email apa pun | Integration | Belum dijalankan |
| TC-045 | AC-33.1 | FR-30 sampai FR-34: Antarmuka | Sistem di staging dengan data uji | Verifikasi kondisi | Popup menampilkan status halaman saat ini dan 5 lamaran terakhir | E2E (Playwright) | Belum dijalankan |
| TC-046 | AC-34.1 | FR-30 sampai FR-34: Antarmuka | Sistem di staging dengan data uji | Verifikasi kondisi | Onboarding tidak bisa dilewati sebelum kunci enkripsi dan recovery code dibuat | E2E (Playwright) | Belum dijalankan |
| TC-047 | AC-35.1 | FR-35: Bahasa | browser berbahasa Inggris dan pengguna belum memilih bahasa | extension atau dashboard dibuka pertama kali | antarmuka tampil dalam bahasa Inggris | E2E (Playwright) | Belum dijalankan |
| TC-048 | AC-35.2 | FR-35: Bahasa | browser berbahasa selain Indonesia dan Inggris | dibuka pertama kali | antarmuka tampil dalam bahasa Indonesia | E2E (Playwright) | Belum dijalankan |
| TC-049 | AC-35.3 | FR-35: Bahasa | pengguna mengganti bahasa di Pengaturan | disimpan | extension dan dashboard memakai bahasa itu tanpa reload penuh dan pilihan tersinkron antar perangkat | E2E (Playwright) | Belum dijalankan |
| TC-050 | AC-35.4 | FR-35: Bahasa | Sistem di staging dengan data uji | Verifikasi kondisi | Landing tersedia di `/` (Indonesia) dan `/en` (Inggris) dengan atribut `lang` dan tautan `hreflang` yang benar | E2E (Playwright) | Belum dijalankan |
| TC-051 | AC-35.5 | FR-35: Bahasa | Sistem di staging dengan data uji | Verifikasi kondisi | Draf follow-up memakai bahasa antarmuka dan bisa diganti sebelum Gmail compose dibuka | E2E (Playwright) | Belum dijalankan |
| TC-052 | AC-35.6 | FR-35: Bahasa | Sistem di staging dengan data uji | Verifikasi kondisi | Tidak ada kunci pesan yang hilang di kedua bahasa (dicek otomatis di CI) | E2E (Playwright) | Belum dijalankan |
| TC-053 | AC-36.1 | FR-36: Tema | tema Sistem | perangkat memakai mode gelap | extension dan dashboard tampil gelap | E2E (Playwright) | Belum dijalankan |
| TC-054 | AC-36.2 | FR-36: Tema | pengguna memilih Terang atau Gelap | halaman dimuat ulang | tema tetap dan tidak ada kedipan tema lain | E2E (Playwright) | Belum dijalankan |
| TC-055 | AC-36.3 | FR-36: Tema | Sistem di staging dengan data uji | Verifikasi kondisi | Semua pasangan teks dan latar di kedua tema lulus kontras WCAG AA | E2E (Playwright) | Belum dijalankan |
| TC-056 | AC-R.1 | NFR-28: Responsif | lebar layar 360 px | dashboard dibuka | navigasi pindah ke bottom navigation, kartu statistik menjadi 2 kolom, kanban diganti daftar dengan filter status, dan tidak ada scroll horizontal pada halaman | E2E (Playwright) | Belum dijalankan |
| TC-057 | AC-R.2 | NFR-28: Responsif | lebar layar 768 sampai 1023 px | dashboard dibuka | sidebar bisa diciutkan dan kanban bisa digeser horizontal | E2E (Playwright) | Belum dijalankan |
| TC-058 | AC-R.3 | NFR-28: Responsif | Sistem di staging dengan data uji | Verifikasi kondisi | Tabel Semua lamaran berubah menjadi daftar kartu di bawah 768 px | E2E (Playwright) | Belum dijalankan |
| TC-059 | AC-R.4 | NFR-28: Responsif | Sistem di staging dengan data uji | Verifikasi kondisi | Landing di HP menampilkan informasi bahwa extension dipasang dari Chrome desktop | E2E (Playwright) | Belum dijalankan |

## 2. Test Case Negatif (Edge Case dan Abuse Case)
| TC | Sumber | Skenario | Hasil yang diharapkan | Status |
|---|---|---|---|---|
| TC-N01 | EC-01 | Beberapa akun Gmail terbuka | Akun selain yang dipilih tidak dibaca | Belum dijalankan |
| TC-N02 | EC-04 | Email dari no-reply ATS | Perusahaan diambil dari tenant ATS | Belum dijalankan |
| TC-N03 | EC-06 | Dua lamaran di perusahaan sama, email interview masuk | Masuk Perlu dicek jika skor mirip | Belum dijalankan |
| TC-N04 | EC-09 | Rejection setelah offer | Tidak berubah otomatis, masuk Perlu dicek | Belum dijalankan |
| TC-N05 | EC-12 | Lamaran dibuat saat offline | Tersimpan di antrian lokal, tersinkron saat online | Belum dijalankan |
| TC-N06 | EC-13 | Extension dan dashboard mengubah lamaran sama | Perubahan terbaru menang, konflik dicatat | Belum dijalankan |
| TC-N07 | EC-14 | Extension diperbarui saat backfill | Backfill lanjut dari checkpoint | Belum dijalankan |
| TC-N08 | EC-16 | Halaman sukses dimuat ulang | Tidak ada lamaran ganda | Belum dijalankan |
| TC-N09 | EC-19 | Passphrase dan recovery code hilang | Data tidak bisa dibuka; opsi reset akun tersedia | Belum dijalankan |
| TC-N10 | EC-20 | Gemini Nano tidak tersedia | Email masuk Perlu dicek | Belum dijalankan |
| TC-N11 | EC-22 | Rule bertanda tangan tidak valid | Rule terakhir yang valid dipakai | Belum dijalankan |
| TC-N12 | AB-01 | Laporan lowongan palsu tanpa bukti | Ditolak dengan VALIDATION_FAILED | Belum dijalankan |
| TC-N13 | AB-02 | Halaman berisi teks prompt injection | Kandidat rule tidak aktif, output tetap sesuai schema | Belum dijalankan |
| TC-N14 | AB-03 | Spam endpoint rule learning | RATE_LIMITED setelah batas | Belum dijalankan |
| TC-N15 | AB-04 | Pengguna A meminta item vault milik B | Ditolak; data B tidak bocor lewat API maupun anon key Supabase | Belum dijalankan |
| TC-N16 | AB-05 | Email phishing meniru domain platform | Skor risiko naik, tidak memperbarui status | Belum dijalankan |
| TC-N17 | AB-06 | File rule diubah tanpa tanda tangan baru | Ditolak oleh extension | Belum dijalankan |
| TC-N18 | AB-07 | Akun berumur kurang dari 7 hari melapor | REPORT_NOT_ALLOWED | Belum dijalankan |
| TC-N19 | AB-08 | Token kedaluwarsa dipakai | UNAUTHENTICATED | Belum dijalankan |

Jumlah: 59 test case dari acceptance criteria dan 19 test case negatif.
