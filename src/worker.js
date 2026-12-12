// RFMX Public Share: serves everything under public/ to anyone, with no sign-in.
// Public on purpose (Ben, 12/12/2026). Never put anything here that should not be seen by anyone.
import { VERSION } from "./version.js";

const APP = "public-unsecure";

function withHeaders(response) {
  const out = new Response(response.body, response);
  out.headers.set("x-app-version", VERSION);
  // Temporary content: keep it out of search engines, and make browsers ask again
  // so a replaced or removed item does not linger in a cache.
  out.headers.set("x-robots-tag", "noindex, nofollow, noarchive");
  out.headers.set("cache-control", "no-cache");
  return out;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return withHeaders(Response.json({ ok: true, app: APP, version: VERSION }));
    }
    if (url.pathname === "/robots.txt") {
      return withHeaders(new Response("User-agent: *\nDisallow: /\n", { headers: { "content-type": "text/plain; charset=utf-8" } }));
    }
    if (request.method !== "GET" && request.method !== "HEAD") {
      return withHeaders(new Response("Method not allowed", { status: 405, headers: { allow: "GET, HEAD" } }));
    }
    return withHeaders(await env.ASSETS.fetch(request));
  },
};
