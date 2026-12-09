# ADR-012: Web di Vercel dengan Next.js

Status: Accepted | Tanggal: 8 Desember 2026 | Pemutus: Rommy

## Konteks
Landing butuh SEO; dashboard butuh interaktivitas.

## Keputusan
Next.js App Router, Tailwind, shadcn/ui, di-deploy ke Vercel. Dashboard dirender di klien karena dekripsi terjadi di browser.

## Konsekuensi
Preview deployment otomatis per Pull Request.

## Alternatif yang Dipertimbangkan
Cloudflare Pages; Vite SPA.
