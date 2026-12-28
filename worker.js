import LANDING_HTML from "./index.html";
import ROBOTS from "./robots.txt";
import SITEMAP from "./sitemap.xml";
import NOT_FOUND_HTML from "./404.html";
import MANIFEST from "./manifest.webmanifest";
import OG_IMAGE from "./og-image.png";
import ICON_192 from "./icon-192.png";
import ICON_512 from "./icon-512.png";
import APPLE_TOUCH_ICON from "./apple-touch-icon.png";
import FONT_SANS_VAR from "./fonts/ibm-plex-sans-latin-var.woff2";
import FONT_SANS_CONDENSED_700 from "./fonts/ibm-plex-sans-condensed-700-latin.woff2";
import FONT_MONO_400 from "./fonts/ibm-plex-mono-400-latin.woff2";
import FONT_MONO_500 from "./fonts/ibm-plex-mono-500-latin.woff2";
import FONT_MONO_600 from "./fonts/ibm-plex-mono-600-latin.woff2";
import GSAP from "./vendor/gsap.min.js.txt";
import SCROLL_TRIGGER from "./vendor/ScrollTrigger.min.js.txt";

const FONTS = {
  "/fonts/ibm-plex-sans-latin-var.woff2": FONT_SANS_VAR,
  "/fonts/ibm-plex-sans-condensed-700-latin.woff2": FONT_SANS_CONDENSED_700,
  "/fonts/ibm-plex-mono-400-latin.woff2": FONT_MONO_400,
  "/fonts/ibm-plex-mono-500-latin.woff2": FONT_MONO_500,
  "/fonts/ibm-plex-mono-600-latin.woff2": FONT_MONO_600,
};

const IMAGES = {
  "/og-image.png": OG_IMAGE,
  "/icon-192.png": ICON_192,
  "/icon-512.png": ICON_512,
  "/apple-touch-icon.png": APPLE_TOUCH_ICON,
};

const SCRIPTS = {
  "/vendor/gsap.min.js": GSAP,
  "/vendor/ScrollTrigger.min.js": SCROLL_TRIGGER,
};

const SECURITY_HEADERS = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "x-frame-options": "SAMEORIGIN",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
  "content-security-policy":
    "default-src 'self'; script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://cloudflareinsights.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self'",
};

function respond(body, headers, status = 200) {
  return new Response(body, {
    status,
    headers: { ...SECURITY_HEADERS, ...headers },
  });
}

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/robots.txt") {
      return respond(ROBOTS, {
        "content-type": "text/plain;charset=utf-8",
      });
    }

    if (url.pathname === "/sitemap.xml") {
      return respond(SITEMAP, {
        "content-type": "application/xml;charset=utf-8",
      });
    }

    if (url.pathname === "/manifest.webmanifest") {
      return respond(MANIFEST, {
        "content-type": "application/manifest+json;charset=utf-8",
      });
    }

    if (url.pathname === "/api/status") {
      const targets = {
        kasir: "https://pos.fixdev.web.id/",
        studio: "https://tools.fixdev.web.id/",
      };
      const results = {};
      await Promise.all(
        Object.entries(targets).map(async ([key, target]) => {
          try {
            const res = await fetch(target, {
              method: "GET",
              redirect: "follow",
            });
            results[key] = { ok: res.status < 500, status: res.status };
          } catch {
            results[key] = { ok: false, status: 0 };
          }
        })
      );
      return respond(JSON.stringify(results), {
        "content-type": "application/json;charset=utf-8",
        "cache-control": "no-store",
      });
    }

    if (IMAGES[url.pathname]) {
      return respond(IMAGES[url.pathname], {
        "content-type": "image/png",
        "cache-control": "public, max-age=86400",
      });
    }

    if (FONTS[url.pathname]) {
      return respond(FONTS[url.pathname], {
        "content-type": "font/woff2",
        "cache-control": "public, max-age=31536000, immutable",
      });
    }

    if (SCRIPTS[url.pathname]) {
      return respond(SCRIPTS[url.pathname], {
        "content-type": "application/javascript;charset=utf-8",
        "cache-control": "public, max-age=31536000, immutable",
      });
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return respond(LANDING_HTML, {
        "content-type": "text/html;charset=utf-8",
        "cache-control": "no-cache",
      });
    }

    return respond(
      NOT_FOUND_HTML,
      {
        "content-type": "text/html;charset=utf-8",
        "cache-control": "no-cache",
      },
      404
    );
  },
};
