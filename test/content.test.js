// Rules for what is put in public/. They run before every deploy, so a bad item never goes live.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const PUBLIC = fileURLToPath(new URL("../public/", import.meta.url));
const OWN = new Set(["_app", "index.html", "404.html"]); // the site's own files
const RESERVED = new Set(["api", "robots.txt"]);
const MAX_FILE = 25 * 1024 * 1024; // Cloudflare's limit for one file
const SECRET_NAME = /^(\.env.*|\.dev\.vars|.*\.pem|.*\.key|id_rsa.*|credentials.*\.json)$/i;

const items = readdirSync(PUBLIC).filter((n) => !OWN.has(n));

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

test("every shared item is a folder with a plain lowercase name and an index.html", () => {
  for (const name of items) {
    const p = join(PUBLIC, name);
    assert.ok(statSync(p).isDirectory(), `${name}: put each item in its own folder under public/`);
    assert.match(name, /^[a-z0-9][a-z0-9-]{1,62}$/, `${name}: use lowercase letters, numbers and hyphens only`);
    assert.ok(!RESERVED.has(name), `${name}: this name is used by the site itself`);
    assert.ok(existsSync(join(p, "index.html")), `${name}: needs an index.html, the page the link opens`);
  }
});

test("no file is over 25 MB and none looks like a secret", () => {
  for (const f of walk(PUBLIC)) {
    assert.ok(statSync(f).size <= MAX_FILE, `${f}: over 25 MB, Cloudflare will refuse it`);
    assert.doesNotMatch(f.split("/").pop(), SECRET_NAME, `${f}: looks like a secret; this site is public`);
  }
});
