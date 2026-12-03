// Tests for tools/check-links.mjs on small dist folders built by the test (run: npm test).
// The site host is made up, so the same file passes in every site that has the kit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const script = join(dirname(fileURLToPath(import.meta.url)), "..", "tools", "check-links.mjs");
const HOST = "home.example";

/** a dist with / and /a/ built, plus a page /links/ whose body is `anchors` */
function dist(anchors) {
  const d = mkdtempSync(join(tmpdir(), "check-links-"));
  const page = (path, body) => {
    mkdirSync(join(d, path), { recursive: true });
    writeFileSync(join(d, path, "index.html"), `<!doctype html><body>${body}</body>`);
  };
  page("", "");
  page("a", "");
  page("links", anchors);
  return d;
}
const check = (d, host = HOST) => spawnSync("node", [script, ...(host ? ["--host", host] : []), d], { encoding: "utf8" });
const a = (href) => `<a href="${href}">x</a>`;

test("the host is required: no --host, or a --host with no value, exits 2 and says so", () => {
  const d = dist("");
  for (const r of [check(d, null), spawnSync("node", [script, d, "--host"], { encoding: "utf8" })]) {
    assert.equal(r.status, 2);
    assert.match(r.stderr, /--host <host> is required/);
  }
});

test("a --host that is not a bare host (a scheme, a path, a trailing slash) exits 2 and says so", () => {
  const d = dist("");
  for (const bad of ["https://home.example", "https://home.example/", "home.example/", "home.example/a", "home example"]) {
    const r = check(d, bad);
    assert.equal(r.status, 2, bad);
    assert.match(r.stderr, /--host must be a bare host/);
  }
  assert.equal(check(d, "home.example:4321").status, 0);
});

test("--host may come after the dist folder", () => {
  const r = spawnSync("node", [script, dist(a("https://home.example/a/")), "--host", HOST], { encoding: "utf8" });
  assert.equal(r.status, 0, r.stderr);
});

test("absolute links to this site's own host that resolve pass, and count as internal", () => {
  const r = check(dist([
    "https://home.example/", "https://home.example/a/", "https://home.example/a/#top",
    "https://home.example", "https://home.example?x=1", "http://home.example/a", "//home.example/a/",
  ].map(a).join("")));
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /ok \(3 pages, \d+ internal links\)/);
});

test("an absolute link to this site's own host with no built page fails, naming the page and the link", () => {
  const r = check(dist(a("https://home.example/draft-page/")));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /\/links\/ -> \/draft-page\//);
});

test("links to other hosts are ignored, including look-alike hosts", () => {
  const r = check(dist([
    "https://example.com/nope/", "https://home.example.evil.example/nope/", "https://nothome.example/nope/",
    "https://docs.home.example/nope/", "//example.com/nope/", "mailto:a@b.c",
  ].map(a).join("")));
  assert.equal(r.status, 0, r.stderr);
});

test("the share images named by og:image and twitter:image must be built files", () => {
  const meta = (name, url) => `<meta property="${name}" content="${url}">`;
  const d = dist(meta("og:image", "https://home.example/og/x.png") + meta("twitter:image", "https://home.example/og/x.png"));
  const r = check(d);
  assert.equal(r.status, 1);
  assert.match(r.stderr, /\/links\/ -> image \/og\/x\.png/);
  mkdirSync(join(d, "og"), { recursive: true });
  writeFileSync(join(d, "og", "x.png"), "");
  assert.equal(check(d).status, 0);
});

test("relative-to-root links still work: a built one passes, a missing one fails", () => {
  assert.equal(check(dist(a("/a/") + a("/a"))).status, 0);
  const r = check(dist(a("/missing/")));
  assert.equal(r.status, 1);
  assert.match(r.stderr, /\/links\/ -> \/missing\//);
});
