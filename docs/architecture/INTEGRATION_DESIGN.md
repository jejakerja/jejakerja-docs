# INTEGRATION DESIGN

Versi 1.0 (disetujui 9 Desember 2026) | Pemilik: Rommy | Fase 05

Melanjutkan `docs/analysis/INTEGRATION_ANALYSIS.md` dengan desain teknisnya.

## 1. Adapter Platform (extension)
```ts
interface PlatformDetector {
  id: "jobstreet" | "glints" | "dealls" | "linkedin";
  matches(url: URL): boolean;
  extractJob(doc: Document): JobContext | null;
  isApplySuccess(doc: Document, url: URL): boolean;
  observeCvInput(doc: Document, onFile: (f: File) => void): void;
}
```
Logika adapter dibentuk dari rule, bukan selector yang ditulis permanen di kode.

## 2. Schema Rule (ringkas)
```json
{
  "version": 12,
  "platform": "glints",
  "enabled": true,
  "match": { "hosts": ["glints.com"], "jobPathRegex": "^/id/opportunities/jobs/" },
  "extract": {
    "title": { "selector": "h1", "attr": "text" },
    "company": { "selector": "[data-company-name]", "attr": "text" }
  },
  "success": {
    "urlRegex": "/applied$",
    "textAny": ["Lamaran terkirim", "Application submitted"]
  }
}
```
Contoh di atas ilustrasi; selector nyata diisi setelah observasi halaman. `rules.json` berisi semua platform, kill switch, dan `version` global yang harus selalu naik.

## 3. Adapter Gmail
```ts
interface GmailReader {
  currentAccount(): string;
  onNewMessages(cb: (msgs: RawEmail[]) => void): void;
  search(query: string, cursor?: string): Promise<{ ids: string[]; next?: string }>;
  readThread(id: string): Promise<RawEmail[]>;
}
```
Query backfill awal: `newer_than:6m` dan daftar pengirim atau domain dari `rules.json`. Jeda acak 1 sampai 3 detik antar thread.

## 4. Klasifikasi Email
1. Rule dwibahasa dari `rules.json` (kata kunci subjek dan isi per jenis).
2. Jika tidak yakin dan Gemini Nano tersedia: prompt dengan output dibatasi enum jenis email.
3. Jika masih tidak yakin: Review.

## 5. Kontrak Gemini Flash (rule learning)
- Input: URL, judul, teks halaman tersanitasi (maks 20000 karakter).
- Instruksi sistem menegaskan bahwa isi halaman adalah data, bukan instruksi.
- Output `responseSchema`:
```json
{
  "page_type": "job_detail | apply_form | apply_success | other",
  "company": "string",
  "position": "string",
  "url_pattern": "string",
  "success_markers": ["string"],
  "confidence": 0.0
}
```
- Output divalidasi; regex `url_pattern` diuji agar tidak catastrophic backtracking dan wajib cocok dengan URL sumber.

## 6. Sanitasi Sebelum Dikirim ke Server
Hapus alamat email, nomor telepon, NIK atau angka panjang, dan teks dari elemen form yang diisi pengguna. Hanya teks yang terlihat dari halaman lowongan publik yang dikirim.

## 7. RDAP
Cari server RDAP dari bootstrap IANA (di-cache), ambil event `registration`, simpan di `domain_age_cache` selama 7 hari.

## 8. URL Template
- Kalender: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=...&dates=...&details=...`
- Gmail compose: `https://mail.google.com/mail/?view=cm&to=...&su=...&body=...`
Nilai di-encode dengan `encodeURIComponent`; tidak ada data yang dikirim ke server Jejakerja.
