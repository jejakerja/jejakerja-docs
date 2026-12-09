# DATA FLOW DIAGRAM

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 04

Level 0 ada di `SYSTEM_BOUNDARY.md`. Dokumen ini berisi Level 1 per alur.

## DFD-01 Deteksi Apply
```mermaid
flowchart LR
  P[Halaman platform] -->|DOM| CS[Content script]
  CS -->|konteks lowongan, penanda sukses| BG[Background worker]
  BG --> R{Rule cocok?}
  R -->|ya| M[Deduplikasi]
  M --> E[Enkripsi AES-GCM]
  E --> Q[(Antrian lokal)]
  Q -->|ciphertext| API[API]
  API --> DB[(applications_encrypted)]
```

## DFD-02 Pemrosesan Email
```mermaid
flowchart LR
  G[Gmail web] -->|email dari pengirim lowongan| CS[Content script Gmail]
  CS -->|subjek, pengirim, isi, thread| BG[Background worker]
  BG --> C[Klasifikasi rule]
  C -->|tidak yakin| N[Gemini Nano]
  C --> MT[Matching]
  N --> MT
  MT -->|yakin| ST[Mesin status]
  MT -->|ragu| RV[(Antrian Review lokal)]
  ST --> E[Enkripsi]
  E --> API[API]
  API --> DB[(Database)]
```
Isi email berhenti di background worker. Yang keluar dari perangkat hanya hasil ekstraksi terenkripsi.

## DFD-03 Dashboard
```mermaid
flowchart LR
  API[API] -->|ciphertext| D[Dashboard]
  K[Kunci: passkey atau passphrase] --> D
  D --> DEC[Dekripsi di browser]
  DEC --> V[Tabel, kanban, funnel]
```

## DFD-04 Rule Learning
```mermaid
flowchart LR
  CS[Content script] -->|URL, judul, teks publik| S[Sanitasi data pribadi]
  S --> API[API]
  API --> X{Pola sudah punya rule?}
  X -->|ya| RET[Kembalikan rule]
  X -->|tidak| JQ[(Tabel antrian)]
  JQ --> W[Worker terjadwal]
  W --> F[Gemini Flash]
  F -->|JSON kandidat| CR[(rule_candidates)]
  CR -->|BR-40 terpenuhi| PUB[Publikasi rule bertanda tangan]
  PUB --> EXT[Extension semua pengguna]
```

## DFD-05 Laporan Lowongan Palsu
```mermaid
flowchart LR
  U[Pengguna] -->|bukti, URL lowongan| API[API]
  API --> CHK{Umur akun minimal 7 hari, belum pernah lapor}
  CHK -->|lolos| DB[(scam_reports)]
  DB --> T{3 akun berbeda atau review admin}
  T -->|ya| L[Label publik lowongan]
  L --> EXT[Extension pengguna lain]
```

## Kamus Data Ringkas
| Data | Lokasi | Bentuk |
|---|---|---|
| Lamaran, timeline, versi CV | Extension, database | Terenkripsi di database |
| Isi email | Hanya memori extension saat diproses | Tidak disimpan |
| Antrian Review | Extension, database | Terenkripsi |
| Kunci data | Perangkat pengguna | Dibungkus passkey atau passphrase; salinan terbungkus di database |
| Rule | Repo rules, extension | Publik, bertanda tangan |
| Alias perusahaan | Database | Publik |
| Laporan lowongan palsu | Database | Teks bukti, ID akun pelapor |
| Antrian rule learning | Database | Teks halaman publik, dihapus setelah diproses |
