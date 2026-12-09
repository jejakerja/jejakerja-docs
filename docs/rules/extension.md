# Aturan Khusus Chrome Extension (Manifest V3)

## Service Worker (background)
- Service worker bisa dimatikan Chrome kapan saja. Dilarang menyimpan state penting hanya di variabel memori; simpan di `chrome.storage` atau IndexedDB.
- Event listener didaftarkan di level atas file, bukan di dalam callback async.
- Timer panjang memakai `chrome.alarms`, bukan `setTimeout` atau `setInterval`.
- Pekerjaan panjang (backfill) memakai checkpoint agar bisa dilanjutkan setelah service worker hidup lagi.

## Pesan Antar Konteks
- Setiap pesan antara content script, popup, onboarding, dan background punya tipe dan divalidasi schema di penerima.
- Content script tidak memegang token, data key, atau akses API; hanya mengirim hasil ekstraksi ke background.
- Background menolak pesan dari origin atau sender yang tidak dikenal.

## Content Script
- Pasif (NFR-17): hanya membaca DOM. Dilarang `fetch` ke domain platform, klik otomatis, mengisi form, atau menyuntikkan elemen ke halaman platform job dan Gmail.
- Anggaran performa: total kerja per perubahan DOM di bawah 100 ms (NFR-05). `MutationObserver` wajib di-throttle atau di-debounce.
- Selector dan teks penanda diambil dari rule, bukan ditulis permanen di kode.
- Dilarang memakai `innerHTML` atau `eval`; baca dengan `textContent` dan atribut.

## Gmail
- Hanya akun Gmail yang dipilih pengguna yang dibaca (BR-18).
- Hanya email dari pengirim di daftar rule yang dibuka (BR-10).
- Backfill memakai jeda acak 1 sampai 3 detik antar thread dan berhenti saat terdeteksi pembatasan.

## Permission dan Kebijakan
- Permission mengikuti `SECURITY_ARCHITECTURE.md` bagian 4. Permission atau host baru adalah perubahan tingkat 2.
- Tidak ada remote code: semua JavaScript dikemas di build. Rule dari server hanya data.
- Teks deskripsi dan pengungkapan data harus sesuai dengan perilaku nyata (kebijakan Chrome Web Store).

## Build dan Lingkungan
- Build per mode: `development`, `staging`, `production`, dengan nama, ikon, URL API, dan client ID OAuth berbeda.
- ID extension staging dan production dicatat di dokumen infrastruktur, karena dipakai untuk CORS dan redirect OAuth.
