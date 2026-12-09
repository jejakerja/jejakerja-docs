# Aturan Database dan API

## Migrasi
- Semua perubahan skema lewat golang-migrate di `jejakerja-api/db/migrations`, dengan file `up` dan `down`.
- Pola expand lalu contract: tambah kolom atau tabel baru dulu, pindahkan pemakaian, baru hapus yang lama di rilis berikutnya.
- Migrasi diuji di lokal, lalu staging, baru production. Dilarang mengubah skema langsung dari dashboard Supabase.
- Migrasi yang mengunci tabel besar atau menghapus data adalah perubahan tingkat 2 dan butuh rencana rollback.

## Skema
- Setiap tabel: primary key UUID, `created_at`, dan RLS aktif dengan kebijakan tertulis di migrasi yang sama.
- Nama tabel dan kolom `snake_case`, tabel jamak.
- Foreign key ke `auth.users` memakai `ON DELETE CASCADE` untuk data pengguna dan `ON DELETE SET NULL` untuk laporan (BR-63).
- Tidak ada kolom yang menyimpan data lamaran terbaca (ADR-004).

## Query
- Semua query lewat sqlc. Dilarang merangkai SQL dengan string.
- Daftar data selalu memakai batas dan kursor; tidak ada query tanpa `LIMIT` untuk data pengguna.
- Query di dalam loop dihindari; pakai batch.

## API
- Endpoint baru wajib ada di `openapi.yaml` lebih dulu, lalu diimplementasi.
- Respons error memakai RFC 9457 dengan kode dari katalog error.
- Endpoint yang mengubah data menerima `Idempotency-Key`.
- Setiap endpoint punya rate limit dan batas ukuran body.
