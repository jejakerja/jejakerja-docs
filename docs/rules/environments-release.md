# Pemisahan Environment dan Alur Rilis

Berlaku selama pekerjaan environment, CI, deploy, dan rilis (terutama Sprint 1 dan Sprint 4). Aturan di `CLAUDE.md` dan `ai-agent.md` tetap berlaku; jika bertentangan, yang lebih ketat yang berlaku.

## Prinsip
- Satu codebase, banyak environment. Yang berbeda hanya konfigurasi.
- Environment Jejakerja: local (development), CI, staging, production. Rincian di `docs/environments.md`.
- Pekerjaan environment dibagi menjadi 6 tahap di bawah, dikerjakan berurutan. Dilarang lompat tahap.
- Satu tahap = satu atau beberapa PR kecil. Dilarang satu PR raksasa.
- Setiap tahap berakhir dengan laporan (format di bagian akhir) dan menunggu persetujuan pemilik proyek.

## Wajib BERHENTI dan Minta Persetujuan Sebelum
- Menyentuh apa pun di production: server, database, secret, DNS, OAuth client, bucket, project Supabase atau GCP.
- Menjalankan migrasi database di environment selain local dan CI.
- Menghapus file, branch, data, atau riwayat Git.
- Rewrite riwayat Git (force push, rebase branch bersama).
- Membuat, mengganti, atau menghapus secret atau kredensial.
- Menambah dependency di luar `dependencies.md`, layanan baru, atau apa pun yang menimbulkan biaya.
- Mengubah proteksi branch, pengaturan repo, atau GitHub Environments.

Saat berhenti, jelaskan: apa yang akan dilakukan, kenapa, dampaknya, dan cara membatalkannya. Semua tindakan di atas termasuk perubahan tingkat 2 (`ai-agent.md`).

## Larangan Mutlak
- Dilarang menulis nilai secret asli di kode, commit, log, PR, atau chat. Pakai placeholder seperti `<SUPABASE_URL_STAGING>`.
- Dilarang memakai database production untuk development atau tes.
- Dilarang menyalin data production mentah ke staging atau local. Data pengguna memang terenkripsi, tetapi aturan ini tetap berlaku untuk semua tabel.
- Dilarang menonaktifkan tes, lint, atau CI agar pipeline lulus.
- Dilarang menebak nilai konfigurasi (URL, ID project, client ID, region). Jika tidak tahu, tanya.

## Tahap 1: Konfigurasi
- Sebelum mengubah, buat inventaris nilai hardcode (file, baris, jenis) dan laporkan.
- Semua akses environment variable lewat satu modul config per repo:
  | Repo | Modul | Penegakan |
  |---|---|---|
  | jejakerja-api | `internal/config` | Linter `forbidigo` melarang `os.Getenv` di luar paket ini |
  | jejakerja-web | `src/config/env.ts` (Zod) | ESLint `no-restricted-properties` untuk `process.env` di luar modul |
  | jejakerja-extension | `config/env.ts` (nilai build per mode WXT) | Aturan ESLint yang sama untuk `import.meta.env` |
  | jejakerja-core | Tidak membaca env | Modul murni |
- Variabel wajib divalidasi saat start; aplikasi gagal dengan pesan jelas jika kosong atau tidak valid.
- Jika menemukan secret yang pernah ter-commit, LAPORKAN segera. Jangan menghapus riwayat sendiri; rotasi secret dan pembersihan riwayat butuh persetujuan.
- Perbarui `.env.example` setiap ada variabel baru, dengan komentar fungsi tiap variabel. Tidak ada nilai asli di file ini.

## Tahap 2: Git
- Ikuti `git-workflow.md`: branch `feature/*`, `fix/*`, `chore/*`, commit kecil dengan Conventional Commits.
- Pengaturan proteksi branch dan GitHub Environments butuh akses admin: tuliskan langkahnya untuk dilakukan pemilik proyek.

## Tahap 3: CI
- Urutan gagal-cepat: install, lint, type check, tes, build, lalu pemindaian keamanan (ADR-013).
- Pakai cache dependency (npm dan Go module cache).
- Secret CI diambil dari GitHub Secrets dan Environments; akses GCP lewat Workload Identity Federation, tanpa file kunci.
- Uji pipeline dengan PR percobaan dan tunjukkan hasilnya.

## Tahap 4 dan 5: Staging dan Production
- Konfigurasi staging dan production dibuat semirip mungkin; setiap perbedaan dicatat eksplisit di `docs/environments.md`.
- Migrasi terversi dengan file `up` dan `down`, dites di local dan CI dulu.
- Migrasi yang merusak data (hapus kolom atau tabel) dipecah bertahap (expand lalu contract) dan wajib persetujuan.
- Production: mode debug mati, HTTPS saja, log tanpa data sensitif, Sentry environment `production`.
- Deploy production selalu lewat approval manual di GitHub Environments.

## Tahap 6: Pengaman Rilis
- Rollback didokumentasikan langkah demi langkah di `docs/deployment.md` DAN diuji di staging.
- Backup tidak dianggap selesai sebelum restore berhasil diuji.

## Dokumentasi yang Wajib Ada
| Dokumen | Lokasi |
|---|---|
| Daftar environment, URL, cara akses, perbedaannya | `jejakerja-docs/docs/environments.md` |
| Alur rilis, cara deploy, cara rollback | `jejakerja-docs/docs/deployment.md` |
| Keputusan penting (platform CI, hosting, strategi branch) | `jejakerja-docs/docs/architecture/ADR/` (berfungsi sebagai `docs/decisions/`) |
| Cara menjalankan dari nol di local | `README.md` setiap repo |

## Format Laporan Akhir Setiap Tahap
1. Tahap: [nama]
2. Yang dikerjakan: [daftar singkat]
3. File diubah: [daftar]
4. Bukti: [output tes, CI, atau screenshot deploy]
5. Kriteria selesai tahap: [terpenuhi atau belum, alasannya]
6. Butuh tindakan manusia: [misalnya isi secret, ubah pengaturan repo]
7. Risiko tersisa: [jika ada]
8. Tahap berikutnya: [rencana singkat]

Tunggu persetujuan sebelum memulai tahap berikutnya.
