# Paket Prompt Google Stitch untuk Jejakerja

## Cara Pakai
1. Buat project baru di Stitch, impor `DESIGN.md` dari folder ini sebagai design system.
2. Unggah referensi visual dari `../v1.1/png/`: `ui-dashboard.png`, `ui-extension-popup.png`, `ui-lamaran-detail.png`, `ui-mobile.png`.
3. Jalankan prompt satu per satu sesuai urutan. Satu prompt untuk satu layar.
4. Setelah setiap layar jadi, cek: warna sesuai DESIGN.md, tombol #4B66D9, label status bahasa Indonesia, tidak ada nama perusahaan asli.
5. Jika menyimpang, perbaiki dengan prompt lanjutan, contoh: "Use exactly the colors from DESIGN.md, buttons must be #4B66D9 with white text."
6. Ekspor PNG ke `jejakerja-brand-kit/v1.2/stitch/` dengan nama sesuai ID prompt (contoh `S-01-ringkasan.png`). Ekspor ke Figma opsional.
7. Kode hasil Stitch hanya referensi visual, tidak disalin ke repo (lihat `docs/ui-ux/DESIGN_HANDOFF.md`).

Prompt ditulis dalam bahasa Inggris agar instruksi lebih dipatuhi, sedangkan semua teks UI tetap bahasa Indonesia.

Prefiks yang ditempel di awal setiap prompt:
> Follow the Jejakerja DESIGN.md strictly. All UI copy in Indonesian. Use fictional company names only.

## A. Dashboard Web (desktop 1440px)
| ID | Prompt |
|---|---|
| S-01 | Desktop dashboard home "Ringkasan". Sidebar with menu, "Ringkasan" selected, "Perlu dicek" with badge 3. Header "Halo, selamat datang kembali" with subtitle "Semua lamaranmu tercatat otomatis dari 5 sumber", search field and primary button "+ Tambah manual". Four stat cards: Total lamaran 24, Dalam proses 9, Interview 3, Tanpa kabar 5 (with "Perlu follow-up"). Kanban with six columns: Dilamar, Tes, Interview, Ditawari, Ditolak, Tanpa kabar, each card shows position, company, status badge and platform name. Match the reference image. |
| S-02 | Desktop "Semua lamaran" page: filter bar (status, platform, date range, search), data table with columns Posisi, Perusahaan, Platform, Status, Dilamar, Terakhir diperbarui, pagination, and a bulk action bar. Include one row selected. |
| S-03 | Desktop application detail page for "Frontend Developer" at "PT Contoh Teknologi" via Glints, status Interview. Action buttons: Buka lowongan, Ubah status, Tulis follow-up, primary "Tambah ke Google Calendar". Left: timeline (Interview from email, Tes from Glints email, Dilamar detected on Glints). Right: info card (Versi CV, Risiko lowongan Aman, Jadwal berikutnya, Catatan textarea) and a small card "Data lamaran ini terenkripsi". |
| S-04 | Desktop "Perlu dicek" page: list of items where the system is unsure which application an email belongs to. First item expanded with sender, date, Interview badge, email subject and snippet, question "Untuk lamaran yang mana?" with two radio options, buttons Simpan, Buat lamaran baru, Abaikan. Two collapsed items below. |
| S-05 | Desktop "Wawasan" page: funnel chart Dilamar to Tes to Interview to Ditawari with conversion percentages, tabs "Per platform" and "Per versi CV", a table comparing CV versions with response rate, and a notice when a CV version has fewer than 15 applications: "Sampel masih sedikit". |
| S-06 | Desktop "Jadwal" page: list of upcoming interviews grouped by date, each with company, position, time in WIB and a button "Tambah ke Google Calendar". Empty state example in a side panel. |
| S-07 | Desktop "Lowongan berisiko" page: list of jobs flagged Waspada or Bahaya with reasons, and a section "Laporanku" listing reports the user submitted with status. |
| S-08 | Desktop "Pengaturan" page with sections: Akun, Tampilan (segmented Bahasa: Indonesia or English; Tema: Sistem, Terang, Gelap), Gmail (toggle and selected account), Platform dipantau (toggles), Keamanan (Ganti passphrase, toggle "Ingat di perangkat ini"), Data (Ekspor CSV, JSON), Zona bahaya (Hapus akun, red outlined button). |
| S-09 | Unlock screen: centered card with app icon, title "Buka datamu", passphrase field, checkbox "Ingat di perangkat ini", primary button "Buka", link "Lupa passphrase? Pakai recovery code". |
| S-10 | Dialog "Hapus akun" requiring the user to type HAPUS to confirm, with a clear warning that data cannot be recovered. |

