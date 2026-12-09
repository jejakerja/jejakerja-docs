# DEPENDENCY MATRIX

Versi 1.2 (disetujui 9 Desember 2026, diperbarui CR-08 dan CR-09) | Pemilik: Rommy | Fase 07

## 1. Dependensi Antar Task
| Task | Bergantung pada | Dibutuhkan oleh | Sprint |
|---|---|---|---|
| T-001 | - | T-010, T-04A | S1 |
| T-002 | - | T-033, T-038, T-050 | S1 |
| T-010 | T-001 | T-011, T-012, T-013, T-014, T-020, T-08C, T-093 | S1 |
| T-011 | T-010 | T-085 | S1 |
| T-012 | T-010 | T-040 | S1 |
| T-013 | T-010 | T-041 | S1 |
| T-014 | T-010 | T-030, T-060, T-070 | S1 |
| T-020 | T-010 | T-065 | S1 |
| T-030 | T-014 | T-031, T-032, T-033, T-035, T-036, T-037, T-039 | S1 |
| T-031 | T-030 | T-062, T-071 | S1 |
| T-032 | T-030 | T-034 | S2 |
| T-033 | T-030, T-002 | T-038, T-065 | S2 |
| T-034 | T-032 | T-065 | S2 |
| T-035 | T-030 | T-064 | S2 |
| T-036 | T-030 | - | S3 |
| T-037 | T-030 | T-050 | S2 |
| T-038 | T-002, T-033 | T-051 | S2 |
| T-039 | T-030 | T-06B | S3 |
| T-040 | T-012 | T-042, T-045, T-04A, T-088 | S1 |
| T-041 | T-013 | T-043, T-044, T-046, T-047, T-048, T-087 | S1 |
| T-042 | T-040 | T-043, T-044, T-047, T-061 | S1 |
| T-043 | T-041, T-042 | T-077 | S2 |
| T-044 | T-041, T-042 | T-062, T-071, T-081, T-087 | S1 |
| T-045 | T-040 | - | S3 |
| T-046 | T-041 | - | S3 |
| T-047 | T-041, T-042 | T-049, T-081 | S3 |
| T-048 | T-041 | T-049, T-06B, T-089 | S3 |
| T-049 | T-047, T-048 | T-079 | S4 |
| T-04A | T-040, T-001 | T-086, T-08A, T-091, T-092 | S1 |
| T-050 | T-002, T-037 | T-051 | S2 |
| T-051 | T-050, T-038 | T-063 | S2 |
| T-060 | T-014 | T-061, T-063 | S1 |
| T-061 | T-060, T-042 | T-062 | S1 |
| T-062 | T-031, T-044, T-061 | T-068, T-069, T-06A | S2 |
| T-063 | T-051, T-060 | T-064 | S2 |
| T-064 | T-063, T-035 | - | S2 |
| T-065 | T-020, T-033, T-034 | T-066, T-067 | S2 |
| T-066 | T-065 | - | S3 |
| T-067 | T-065 | - | S3 |
| T-068 | T-062 | T-080 | S3 |
| T-069 | T-062 | - | S3 |
| T-06A | T-062 | - | S3 |
| T-06B | T-039, T-048 | - | S3 |
| T-070 | T-014 | T-071, T-078, T-088 | S2 |
| T-071 | T-070, T-031, T-044 | T-072, T-074, T-075, T-076, T-077 | S2 |
| T-072 | T-071 | T-073 | S3 |
| T-073 | T-072 | - | S4 |
| T-074 | T-071 | - | S3 |
| T-075 | T-071 | - | S3 |
| T-076 | T-071 | - | S3 |
| T-077 | T-071, T-043 | T-080, T-082 | S4 |
| T-078 | T-070 | - | S3 |
| T-079 | T-049 | - | S4 |
| T-080 | T-068, T-077 | T-084, T-091 | S4 |
| T-081 | T-044, T-047 | T-08B | S4 |
| T-082 | T-077 | - | S4 |
| T-083 | - | - | S4 |
| T-084 | T-080 | - | S4 |
| T-085 | T-011 | - | S1 |
| T-086 | T-04A | - | S4 |
| T-087 | T-041, T-044 | - | S3 |
| T-088 | T-070, T-040 | - | S3 |
| T-089 | T-048 | - | S3 |
| T-08A | T-04A | - | S4 |
| T-08B | T-081 | - | S4 |
| T-08C | T-010 | - | S2 |
| T-090 | - | - | S2 |
| T-093 | T-010 | - | S1 |
| T-091 | T-04A, T-080 | - | S4 |
| T-092 | T-04A | - | S4 |

## 2. Critical Path
Rantai dependensi terpanjang (42.8 jam kerja berurutan):

T-001 -> T-010 -> T-012 -> T-040 -> T-042 -> T-044 -> T-062 -> T-068 -> T-080 -> T-091

Keterlambatan pada task di rantai ini langsung menggeser selesainya MVP.

## 3. Dependensi Eksternal
| Dependensi | Dibutuhkan oleh | Risiko | Mitigasi |
|---|---|---|---|
| Struktur Gmail web | T-020, T-065, T-066 | R-01 | Spike di Sprint 1 hari pertama; fallback email forwarding |
| Struktur halaman 4 platform | T-050, T-064 | R-02 | Rule remote, kill switch, golden dataset |
| Free tier Supabase (2 project) | T-001, T-041 | Kuota | Cek saat T-001; local Docker jika perlu |
| Cloud Run dan Cloud Scheduler | T-04A | Kuota, billing | Budget alert |
| Kuota Gemini | T-048 | R-08 | Antrian dan retry esok hari |
| Gemini Nano di perangkat | T-067 | Hardware | Fallback ke Review |
| Tester UAT | T-084 | Ketersediaan | Rekrut sejak Sprint 2 |

## 4. Dependensi Antar Repo
1. jejakerja-core harus merilis versi sebelum extension dan web memakainya.
2. Kontrak OpenAPI (T-012) mendahului klien di extension dan web.
3. jejakerja-rules (T-051) mendahului pemuat rule di extension (T-063).
