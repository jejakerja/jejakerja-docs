# DEFINITION OF DONE

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 07

Sebuah item dianggap selesai jika semua poin berikut terpenuhi. Daftar ini sama dengan bagian "Definisi selesai" di `CLAUDE.md` setiap repo.

## Implementasi
- [ ] Sesuai requirement, business rules, dan ADR yang disetujui.
- [ ] Mengikuti `docs/rules/` (code quality, arsitektur, keandalan, keamanan, UI).
- [ ] Unhappy path dari `docs/rules/reliability.md` ditangani.
- [ ] Tidak ada duplikasi logika bisnis di luar `jejakerja-core`.
- [ ] Kontrak publik tidak rusak, atau perubahan breaking sudah disetujui dan diversi.

## Kualitas
- [ ] Tes relevan ditambahkan atau diperbarui, termasuk kasus negatif, dan lulus. Output tes ditunjukkan.
- [ ] Lint, type check, build, dan security scan di CI lulus.
- [ ] Golden dataset tidak turun di bawah ambang (jika menyentuh deteksi atau klasifikasi).
- [ ] Katalog i18n lengkap di `id` dan `en` (jika menyentuh UI).
- [ ] UI dicek di tema terang dan gelap serta lebar 360, 768, 1024, 1440 px (jika menyentuh UI).
- [ ] Tidak ada defect blocker atau critical yang terbuka tanpa keputusan risiko formal.

## Review dan Dokumentasi
- [ ] Self-review dengan checklist ini; review manual mendalam untuk kripto, auth, RLS, permission, dan migrasi.
- [ ] Acceptance criteria diverifikasi di staging, dengan bukti (screenshot, log, atau output tes).
- [ ] Traceability matrix diperbarui (kolom Implementasi dan Test).
- [ ] ADR ditulis bila ada keputusan arsitektur baru.
- [ ] Ringkasan PR: apa, kenapa, dampak, risiko tersisa.
