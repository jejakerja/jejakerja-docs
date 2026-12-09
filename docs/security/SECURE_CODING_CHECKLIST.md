# SECURE CODING CHECKLIST

Versi 0.1 (draf) | 9 Desember 2026 | Pemilik: Rommy | Fase 11

Dipakai di setiap PR yang menyentuh area di bawah. Salinan ringkas ada di template PR.

## Semua PR
- [ ] Tidak ada secret, token, atau data pribadi di kode, fixture, log, atau screenshot.
- [ ] Input dari luar divalidasi dengan schema dan batas ukuran (SR-01).
- [ ] Error tidak membocorkan detail internal (SR-20).
- [ ] Tidak ada dependency baru di luar `docs/rules/dependencies.md`.

## API dan Database
- [ ] `user_id` diambil dari JWT, bukan dari input (SR-07).
- [ ] Tabel baru punya RLS dan tes pgTAP (SR-08).
- [ ] Query lewat sqlc, tanpa merangkai string SQL.
- [ ] Endpoint baru punya rate limit, batas body, dan ada di OpenAPI (SR-16).
- [ ] Endpoint yang mengubah data menerima `Idempotency-Key`.

## Kriptografi (review manual wajib)
- [ ] Hanya WebCrypto dan hash-wasm; tidak ada algoritma buatan sendiri (SR-10).
- [ ] Nonce acak baru untuk setiap enkripsi.
- [ ] Data key, passphrase, dan recovery code tidak pernah keluar dalam bentuk terbaca (SR-11).
- [ ] Test vector standar lulus.

## Extension
- [ ] Tidak ada `innerHTML`, `eval`, atau `new Function`.
- [ ] Pesan antar konteks divalidasi; content script tidak memegang token atau kunci.
- [ ] Tidak ada request tambahan ke domain platform (NFR-17).
- [ ] Tidak ada permission baru tanpa persetujuan (SR-24).

## Web
- [ ] Tidak ada `dangerouslySetInnerHTML` dengan data eksternal (SR-02).
- [ ] Header keamanan tidak dilonggarkan tanpa alasan tertulis (SR-03).

## AI dan Rule
- [ ] Teks yang dikirim ke server sudah lewat fungsi sanitasi (SR-14).
- [ ] Output AI divalidasi schema; kandidat rule tidak aktif otomatis (SR-13).
- [ ] Regex dari rule divalidasi terhadap ReDoS (SR-12).

## CI dan Supply Chain
- [ ] Action baru dipin ke commit SHA dan permission `GITHUB_TOKEN` minimal (SR-18).
- [ ] Semua pemindaian keamanan hijau, atau temuan dicatat di VULNERABILITY_REGISTER dengan keputusan.
