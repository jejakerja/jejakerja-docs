# LOGGING AND MONITORING DESIGN

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

## 1. Logging
| Sumber | Tujuan | Format |
|---|---|---|
| API Go | Cloud Logging (stdout) | JSON terstruktur via `log/slog` |
| Extension dan web | Sentry | Event error dan breadcrumb tanpa data pribadi |

Field wajib log API: `time`, `level`, `request_id`, `method`, `route`, `status`, `duration_ms`, `user_hash` (hash satu arah dari user ID), `env`, `version`.

Larangan: lihat `docs/analysis/ERROR_HANDLING_SPECIFICATION.md` bagian 6. Sentry dikonfigurasi dengan `beforeSend` yang menghapus body request, header Authorization, dan URL Gmail.

## 2. Metrik
| Metrik | Sumber | Ambang alert awal |
|---|---|---|
| Error rate 5xx API | Cloud Run | Di atas 5% selama 10 menit |
| Latensi p95 API | Cloud Run | Di atas 1 detik selama 10 menit |
| Umur item tertua di `rule_jobs` | Query worker | Di atas 24 jam |
| Kegagalan verifikasi rule di extension | Sentry | Lebih dari 10 event per jam |
| Uptime `/healthz` | UptimeRobot | 2 kegagalan berturut-turut |
| Biaya GCP | Budget alert | 1 USD dan 5 USD |

## 3. Kanal Alert
Email ke pemilik proyek. Telegram bot dievaluasi setelah MVP.

## 4. Dasar Anomaly Detection (pasca MVP)
Extension menyiapkan counter anonim per platform (`page_seen`, `apply_detected`, `apply_click_without_success`) tetapi pengirimannya nonaktif di MVP sampai fitur anomaly detection masuk scope dan privacy policy diperbarui.

## 5. Dashboard Operasional
Dirancang di Fase 14 (`MONITORING_DASHBOARD_SPEC.md`).
