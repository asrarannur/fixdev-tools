# Fixdev Tools — fixdev.web.id

Source beranda **Fixdev Tools** di [fixdev.web.id](https://fixdev.web.id/) yang dilayani oleh Cloudflare Worker `fixdev-tools`.

## Isi

- `index.html` — halaman beranda Fixdev Tools (Kasir Fixdev & Firmware Studio), termasuk CSS/JS inline, FAQ, dan structured data JSON-LD.
- `robots.txt` — aturan crawler + tautan sitemap.
- `sitemap.xml` — sitemap: `fixdev.web.id`, `kasir.fixdev.web.id`, `pos.fixdev.web.id`, `tools.fixdev.web.id`.
- `og-image.png` — gambar berbagi 1200×630.
- `404.html` — halaman 404 untuk URL yang tidak dikenal.
- `manifest.webmanifest` + `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` — dukungan pemasangan web app.
- `fonts/` — font IBM Plex Sans, IBM Plex Sans Condensed, IBM Plex Mono (woff2 + lisensi OFL).
- `vendor/` — GSAP 3.12.5 + ScrollTrigger (self-hosted, disimpan sebagai `.js.txt` agar diimpor sebagai teks oleh Wrangler lalu disajikan sebagai JavaScript).
- `worker.js` — Worker yang menyajikan file-file di atas sebagai modul teks/data, dengan header keamanan (CSP, `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`).
- `wrangler.toml` — konfigurasi Worker (`name = "fixdev-tools"`, `main = "worker.js"`, aturan modul `Text` untuk `.html`, `.txt`, `.xml`).

## Rute

| Path | Respons |
|---|---|
| `/` | Halaman beranda Fixdev Tools (Kasir Fixdev & Firmware Studio) |
| `/robots.txt` | Aturan crawler + tautan sitemap |
| `/sitemap.xml` | Sitemap: `fixdev.web.id`, `pos.fixdev.web.id`, `tools.fixdev.web.id` |
| `/og-image.png` | Gambar berbagi 1200×630 untuk Open Graph/Twitter |
| `/manifest.webmanifest` | Manifest web app (nama, tema, ikon) |
| `/icon-192.png`, `/icon-512.png`, `/apple-touch-icon.png` | Ikon perangkat |
| `/fonts/*.woff2` | Font self-hosted IBM Plex (cache immutable) |
| `/api/status` | Cek status `pos.fixdev.web.id` & `tools.fixdev.web.id` dari sisi Worker (JSON) |
| lainnya | Halaman 404 dengan status HTTP 404 |

Route kustom `fixdev.web.id` dikelola di dashboard Cloudflare (Workers & Pages → `fixdev-tools` → Domains & Routes).

## SEO & aksesibilitas

- Title, meta description, canonical, Open Graph/Twitter (termasuk `og-image.png`), dan `theme-color` terang/gelap.
- Font IBM Plex dan GSAP/ScrollTrigger di-self-host (tanpa CDN eksternal) dengan `font-display: swap` dan preload font utama.
- JSON-LD: `WebSite`, `Organization`, `ItemList` (Kasir Fixdev & Firmware Studio sebagai `SoftwareApplication`), dan `FAQPage` yang sesuai dengan FAQ terlihat di halaman.
- Skip-link “Lewati ke konten utama”, `aria-live` pada status tool & tombol salin, dukungan `prefers-reduced-motion`, dan tema terang/gelap.

## Deploy

### Otomatis dari GitHub (GitHub Actions)

Workflow `.github/workflows/deploy.yml` menjalankan `wrangler deploy` ke Worker `fixdev-tools` setiap push ke `main`. Secret yang dibutuhkan di repo:

- `CLOUDFLARE_API_TOKEN` — token scoped untuk Worker `fixdev-tools` (Individual Workers Editor + Workers Routes Write)
- `CLOUDFLARE_ACCOUNT_ID` — `9779644ba4a9dd9048170eac793215c2`

Deploy juga bisa dipicu manual dari tab Actions → **Deploy Worker** → Run workflow.

### Manual

```bash
npx wrangler deploy
```

Perlu login Cloudflare (`npx wrangler login`) atau `CLOUDFLARE_API_TOKEN` dengan izin Workers Scripts.

## Catatan

Kode diimpor dari Cloudflare Quick Edit versi `d9772086` (2 Desember 2026). Struktur dipecah menjadi `index.html`, `robots.txt`, `sitemap.xml`, dan `worker.js`, lalu ditambah perbaikan SEO/aksesibilitas.
