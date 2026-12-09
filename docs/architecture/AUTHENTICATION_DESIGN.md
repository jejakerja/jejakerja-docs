# AUTHENTICATION DESIGN

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

Ada dua lapis yang terpisah: identitas (siapa pengguna) dan kunci data (siapa yang bisa membaca data).

## 1. Identitas
1. Supabase Auth dengan provider Google (scope profil dan email saja, tidak ada scope Gmail).
2. Dashboard: login standar Supabase di domain web.
3. Extension: `chrome.identity.launchWebAuthFlow` ke Supabase OAuth dengan PKCE, redirect ke `https://<extension-id>.chromiumapp.org/`.
4. Token disimpan di `chrome.storage.session`; refresh token di `chrome.storage.local`.
5. Access token berumur pendek (default Supabase), diperbarui otomatis.
6. API Go memverifikasi JWT dengan JWKS Supabase: signature, `exp`, `aud`, `iss`.
7. Client ID OAuth berbeda untuk staging dan production.

## 2. Kunci Data (ADR-009)
### Pembuatan saat onboarding
1. Klien membuat data key acak 256-bit.
2. Pengguna membuat passphrase (minimal 12 karakter, dicek terhadap daftar kata sandi umum).
3. Kunci pembungkus A = Argon2id(passphrase, salt) dengan parameter awal: memori 64 MB, iterasi 3, paralelisme 1. Parameter disesuaikan agar sekitar 1 detik di laptop menengah.
4. Recovery code: 128-bit acak, ditampilkan sebagai 8 kelompok karakter Base32. Kunci pembungkus B diturunkan dari recovery code dengan HKDF-SHA256.
5. Data key dibungkus dengan A dan B memakai AES-KW (atau AES-GCM), lalu dikirim ke `PUT /v1/keys`.
6. Recovery code tidak pernah dikirim ke server.

### Membuka kunci
1. Klien mengambil material kunci dari `GET /v1/keys`.
2. Pengguna memasukkan passphrase, data key dibuka.
3. Data key disimpan di `chrome.storage.session` (extension) atau memori (dashboard).
4. Opsi "Ingat di perangkat ini" menyimpan data key di `chrome.storage.local` dengan peringatan risiko.

### Pemulihan
1. Pengguna memasukkan recovery code, data key dibuka dengan kunci B.
2. Pengguna wajib membuat passphrase baru; `key_version` naik.

### Ganti passphrase
Data key tetap; hanya pembungkus A yang diganti. Data tidak perlu dienkripsi ulang.

## 3. Sesi
| Kejadian | Perilaku |
|---|---|
| Browser ditutup | Data key di session hilang kecuali opsi ingat perangkat |
| Logout | Token dan data key dihapus dari perangkat |
| Hapus akun | Semua data lokal dihapus |
| Token dicabut | Klien diminta login ulang |