## B. Extension (popup 360px)
| ID | Prompt |
|---|---|
| S-11 | Extension popup on a Glints job page: header with logo and pill "12 lamaran", card "Halaman ini, lowongan di Glints" with position, company, risk badge Waspada and two reasons, secondary button "Laporkan lowongan"; three small stats (Proses, Interview, Tanpa kabar); "Terbaru" list of 3 applications with badges; primary button "Buka dashboard". Match the reference image. |
| S-12 | Extension popup on an unknown company careers page: message "Halaman ini belum dikenali", primary button "Simpan lamaran ini", then the "Terbaru" list. |
| S-13 | Extension popup "Simpan lamaran" form: prefilled fields Posisi, Perusahaan, URL, Tanggal, Status (select), buttons Simpan and Batal. |
| S-14 | Extension popup locked state: icon, text "Masukkan passphrase untuk membuka datamu", passphrase field, button Buka. |
| S-15 | Extension popup when detection for the platform is disabled: notice "Deteksi otomatis untuk platform ini sedang dimatikan. Gunakan Simpan lamaran." |
| S-16 | Extension popup "Laporkan lowongan" form: reason options, evidence textarea (required), info that reports show as "dilaporkan oleh X pengguna", button Kirim laporan. |

## C. Onboarding (tab, kartu 640px)
| ID | Prompt |
|---|---|
| S-17 | Onboarding step 1 of 5 "Selamat datang di Jejakerja": tagline, three bullet points about what is read (job pages when applying, only job-related emails, encrypted data), primary button Mulai. |
| S-18 | Onboarding step 2 of 5: "Masuk dengan Google" button with explanation that only profile and email address are used, no Gmail permission. |
| S-19 | Onboarding step 3 of 5 "Buat passphrase": passphrase and confirm fields, strength meter, note that Jejakerja cannot see the passphrase. |
| S-20 | Onboarding step 4 of 5 "Simpan recovery code kamu". Match the reference image `ui-onboarding.png`. |
| S-21 | Onboarding step 5 of 5 "Mencari lamaran lamamu": backfill progress "Memindai 47 dari 120 email", list of found applications appearing, buttons Jeda and "Lanjutkan di latar belakang". |

## D. Landing (1440px)
| ID | Prompt |
|---|---|
| S-22 | Landing page full: navbar (Fitur, Cara kerja, Keamanan, FAQ, button "Pasang extension"), hero "Lacak setiap lamaran, tanpa input manual." with popup preview, features (Otomatis, Aman, Pelindung pelamar, Asisten), how it works in 3 steps, security section "Datamu hanya milikmu" with what is read and never read, FAQ, footer (Privasi, Ketentuan, Sanggahan perusahaan, Kontak). |
| S-23 | Company dispute page "Sanggahan perusahaan": form with company name, official email, job URL, explanation, submit button, and short explanation of the review process. |

## E. Mobile (375px) dan Varian
| ID | Prompt |
|---|---|
| S-24 | Mobile version of S-01 with bottom navigation, 2-column stat cards, status filter chips and application cards list. |
| S-25 | Mobile version of S-03 application detail with stacked actions. |
| S-26 | Mobile version of S-22 landing, including a note that the extension is installed from Chrome on desktop. |
| S-27 | Dark theme version of S-01 using the dark palette in DESIGN.md. |
| S-28 | Dark theme version of S-11, with all UI copy in English (Applied, Assessment, Interview, Offer, Rejected, No response). |

## F. Admin (desktop)
| ID | Prompt |
|---|---|
| S-29 | Admin page "Kandidat rule": table of AI-generated rule candidates with domain, page type, confidence, confirmations count, status, and buttons Setujui and Tolak. |
| S-30 | Admin page "Laporan lowongan": reports grouped by job URL, report count, evidence preview, status, actions Beri label, Tolak, Cabut label, and a tab for company disputes. |

## Prioritas Jika Kuota Terbatas
1. Wajib sebelum Sprint 2: S-01, S-03, S-04, S-09, S-11, S-12, S-17 sampai S-21, S-24.
2. Sebelum Sprint 3: S-02, S-05 sampai S-08, S-13 sampai S-16, S-22, S-25, S-26.
3. Boleh menyusul: S-10, S-23, S-27 sampai S-30.
