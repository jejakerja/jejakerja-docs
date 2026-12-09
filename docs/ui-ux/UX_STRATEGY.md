# UX STRATEGY

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 06

## 1. Tujuan Pengalaman
1. Tidak terasa: pengguna melamar seperti biasa, Jejakerja bekerja di belakang.
2. Bisa dipercaya: pengguna paham data apa yang dibaca dan mengapa aman.
3. Menenangkan: pencarian kerja melelahkan, jadi bahasa dan visual harus tenang, netral, dan tidak menghakimi.
4. Bisa dikoreksi: setiap hasil otomatis bisa diubah pengguna.

## 2. Prinsip Desain
| Prinsip | Penerapan |
|---|---|
| Sunyi secara default | Satu notifikasi kecil saat lamaran tercatat, bukan pop-up di halaman platform (NFR-17) |
| Transparan | Setiap status menampilkan sumbernya ("Dari email Glints, 2 jam lalu") |
| Manusia memegang kendali | Kasus ragu ditanyakan lewat Review, bukan ditebak diam-diam |
| Privasi terlihat | Penanda "Data terenkripsi" di dashboard, penjelasan permission saat onboarding |
| Netral terhadap hasil | Penolakan ditampilkan tanpa warna mencolok atau kata negatif berlebihan |

## 3. Nada Bahasa
1. Bahasa Indonesia sehari-hari yang sopan, sapaan "kamu". Versi Inggris memakai nada santai profesional dengan sapaan "you".
2. Tanpa istilah teknis di UI pengguna (tidak memakai "ciphertext", "rule", "matching").
3. Pesan error menjelaskan apa yang terjadi dan apa yang bisa dilakukan.
4. Tagline yang dipakai di kit: "Setiap jejak membawamu ke kerja." Tagline pitch: "Kamu fokus melamar, Jejakerja yang mencatat setiap jejaknya."

## 4. Permukaan Produk
| Permukaan | Peran | Lebar acuan |
|---|---|---|
| Popup extension | Ringkasan cepat dan aksi kecil | 360px |
| Halaman onboarding extension | Setup awal | 640px, di tab baru |
| Dashboard web | Pusat pengelolaan | 1440px, responsif sampai 360px |
| Landing web | Akuisisi dan kepercayaan | 1440px, responsif sampai 360px |
| Panel admin web | Operasional | 1280px, desktop saja |

## 5. Preferensi Tampilan
Bahasa (Indonesia atau Inggris) dan tema (Sistem, Terang, Gelap) bisa diubah dari Pengaturan dan dari popup extension. Keduanya tersinkron antar perangkat.

## 6. Ukuran Keberhasilan UX
| Ukuran | Target |
|---|---|
| Onboarding selesai tanpa bantuan | Minimal 3 dari 3 tester UAT |
| Waktu onboarding | Kurang dari 3 menit |
| Pengguna paham arti status dan Review | Diverifikasi lewat UAT |
