# Clean Code dan DRY

Berlaku untuk semua repo Jejakerja (Go dan TypeScript). Angka di bawah adalah panduan, bukan hukum. Melanggar panduan boleh jika hasilnya lebih mudah dibaca, dengan alasan singkat di komentar atau deskripsi PR.

## Keterbacaan
- Target: dipahami orang lain dalam 30 detik.
- Nama menjelaskan niat. Boolean diawali `is`, `has`, `can`, `should` (Go: `Is`, `Has`, `Can`, `Should` untuk yang diekspor).
- Satu fungsi satu tanggung jawab.
- Panduan ukuran:
  | Jenis | Panduan |
  |---|---|
  | Fungsi biasa (Go, TS) | Kurang dari 40 baris |
  | Komponen React | Kurang dari 150 baris; pecah jika lebih |
  | Parameter | Maksimal 3; lebih dari itu pakai struct atau objek opsi. `ctx context.Context` di Go tidak dihitung |
  | Nesting | Maksimal 2 level, pakai guard clause |
- Pengecualian ukuran: kode hasil generate (sqlc, klien OpenAPI), tabel tes (table-driven test), file konfigurasi, katalog i18n, dan data rule.
- Dilarang one-liner "pintar", magic number atau magic string (pakai konstanta bernama), dan error yang ditelan diam-diam (`catch {}` kosong atau `_ = err` tanpa alasan).
- Komentar menjelaskan KENAPA, bukan APA.
- Hapus kode mati, import tak terpakai, `console.log`, dan `fmt.Println` debug sebelum PR.

## DRY
- Cari implementasi yang ada sebelum membuat baru, termasuk di `@jejakerja/core`.
- Logika yang sama di 3 tempat atau lebih WAJIB diekstrak. Dua tempat boleh dibiarkan jika belum jelas polanya.
- DRY untuk pengetahuan bisnis, bukan kode yang kebetulan mirip. Dua hal dengan alasan berubah yang berbeda tetap dipisah.
- Logika bisnis yang dipakai extension dan web (matching, status, dedup, risiko, kripto, schema, i18n, token) hanya boleh ada di `jejakerja-core` (ADR-007).
- Pengecualian yang disengaja: API Go dan core TypeScript boleh punya validasi input yang mirip, karena keduanya batas sistem yang berbeda.
- Jika DRY merusak keterbacaan atau menciptakan coupling antar modul, keterbacaan dan independensi modul menang.

## Konsistensi
- Ikuti konvensi yang sudah ada, meski ada cara lain yang lebih disukai. Usulan mengubah konvensi dibuat sebagai PR terpisah.
- TypeScript `strict: true`. Dilarang `any`, `as unknown as`, dan `@ts-ignore` tanpa alasan tertulis di komentar. Untuk data dari luar, pakai `unknown` lalu validasi dengan Zod.
- Go: `gofmt`, `golangci-lint`, error dibungkus dengan `fmt.Errorf("operasi: %w", err)`, tidak memakai `panic` untuk alur normal.
- Nama file: TypeScript `kebab-case.ts`, komponen React `PascalCase.tsx`, Go `snake_case.go`.
- Bahasa kode dan komentar: Inggris untuk identifier; komentar boleh Indonesia atau Inggris, konsisten per file.
