// worker.js
import LANDING_HTML from "./37d92e012fc47c52851aeb7afa4bb0e0bd548289-index.html";
import ROBOTS from "./e45ae9d7bdeffe96e246c017b4437ef178b33f30-robots.txt";
import SITEMAP from "./88982221c6bad553124d290f0dbc58cd5b2a70c7-sitemap.xml";
var worker_default = {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/robots.txt") {
      return new Response(ROBOTS, {
        headers: { "content-type": "text/plain;charset=utf-8" }
      });
    }
    if (url.pathname === "/sitemap.xml") {
      return new Response(SITEMAP, {
        headers: { "content-type": "application/xml;charset=utf-8" }
      });
    }
    return new Response(LANDING_HTML, {
      headers: {
        "content-type": "text/html;charset=utf-8",
        "cache-control": "no-cache"
      }
    });
  }
};
export {
  worker_default as default
};
//# sourceMappingURL=worker.js.map
