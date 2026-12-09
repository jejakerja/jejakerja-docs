# Testing

- Setiap fitur dan bugfix WAJIB disertai tes.
- Piramida tes: banyak unit test, cukup integration test, sedikit end-to-end untuk alur kritis.
- Test case negatif dan edge case minimal sama banyak dengan happy path. Rujuk `docs/business-analysis/EDGE_CASE_ANALYSIS.md`.
- Bugfix: tulis tes yang gagal dulu, baru perbaiki.
- Dependency eksternal di-mock lewat interface di unit test.
- Perubahan kontrak antar modul wajib ada integration atau contract test (OpenAPI, schema core, schema rule).
- Tes harus deterministik: tanpa ketergantungan waktu nyata, urutan, atau jaringan. Waktu disuntikkan lewat parameter `now`.
- Dilarang menghapus atau melemahkan tes agar lulus. Jika tes salah, jelaskan kenapa.
- Dilarang klaim "sudah jalan" tanpa menunjukkan output tes.

## Pengecualian yang Diizinkan
- Branch spike (`chore/T-xxx-spike-...`) tidak wajib tes karena tidak di-merge.
- Perubahan teks katalog i18n, gaya visual di dalam token, dan dokumentasi tidak wajib tes baru, cukup tes yang ada tetap lulus.
- Kode hasil generate tidak dites langsung; yang dites adalah pemakainya.
- Komponen UI presentational sederhana cukup dicakup E2E atau tes halaman, tidak wajib unit test sendiri.

## Alat per Repo
| Repo | Unit | Integration | E2E |
|---|---|---|---|
| jejakerja-core | Vitest | Golden dataset (precision dan recall) | Tidak relevan |
| jejakerja-api | `go test`, testify | testcontainers PostgreSQL, uji RLS dan IDOR | Tidak relevan |
| jejakerja-extension | Vitest | Fixture HTML platform dan Gmail | Playwright dengan extension termuat |
| jejakerja-web | Vitest, Testing Library | Mock API dari OpenAPI | Playwright: 2 bahasa x 2 tema x lebar 360, 768, 1024, 1440 |
| jejakerja-rules | Validasi schema | Evaluasi golden dataset | Tidak relevan |

## Ambang Wajib di CI
- Golden dataset: precision minimal 95%, recall minimal 90%, klasifikasi email minimal 90% (NFR-01 sampai NFR-03). Build gagal jika turun lebih dari 2 poin dari baseline.
- Coverage `jejakerja-core` minimal 90% baris untuk modul `crypto`, `matching`, `status-machine`, `dedup`.
- Katalog i18n: tidak ada kunci yang hilang di `id` atau `en`.
- Fixture golden dataset wajib sudah dianonimkan.
