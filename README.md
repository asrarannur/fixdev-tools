# Fixdev Tools — fixdev.web.id

Source beranda **Fixdev Tools** di [fixdev.web.id](https://fixdev.web.id/) yang dilayani oleh Cloudflare Worker `fixdev-tools`.

## Isi

- `worker.js` — seluruh Worker: beranda (`/`), `robots.txt`, dan `sitemap.xml`.
- `wrangler.toml` — konfigurasi Worker (`name = "fixdev-tools"`, `main = "worker.js"`).

## Rute

| Path | Respons |
|---|---|
| `/` | Halaman beranda Fixdev Tools (Kasir Fixdev & Firmware Studio) |
| `/robots.txt` | Aturan crawler + tautan sitemap |
| `/sitemap.xml` | Sitemap: `fixdev.web.id`, `pos.fixdev.web.id`, `tools.fixdev.web.id` |

Route kustom `fixdev.web.id` dikelola di dashboard Cloudflare (Workers & Pages → `fixdev-tools` → Domains & Routes).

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

Kode diimpor dari Cloudflare Quick Edit versi `d9772086` (2 Desember 2026) tanpa perubahan perilaku.
