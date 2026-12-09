# ADR-009: Manajemen kunci: passphrase dan recovery code untuk MVP

Status: Accepted (disetujui 9 Desember 2026) | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Passkey dengan ekstensi PRF sulit dipakai langsung dari halaman extension karena batasan rpId WebAuthn pada origin chrome-extension.

## Keputusan
MVP memakai passphrase yang diturunkan dengan Argon2id menjadi kunci pembungkus, ditambah recovery code acak 128-bit sebagai pembungkus kedua. Data key dibungkus dua kali dan salinan terbungkus disimpan di server. Passkey PRF dievaluasi setelah MVP.

## Konsekuensi
Pengguna mengetik passphrase saat membuka kunci. Data key disimpan di chrome.storage.session (hilang saat browser ditutup); opsi ingat perangkat ini menyimpannya di chrome.storage.local dengan peringatan risiko.

## Alternatif yang Dipertimbangkan
Passkey PRF sejak awal; kunci disimpan di server (melanggar ADR-004).
