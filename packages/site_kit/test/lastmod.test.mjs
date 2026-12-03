// Tests for content/lastmod.mjs, the sitemap lastmod map (run: npm test).
// The site address and the articles are made up, so the same file passes in every site that has the kit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { buildLastmod, lastmodSerialize } from "../content/lastmod.mjs";

const site = "https://home.example";
const utc = (day) => new Date(`${day}T00:00:00Z`);

/** a site folder with the given files under src/content/use-cases and src/content/blog */
function root(files) {
  const d = mkdtempSync(join(tmpdir(), "lastmod-"));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(join(d, path, ".."), { recursive: true });
    writeFileSync(join(d, path), text);
  }
  return d;
}
const page = (front) => `---\n${front}\n---\nBody.\n`;

test("each live article's `updated` date becomes the lastmod of its page, with the section's path and a trailing slash", () => {
  const d = root({
    "src/content/use-cases/a.md": page('title: A\nupdated: 2026-03-04'),
    "src/content/blog/b.md": page('updated: "2026-05-06"\nmainKeyword: x'),
  });
  try {
    const m = buildLastmod({ site, root: d });
    assert.deepEqual([...m], [[`${site}/use-cases/a/`, utc("2026-03-04")], [`${site}/blog/b/`, utc("2026-05-06")]]);
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("a draft, a file with no updated date and a file that is not markdown have no entry; CRLF front matter works", () => {
  const d = root({
    "src/content/blog/draft.md": page("draft: true\nupdated: 2026-01-01"),
    "src/content/blog/no-date.md": page("title: x"),
    "src/content/blog/notes.txt": page("updated: 2026-01-01"),
    "src/content/blog/crlf.md": "---\r\nupdated: 2026-02-03\r\n---\r\nBody\r\n",
    "src/content/blog/not-draft.md": page("draft: false\nupdated: 2026-02-04"),
  });
  try {
    const m = buildLastmod({ site, root: d });
    assert.deepEqual([...m.keys()].sort(), [`${site}/blog/crlf/`, `${site}/blog/not-draft/`]);
  } finally { rmSync(d, { recursive: true, force: true }); }
});

test("fixed dates are added by site path; a missing folder is fine; other folders can be given", () => {
  const d = root({ "x/y/z.md": page("updated: 2026-07-08") });
  try {
    const m = buildLastmod({ site, root: d, fixed: { "/": "2026-12-01", "/faq/": "2026-11-30" }, dirs: [["x/y", "guides"], ["src/content/blog", "blog"]] });
    assert.deepEqual([...m], [[`${site}/`, utc("2026-12-01")], [`${site}/faq/`, utc("2026-11-30")], [`${site}/guides/z/`, utc("2026-07-08")]]);
  } finally { rmSync(d, { recursive: true, force: true }); }
  assert.equal(buildLastmod({ site, root: "/nonexistent-folder" }).size, 0);
});

test("lastmodSerialize sets the date on a mapped entry and leaves any other entry as it is", () => {
  const serialize = lastmodSerialize(new Map([[`${site}/faq/`, utc("2026-12-01")]]));
  assert.deepEqual(serialize({ url: `${site}/faq/` }), { url: `${site}/faq/`, lastmod: utc("2026-12-01") });
  assert.deepEqual(serialize({ url: `${site}/other/` }), { url: `${site}/other/` });
});
