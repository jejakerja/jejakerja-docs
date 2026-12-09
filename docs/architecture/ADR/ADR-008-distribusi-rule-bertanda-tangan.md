# ADR-008: Distribusi rule bertanda tangan lewat Supabase Storage

Status: Accepted | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Rule harus bisa diperbarui tanpa rilis extension, aman dari manipulasi, dan murah.

## Keputusan
CI di jejakerja-rules memvalidasi rule terhadap JSON schema dan golden dataset, menandatanganinya dengan Ed25519, lalu mengunggah rules.json dan rules.json.sig ke bucket publik Supabase Storage. Kunci publik ditanam di extension. Kunci privat hanya ada di GitHub Secrets repo rules.

## Konsekuensi
Tidak ada remote code. Rotasi kunci membutuhkan rilis extension.

## Alternatif yang Dipertimbangkan
GitHub raw (batas rate); disajikan lewat API Go (menambah beban cold start).
