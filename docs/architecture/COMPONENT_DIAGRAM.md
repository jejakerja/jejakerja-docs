# COMPONENT DIAGRAM

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

## 1. jejakerja-core
```mermaid
flowchart LR
  subgraph core
    SCH[schema: Application, ReviewItem, Settings, CvVersion, Rule]
    CR[crypto: keygen, wrap, encrypt, decrypt]
    NM[normalize: nama perusahaan, posisi]
    MT[matching: kandidat, skor, keputusan]
    SM[status-machine: transisi, invariant]
    DD[dedup]
    RK[risk: sinyal dan level]
    RV[rule-validator: schema + Ed25519]
    CL[email-classifier: rule dwibahasa]
    I18N[i18n: katalog pesan id dan en]
    TK[tokens: warna terang dan gelap]
  end
  MT --> NM
  MT --> SM
  DD --> NM
  CL --> SCH
  RV --> SCH
```
Setiap modul murni (tanpa I/O) agar mudah diuji dengan golden dataset.

## 2. jejakerja-extension
| Komponen | Tanggung jawab | Bergantung pada |
|---|---|---|
| platform-detectors | Adapter per platform: ekstraksi lowongan, penanda sukses, input file CV | rule, core.schema |
| gmail-reader | Adapter Gmail: daftar email, isi thread, pencarian backfill | core.email-classifier |
| bg/router | Validasi pesan dari content script | core.schema |
| bg/pipeline | Klasifikasi, matching, status, dedup | core |
| bg/vault | Enkripsi dan penyimpanan lokal (IndexedDB) | core.crypto |
| bg/sync | Antrian, idempotency key, backoff, konflik | api-client |
| bg/rules | Unduh, verifikasi, cache, kill switch | core.rule-validator |
| bg/nano | Wrapper Prompt API dan fallback | |
| bg/scheduler | `chrome.alarms`: ghosted, follow-up, update rule | bg/pipeline |
| ui/popup, ui/onboarding, ui/options | Antarmuka | bg via messaging |
| api-client | Klien hasil generate dari OpenAPI | |

## 3. jejakerja-web
| Komponen | Tanggung jawab |
|---|---|
| app/(landing) | Landing, privacy policy, ToS, sanggahan perusahaan |
| app/(dashboard) | Ringkasan, tabel, kanban, detail, Review, funnel, versi CV, pengaturan |
| app/(admin) | Kandidat rule, laporan lowongan, sanggahan; hanya peran admin |
| lib/vault | Unlock dan dekripsi memakai core.crypto |
| lib/api-client | Klien OpenAPI |

## 4. jejakerja-api
```mermaid
flowchart LR
  H[http: Fiber router + middleware] --> AU[auth: verifikasi JWT]
  H --> RL[ratelimit]
  H --> VA[validation]
  H --> SV[services]
  SV --> RP[repository: sqlc]
  SV --> GM[gemini client]
  SV --> RD[rdap client]
  W[worker: rule jobs] --> SV
  RP --> PG[(PostgreSQL)]
```
Paket Go: `cmd/api`, `internal/http`, `internal/auth`, `internal/ratelimit`, `internal/service`, `internal/repository`, `internal/gemini`, `internal/rdap`, `internal/worker`, `db/migrations`, `db/queries`.

## 5. jejakerja-rules
| Isi | Fungsi |
|---|---|
| `schema/rule.schema.json` | JSON schema rule |
| `platforms/*.json` | Rule per platform |
| `config/killswitch.json` | Status per platform |
| `fixtures/` | Golden dataset teranonimkan |
| `scripts/` | Validasi, evaluasi precision dan recall, tanda tangan, unggah |
