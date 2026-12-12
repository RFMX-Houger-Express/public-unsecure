import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import worker from "../src/worker.js";
import { VERSION } from "../src/version.js";

const env = {
  ASSETS: {
    async fetch(request) {
      const path = new URL(request.url).pathname;
      if (path === "/demo/") return new Response("<h1>demo</h1>", { headers: { "content-type": "text/html" } });
      return new Response("not found", { status: 404 });
    },
  },
};
const get = (path, init) => worker.fetch(new Request("https://example.test" + path, init), env);

test("health answers without sign-in and carries the version", async () => {
  const res = await get("/api/health");
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, app: "public-unsecure", version: VERSION });
  assert.equal(res.headers.get("x-app-version"), VERSION);
});

test("a shared item is served as it is, with the version and no-index headers", async () => {
  const res = await get("/demo/");
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "<h1>demo</h1>");
  assert.equal(res.headers.get("x-app-version"), VERSION);
  assert.match(res.headers.get("x-robots-tag"), /noindex/);
  assert.equal(res.headers.get("cache-control"), "no-cache");
});

test("a missing item is a 404 and still carries the version", async () => {
  const res = await get("/nope/");
  assert.equal(res.status, 404);
  assert.equal(res.headers.get("x-app-version"), VERSION);
});

test("robots.txt tells search engines to stay out", async () => {
  const res = await get("/robots.txt");
  assert.equal(await res.text(), "User-agent: *\nDisallow: /\n");
});

test("nothing can be sent to the site", async () => {
  const res = await get("/demo/", { method: "POST", body: "x" });
  assert.equal(res.status, 405);
});

test("the Worker and package.json carry the same version", () => {
  const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  assert.equal(pkg.version, VERSION);
});

test("the app stays public: no sign-in settings in the config", () => {
  const cfg = readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8");
  assert.doesNotMatch(cfg, /ACCESS_AUD|ACCESS_TEAM_DOMAIN|POLICY_AUD/);
});

test("the company address is share.rfmxops.com", () => {
  const cfg = readFileSync(new URL("../wrangler.jsonc", import.meta.url), "utf8");
  assert.match(cfg, /"pattern": "share\.rfmxops\.com", "custom_domain": true/);
});
