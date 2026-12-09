# USER FLOW

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 06

## UF-01 Onboarding
```mermaid
flowchart TD
  A[Install extension] --> B[Tab onboarding terbuka]
  B --> C[Selamat datang + penjelasan data yang dibaca]
  C --> D[Login Google]
  D --> E{Sudah punya kunci?}
  E -->|tidak| F[Buat passphrase]
  F --> G[Tampilkan recovery code]
  G --> H[Konfirmasi: ketik 2 kelompok kode]
  E -->|ya| I[Masukkan passphrase atau recovery code]
  H --> J{Aktifkan pembacaan Gmail?}
  I --> J
  J -->|ya| K[Pilih akun Gmail]
  K --> L[Tawarkan backfill]
  J -->|nanti| M[Selesai]
  L --> M
```

## UF-02 Lamaran Tercatat Otomatis
```mermaid
flowchart TD
  A[Buka lowongan] --> B{Risiko?}
  B -->|waspada atau bahaya| C[Ikon extension berubah, detail di popup]
  B -->|aman| D[Tidak ada gangguan]
  C --> E[Melamar]
  D --> E
  E --> F[Penanda sukses]
  F --> G[Notifikasi: Lamaran tercatat]
  G --> H[Muncul di dashboard]
```

## UF-03 Simpan Manual
Buka popup, pilih "Simpan lamaran ini", periksa isian, simpan, lihat konfirmasi.

## UF-04 Perlu Dicek (Review)
```mermaid
flowchart TD
  A[Badge Perlu dicek bertambah] --> B[Buka item]
  B --> C[Lihat ringkasan email dan pilihan lamaran]
  C --> D{Pilihan}
  D -->|pilih lamaran| E[Status diperbarui, thread diingat]
  D -->|lamaran baru| F[Form lamaran baru terisi]
  D -->|abaikan| G[Item ditutup]
```

## UF-05 Backfill
Mulai, lihat progress dan lamaran muncul satu per satu, bisa dijeda dan dilanjutkan, ringkasan hasil di akhir.

## UF-06 Follow-up
Notifikasi 14 hari, buka detail lamaran, tekan "Tulis follow-up", Gmail compose terbuka dengan draf, pengguna mengirim sendiri.

## UF-07 Laporkan Lowongan
Popup di halaman lowongan, "Laporkan lowongan ini", isi bukti, kirim, konfirmasi. Jika akun kurang dari 7 hari, tampil penjelasan kapan bisa melapor.

## UF-08 Pulihkan Akses
Layar kunci, "Lupa passphrase", masukkan recovery code, buat passphrase baru.

## UF-09 Hapus Akun
Pengaturan, "Hapus akun", dialog konfirmasi dengan mengetik "HAPUS", data dihapus, logout.
