# Arsitektur

## Prinsip
- Sederhana dulu. Jangan menambah abstraksi untuk kebutuhan yang belum ada di backlog (YAGNI). Interface dibuat ketika ada minimal dua implementasi atau dibutuhkan untuk tes.
- Arsitektur melayani masalah nyata, bukan tren. Setiap pattern atau layer baru wajib menjelaskan masalah yang diselesaikan dan trade-off-nya.
- Acuan utama: `docs/architecture/SYSTEM_ARCHITECTURE.md` dan ADR di `docs/architecture/ADR/` (repo jejakerja-docs).

## Batasan Tetap Jejakerja (tidak boleh dilanggar tanpa ADR baru)
1. Data lamaran hanya disimpan di server sebagai ciphertext (ADR-004). Server tidak pernah menerima isi email, data lamaran terbaca, passphrase, recovery code, atau data key.
2. Matching, mesin status, dedup, dan skor risiko berjalan di klien lewat `jejakerja-core`.
3. Rule berisi data saja, bertanda tangan Ed25519, tanpa kode yang dieksekusi (ADR-008).
4. Extension pasif: tidak membuat request tambahan, klik otomatis, atau injeksi UI di halaman platform job (NFR-17).
5. Gmail dibaca lewat Gmail web, bukan Gmail API (ADR-005).

## Batas Modul
- Setiap modul punya satu tanggung jawab jelas dan API publik (`index.ts` atau package Go yang diekspor).
- Modul lain hanya boleh memakai API publik, dilarang mengakses internal modul lain.
- Arah dependency satu arah: UI, framework, dan I/O bergantung ke logika bisnis, bukan sebaliknya.
- `jejakerja-core` murni: tanpa akses DOM, `chrome.*`, jaringan, atau penyimpanan. I/O diberikan lewat parameter atau interface.
- Di API Go: `http` ke `service` ke `repository`. Service tidak mengimpor Fiber; repository tidak berisi aturan bisnis.
- Dilarang circular dependency.

## Kontrak
- OpenAPI di `jejakerja-api/api/openapi.yaml`, schema data di `jejakerja-core`, schema rule di `jejakerja-rules/schema/` adalah kontrak.
- Perubahan breaking wajib versioning (`/v2` atau field baru opsional dengan masa transisi) dan persetujuan.
- Perubahan skema database wajib lewat migrasi golang-migrate yang punya file `down`.

## Dependency Eksternal
- Library di `dependencies.md` boleh dipakai langsung. Library lain adalah perubahan tingkat 2 (lihat `ai-agent.md`): sertakan alasan, alternatif, ukuran bundle, status maintenance, dan lisensi.
- Extension sangat sensitif terhadap ukuran dan permission; setiap permission baru butuh persetujuan.

## Keputusan
- Keputusan arsitektur dicatat sebagai ADR di `jejakerja-docs/docs/architecture/ADR/ADR-NNN-judul.md`: konteks, keputusan, alternatif, konsekuensi.
