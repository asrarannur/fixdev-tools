import LANDING_HTML from "./index.html";
import ROBOTS from "./robots.txt";
import SITEMAP from "./sitemap.xml";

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

    return new Response(LANDING_HTML, {
      headers: {
        "content-type": "text/html;charset=utf-8",
        "cache-control": "no-cache",
      },
    });
  },
};
