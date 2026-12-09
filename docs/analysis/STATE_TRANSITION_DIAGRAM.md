# STATE TRANSITION DIAGRAM

Versi 1.0 (disetujui 8 Desember 2026) | Pemilik: Rommy | Fase 04

## ST-01 Lamaran
Aturan: BR-20 sampai BR-26.
```mermaid
stateDiagram-v2
  [*] --> applied
  applied --> assessment: email assessment
  applied --> interview: email interview
  applied --> offer: email offer
  applied --> rejected: email rejection
  applied --> ghosted: 30 hari tanpa kabar
  assessment --> interview
  assessment --> offer
  assessment --> rejected
  assessment --> ghosted: 30 hari tanpa kabar
  interview --> interview: tahap lanjutan
  interview --> offer
  interview --> rejected
  ghosted --> assessment: email baru
  ghosted --> interview: email baru
  ghosted --> offer: email baru
  ghosted --> rejected: email baru
  applied --> withdrawn: manual
  assessment --> withdrawn: manual
  interview --> withdrawn: manual
  offer --> [*]
  rejected --> [*]
  withdrawn --> [*]
```
Invariant:
1. Transisi mundur dari sumber otomatis tidak dijalankan; dibuat item Review.
2. Pengguna boleh mengatur status apa pun secara manual (BR-24).
3. Setiap transisi menambah satu entri timeline.

## ST-02 Item Review
```mermaid
stateDiagram-v2
  [*] --> open
  open --> resolved_linked: pengguna memilih lamaran
  open --> resolved_new: pengguna membuat lamaran baru
  open --> dismissed: pengguna mengabaikan
  resolved_linked --> [*]
  resolved_new --> [*]
  dismissed --> [*]
```

## ST-03 Kandidat Rule
```mermaid
stateDiagram-v2
  [*] --> queued
  queued --> processing: worker mengambil
  processing --> candidate: AI berhasil
  processing --> failed: error atau output tidak valid
  failed --> queued: retry, maksimal 3 kali
  candidate --> active: BR-40 terpenuhi
  candidate --> rejected: ditolak admin
  active --> disabled: kill switch atau diganti
  disabled --> active: admin mengaktifkan ulang
```

## ST-04 Laporan Lowongan Palsu
```mermaid
stateDiagram-v2
  [*] --> submitted
  submitted --> pending: lolos validasi
  submitted --> invalid: tanpa bukti atau akun kurang dari 7 hari
  pending --> labeled: 3 akun berbeda atau admin setuju
  pending --> dismissed: admin menolak
  labeled --> disputed: sanggahan perusahaan
  disputed --> labeled: sanggahan ditolak
  disputed --> revoked: sanggahan diterima
```

## ST-05 Backfill
```mermaid
stateDiagram-v2
  [*] --> idle
  idle --> running: pengguna memulai
  running --> paused: tab ditutup atau pengguna menjeda
  paused --> running: dilanjutkan dari checkpoint
  running --> completed
  running --> error: Gmail berubah atau dibatasi
  error --> running: coba lagi
```

## ST-06 Item Sinkronisasi
```mermaid
stateDiagram-v2
  [*] --> pending
  pending --> sending
  sending --> synced: 2xx
  sending --> pending: gagal jaringan, backoff
  sending --> conflict: versi server lebih baru
  conflict --> synced: BR-26 diterapkan
```
