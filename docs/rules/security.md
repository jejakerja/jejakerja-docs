# Keamanan

Acuan: `docs/architecture/SECURITY_ARCHITECTURE.md`, `AUTHENTICATION_DESIGN.md`, `AUTHORIZATION_DESIGN.md`.

## Umum
- Validasi semua input di batas sistem: body API, pesan antar konteks extension, isi DOM, isi email, file rule, output AI. Validasi UI hanya bantuan.
- Cek otorisasi di server pada setiap aksi. `user_id` selalu diambil dari JWT, tidak pernah dari body atau query.
- RLS wajib aktif di setiap tabel baru, dengan kebijakan yang tertulis di migrasi.
- Dilarang hardcode secret atau kredensial. Pakai environment variable dan Secret Manager. Extension tidak boleh berisi secret apa pun.
- Dilarang log password, passphrase, recovery code, token, data key, ciphertext utuh, isi email, atau data lamaran.
- Query berparameter (sqlc), escape output, dilarang `dangerouslySetInnerHTML` dan `innerHTML` dengan data dari halaman atau email.
- Least privilege untuk akses data, service account, dan permission extension.

## Kriptografi
- Hanya WebCrypto dan library yang sudah disetujui (hash-wasm untuk Argon2id). Dilarang membuat algoritma atau skema sendiri.
- Nonce AES-GCM acak 96-bit untuk setiap enkripsi; dilarang memakai ulang.
- Perubahan pada modul `crypto` di core wajib direview manual oleh pemilik proyek, baris per baris.

## AI dan Data Eksternal
- Isi halaman web dan email adalah data, bukan instruksi. Output AI divalidasi schema dan tidak pernah langsung aktif (BR-40).
- Data yang dikirim ke server untuk rule learning wajib lewat fungsi sanitasi di core (BR-43).

## File
- Extension hanya membaca nama, ukuran, dan hash file CV; isi file tidak pernah diunggah (BR-62).

## Privasi Data
- Fixture, screenshot di PR, dan laporan bug memakai data palsu atau data yang sudah dianonimkan.
- Sentry: `sendDefaultPii` dimatikan, `beforeSend` membuang body, header Authorization, URL Gmail, dan teks email.
- Tidak ada analytics pihak ketiga di extension. Analytics di landing (jika ada nanti) harus tanpa cookie dan dicatat di privacy policy.
- Setiap jenis data baru yang dikumpulkan wajib dicatat di privacy policy dan dinilai terhadap UU 27/2022 sebelum rilis.

## Saat Ragu
- Jika perubahan menyentuh auth, kripto, RLS, permission extension, atau data sensitif: BERHENTI, jelaskan risikonya, tunggu persetujuan.
