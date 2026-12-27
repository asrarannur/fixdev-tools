import LANDING_HTML from "./index.html";
import ROBOTS from "./robots.txt";
import SITEMAP from "./sitemap.xml";
import NOT_FOUND_HTML from "./404.html";
import OG_IMAGE from "./og-image.png";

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
