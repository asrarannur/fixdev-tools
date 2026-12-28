import LANDING_HTML from "./index.html";
import ROBOTS from "./robots.txt";
import SITEMAP from "./sitemap.xml";
import NOT_FOUND_HTML from "./404.html";
import OG_IMAGE from "./og-image.png";
import FONT_SANS_VAR from "./fonts/ibm-plex-sans-latin-var.woff2";
import FONT_SANS_CONDENSED_700 from "./fonts/ibm-plex-sans-condensed-700-latin.woff2";
import FONT_MONO_400 from "./fonts/ibm-plex-mono-400-latin.woff2";
import FONT_MONO_500 from "./fonts/ibm-plex-mono-500-latin.woff2";
import FONT_MONO_600 from "./fonts/ibm-plex-mono-600-latin.woff2";

const FONTS = {
  "/fonts/ibm-plex-sans-latin-var.woff2": FONT_SANS_VAR,
  "/fonts/ibm-plex-sans-condensed-700-latin.woff2": FONT_SANS_CONDENSED_700,
  "/fonts/ibm-plex-mono-400-latin.woff2": FONT_MONO_400,
  "/fonts/ibm-plex-mono-500-latin.woff2": FONT_MONO_500,
  "/fonts/ibm-plex-mono-600-latin.woff2": FONT_MONO_600,
};

export default {
  async fetch(request) {
    const url = new URL(request.url);

    if (url.pathname === "/robots.txt") {
      return new Response(ROBOTS, {
        headers: { "content-type": "text/plain;charset=utf-8" },
      });
    }

    if (url.pathname === "/sitemap.xml") {
      return new Response(SITEMAP, {
        headers: { "content-type": "application/xml;charset=utf-8" },
      });
    }

    if (url.pathname === "/og-image.png") {
      return new Response(OG_IMAGE, {
        headers: {
          "content-type": "image/png",
          "cache-control": "public, max-age=86400",
        },
      });
    }

    if (FONTS[url.pathname]) {
      return new Response(FONTS[url.pathname], {
        headers: {
          "content-type": "font/woff2",
          "cache-control": "public, max-age=31536000, immutable",
          "x-content-type-options": "nosniff",
        },
      });
    }

    if (url.pathname === "/" || url.pathname === "/index.html") {
      return new Response(LANDING_HTML, {
        headers: {
          "content-type": "text/html;charset=utf-8",
          "cache-control": "no-cache",
        },
      });
    }

    return new Response(NOT_FOUND_HTML, {
      status: 404,
      headers: {
        "content-type": "text/html;charset=utf-8",
        "cache-control": "no-cache",
      },
    });
  },
};
