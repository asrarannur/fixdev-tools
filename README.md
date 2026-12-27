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

### Otomatis dari GitHub (Workers Builds)

Hubungkan repo ini di dashboard Cloudflare: Worker `fixdev-tools` → Settings → Builds & deployments → Connect to Git, pilih repo `asrarannur/fixdev-tools` dan branch `main`. Setiap push ke `main` akan membangun dan menerbitkan Worker.

### Manual

```bash
npx wrangler deploy
```

Perlu login Cloudflare (`npx wrangler login`) atau `CLOUDFLARE_API_TOKEN` dengan izin Workers Scripts.

## Catatan

Kode diimpor dari Cloudflare Quick Edit versi `d9772086` (2 Desember 2026) tanpa perubahan perilaku.
