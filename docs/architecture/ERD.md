# ERD

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

## 1. ERD Server (PostgreSQL)
```mermaid
erDiagram
  AUTH_USERS ||--|| USER_PROFILE : has
  AUTH_USERS ||--|| USER_KEYS : has
  AUTH_USERS ||--o{ VAULT_ITEMS : owns
  AUTH_USERS ||--o{ RULE_CONFIRMATIONS : gives
  AUTH_USERS ||--o{ DETECTION_REPORTS : submits
  AUTH_USERS ||--o{ SCAM_REPORTS : submits
  AUTH_USERS ||--o{ IDEMPOTENCY_KEYS : uses
  COMPANIES ||--o{ COMPANY_ALIASES : has
  RULE_JOBS ||--o| RULE_CANDIDATES : produces
  RULE_CANDIDATES ||--o{ RULE_CONFIRMATIONS : receives
  SCAM_LABELS ||--o{ SCAM_REPORTS : aggregates
  SCAM_LABELS ||--o{ SCAM_DISPUTES : receives

  VAULT_ITEMS {
    uuid id PK
    uuid user_id FK
    text item_type
    bytea ciphertext
    bytea nonce
    bigint version
    timestamptz server_updated_at
    boolean deleted
  }
  USER_KEYS {
    uuid user_id PK
    int key_version
    bytea wrapped_by_passphrase
    bytea wrapped_by_recovery
  }
  RULE_CANDIDATES {
    uuid id PK
    text domain
    jsonb rule
    text status
    int confirmations
  }
  SCAM_REPORTS {
    uuid id PK
    text job_url_hash
    uuid reporter_id FK
    text status
  }
```

## 2. Model Data Klien (isi ciphertext, didefinisikan di jejakerja-core)
```mermaid
erDiagram
  APPLICATION ||--o{ TIMELINE_EVENT : has
  APPLICATION }o--o| CV_VERSION : uses
  APPLICATION ||--o{ LINKED_THREAD : has
  REVIEW_ITEM }o--o{ APPLICATION : proposes
  APPLICATION {
    uuid id
    string company_name
    uuid company_id
    string position
    string platform
    string job_url
    string source
    string status
    datetime applied_at
    int risk_level
  }
  TIMELINE_EVENT {
    string from_status
    string to_status
    string source
    datetime at
  }
  CV_VERSION {
    uuid id
    string sha256
    string file_name
    int size
  }
  REVIEW_ITEM {
    uuid id
    string email_type
    string status
  }
```
Setiap entitas klien disimpan sebagai satu `vault_items` sesuai `item_type`. Timeline dan thread disimpan di dalam item `application`.
