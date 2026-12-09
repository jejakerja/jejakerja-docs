# Dependency yang Sudah Disetujui

Library di daftar ini boleh dipakai tanpa persetujuan baru (perubahan tingkat 1). Library di luar daftar adalah perubahan tingkat 2: sertakan alasan, alternatif, ukuran, status maintenance, dan lisensi.

| Repo | Library |
|---|---|
| jejakerja-core | zod, hash-wasm, vitest, typescript, tsup |
| jejakerja-api | gofiber/fiber, sqlc, jackc/pgx, golang-migrate, testify, testcontainers-go, golang-jwt atau lestrrat-go/jwx, google.golang.org/genai (klien Gemini), getsentry/sentry-go |
| jejakerja-extension | wxt, react, react-dom, tailwindcss, i18next, react-i18next, @jejakerja/core, @sentry/browser, vitest, @playwright/test, gmail.js (bergantung hasil spike T-020) |
| jejakerja-web | next, react, react-dom, tailwindcss, shadcn/ui beserta dependensi Radix-nya, lucide-react, next-intl, next-themes, @supabase/supabase-js, @jejakerja/core, @sentry/nextjs, vitest, @testing-library/react, @playwright/test |
| jejakerja-rules | ajv, @noble/ed25519, tsx |
| Semua | eslint, prettier, typescript-eslint, eslint-plugin-security, golangci-lint |
| Alat CI (bukan dependency kode) | CodeQL, Semgrep, Gitleaks, OSV-Scanner, govulncheck, Trivy, Syft, cosign, OpenSSF Scorecard, OWASP ZAP, pgTAP |

Aturan tambahan:
- Versi dikunci lewat lockfile (`package-lock.json`, `go.sum`).
- Pembaruan versi mayor adalah perubahan tingkat 2.
- Lisensi yang diterima: MIT, Apache-2.0, BSD, ISC, SIL OFL (font). Lisensi lain butuh persetujuan.
- Nama paket yang tercantum di sini harus dicek ulang saat instalasi; jangan memasang paket dengan nama mirip dari sumber tidak resmi.
