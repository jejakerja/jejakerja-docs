# Panduan Setup Akun

Versi 0.1 | 9 Desember 2026 | Pemilik: Rommy

Panduan ini dikerjakan oleh pemilik proyek, bukan AI agent. Semua langkah membuat akun, kredensial, atau biaya butuh tindakan manusia (`docs/rules/environments-release.md`).

## Aturan Saat Setup
1. Aktifkan 2FA di setiap akun sebelum membuat apa pun.
2. Simpan password dan secret di password manager (Bitwarden gratis cukup). Jangan di file teks, chat, atau screenshot.
3. Secret tidak pernah dikirim ke chat AI. Yang dikirim ke chat hanya nilai publik dari tabel "Kirim ke chat" di bawah.
4. Production dibuat paling akhir (Sprint 4), supaya proyek free tier tidak dijeda karena tidak aktif.

## Urutan dan Kapan Dibutuhkan
| No | Akun | Dibutuhkan untuk | Kapan | Biaya |
|---|---|---|---|---|
| 1 | GitHub organization | Repo, CI, GitHub Packages | Sekarang | Gratis |
| 2 | Supabase staging | Database dan Auth staging | Sprint 1 (T-04A) | Gratis |
| 3 | Google Cloud staging | Cloud Run, Secret Manager, Scheduler | Sprint 1 (T-04A) | Gratis dalam kuota, wajib kartu untuk billing |
| 4 | Vercel | Hosting web staging | Sprint 1 (T-04A) | Gratis (Hobby) |
| 5 | Sentry | Pelaporan error | Sprint 1 (T-04A) | Gratis (Developer) |
| 6 | Google AI Studio (Gemini) | Rule learning | Sprint 3 | Gratis dalam kuota |
| 7 | Supabase dan GCP production | Production | Sprint 4 | Gratis dalam kuota |
| 8 | Chrome Web Store developer | Publikasi extension | Sprint 4 | Biaya pendaftaran sekali bayar, cek harga terbaru |

Biaya nomor 3 dan 8 adalah biaya baru, jadi butuh persetujuan kamu sebelum dibuat.

## 1. GitHub Organization
1. Pastikan akun GitHub pribadi sudah 2FA (Settings, Password and authentication).
2. Buat organization baru dengan nama `jejakerja`, plan Free. Jika nama sudah dipakai, beri tahu saya nama penggantinya; semua `go.mod` dan `package.json` harus disesuaikan.
3. Organization settings, Authentication security: centang wajib 2FA untuk anggota.
4. Buat 6 repo publik kosong (tanpa README, tanpa license, tanpa .gitignore, karena isinya sudah ada di folder lokal): `jejakerja-docs`, `jejakerja-core`, `jejakerja-api`, `jejakerja-web`, `jejakerja-extension`, `jejakerja-rules`.
5. Push isi folder lokal (perintah ada di laporan tahap).
6. Branch protection dan GitHub Environments dibuat di T-011 bersama CI. Saya siapkan daftar pengaturannya, kamu yang menerapkan.

## 2. Supabase Staging
1. Daftar di supabase.com memakai login GitHub, aktifkan MFA.
2. Buat organization `jejakerja`, plan Free.
3. Buat project `jejakerja-staging`, region Southeast Asia (Singapore).
4. Database password: buat acak panjang lewat password manager, simpan di sana.
5. Catat nilai publik di tabel "Kirim ke chat".
6. Jangan menyalin `service_role` key ke mana pun dulu. Tempatnya nanti ditentukan di T-04A.

## 3. Google Cloud Staging
1. Masuk console.cloud.google.com dengan akun Google yang 2-Step Verification aktif.
2. Buat billing account (butuh kartu). Free tier Cloud Run cukup untuk tahap ini.
3. Billing, Budgets and alerts: buat budget kecil (misalnya USD 5) dengan notifikasi email di 50%, 90%, dan 100%. Angka budget kamu yang menentukan.
4. Buat project `jejakerja-staging`, hubungkan ke billing account.
5. Region: saya sarankan `asia-southeast2` (Jakarta) agar dekat pengguna. Konfirmasi pilihanmu, saya tidak menebak.
6. API dan service account untuk GitHub Actions (Workload Identity Federation, tanpa file key JSON) diaktifkan di T-04A dengan panduan langkah demi langkah.

## 4. Vercel
1. Daftar di vercel.com memakai login GitHub, aktifkan 2FA.
2. Jangan import repo dulu. Import `jejakerja-web` dilakukan di T-04A setelah CI ada, supaya environment variable staging dan production dipisah sejak awal.
3. Catatan: plan Hobby untuk penggunaan non-komersial. Cocok untuk portofolio; jika nanti ada monetisasi, perlu ditinjau ulang.

## 5. Sentry
1. Daftar di sentry.io, aktifkan 2FA, plan Developer.
2. Buat organization `jejakerja`.
3. Buat 3 project: `jejakerja-api` (Go), `jejakerja-web` (Next.js), `jejakerja-extension` (Browser JavaScript).
4. Environment `staging` dan `production` dibedakan lewat tag, bukan project terpisah.
5. Settings, Security and Privacy: aktifkan Data Scrubber (default aktif), jangan dimatikan.

## 6. Google AI Studio (Sprint 3)
1. Buat API key di aistudio.google.com, kaitkan ke project GCP staging.
2. Key langsung dimasukkan ke Secret Manager GCP oleh kamu, bukan ke chat atau `.env` yang di-commit.
3. Baca ketentuan data free tier yang berlaku saat itu. Yang dikirim ke Gemini hanya struktur halaman yang sudah dianonimkan (ADR-010), tetapi kebijakan penggunaan data tetap perlu dicek.

## 7 dan 8. Production dan Chrome Web Store (Sprint 4)
Panduan ditulis di Fase 12 (deployment) agar sesuai keadaan saat itu.

## Kirim ke chat (nilai publik saja)
| Nilai | Contoh bentuk | Dipakai di |
|---|---|---|
| Nama org GitHub final | `jejakerja` | Semua repo |
| Supabase project URL staging | `https://<ref>.supabase.co` | `environments.md`, env staging |
| Region GCP pilihan | `asia-southeast2` | Deploy |
| GCP project ID staging | `jejakerja-staging-xxxx` | Deploy |
| Nama project Sentry | `jejakerja-web` | Konfigurasi SDK |

## Jangan dikirim ke chat (secret)
| Nilai | Disimpan di |
|---|---|
| Password database Supabase | Password manager, lalu Secret Manager GCP |
| Supabase `service_role` key | Password manager |
| Gemini API key | Secret Manager GCP |
| Kode recovery 2FA semua akun | Password manager atau dicetak |
| Kunci privat Ed25519 penanda tangan rule | Dibuat di T-07x, disimpan offline dan di GitHub secret |

Anon key Supabase dan DSN Sentry bersifat publik (ikut ke browser), tetapi tetap dimasukkan sendiri lewat environment variable, bukan ditulis di kode.
