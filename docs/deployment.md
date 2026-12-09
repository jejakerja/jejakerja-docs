# Deployment

Versi 0.1 (draf, diuji saat Sprint 1 dan Sprint 4) | 9 Desember 2026 | Pemilik: Rommy

Langkah di bawah adalah rencana. Setiap langkah ditandai "Belum diuji" sampai dijalankan dan buktinya dicatat.

## 1. Alur Rilis
```mermaid
flowchart LR
  B[Branch feature/fix/chore] --> PR[Pull Request: CI lint, tipe, tes, build, security]
  PR -->|merge| M[main]
  M -->|otomatis| S[Deploy staging]
  S --> Q[Smoke test, E2E, uji manual]
  Q -->|tag vX.Y.Z| T[Pipeline rilis]
  T -->|approval manual| P[Deploy production]
  P --> SM[Smoke test production]
```

## 2. Cara Deploy per Komponen
| Komponen | Staging | Production | Status |
|---|---|---|---|
| jejakerja-api | Merge ke `main`: build image, Trivy, cosign, deploy Cloud Run staging, migrasi staging | Tag `vX.Y.Z`: approval, migrasi production, deploy revisi baru dengan traffic 100% | Belum diuji |
| jejakerja-web | Merge ke `main`: Vercel staging | Tag: approval, promote ke production | Belum diuji |
| jejakerja-extension | Merge ke `main`: artefak zip mode staging | Tag: approval, unggah ke Chrome Web Store (di luar rencana 4 sprint) | Belum diuji |
| jejakerja-rules | Merge ke `main`: validasi, evaluasi, tanda tangan dengan kunci staging, unggah ke bucket staging | Tag: approval, tanda tangan kunci production, unggah | Belum diuji |
| jejakerja-core | Tag prerelease ke GitHub Packages | Tag stabil | Belum diuji |

## 3. Urutan Rilis Lintas Repo
1. jejakerja-core (jika berubah)
2. Migrasi database (bagian expand)
3. jejakerja-api
4. jejakerja-rules
5. jejakerja-web
6. jejakerja-extension
7. Migrasi bagian contract di rilis berikutnya

## 4. Rollback
| Komponen | Langkah | Status uji di staging |
|---|---|---|
| API | Arahkan traffic Cloud Run ke revisi sebelumnya (`gcloud run services update-traffic <SERVICE> --to-revisions=<REVISI_SEBELUMNYA>=100`) | Belum diuji |
| Database | Jalankan migrasi `down` untuk versi terakhir; jika migrasi merusak data, pulihkan dari backup (bagian 5) | Belum diuji |
| Web | Promote deployment Vercel sebelumnya | Belum diuji |
| Rule | Unggah ulang `rules.json` versi sebelumnya dengan nomor versi baru yang lebih tinggi, atau aktifkan kill switch | Belum diuji |
| Extension | Chrome Web Store tidak mendukung rollback langsung: terbitkan versi baru berisi kode versi sebelumnya; kill switch rule sebagai pengaman cepat | Belum diuji |

Rollback dianggap siap hanya jika setiap baris sudah diuji di staging (task T-092).

## 5. Backup dan Restore
| Data | Backup | Uji restore |
|---|---|---|
| PostgreSQL production | Backup Supabase (cek ketersediaan di free tier) atau `pg_dump` mingguan terenkripsi ke bucket privat | Restore ke project staging terpisah, lalu verifikasi jumlah baris dan uji login. Belum diuji |
| Rule | Riwayat Git | Tidak perlu |
| Kode | GitHub | Tidak perlu |

Backup tidak dianggap selesai sebelum restore berhasil diuji.

## 6. Checklist Sebelum Deploy Production
- [ ] Semua tes dan pemindaian di CI hijau untuk tag tersebut.
- [ ] Rilis yang sama sudah berjalan di staging minimal 24 jam tanpa error baru.
- [ ] Migrasi sudah dijalankan dan diuji `down` di staging.
- [ ] Rollback komponen terkait sudah pernah diuji.
- [ ] Release notes ditulis.
- [ ] Approval manual oleh pemilik proyek.
