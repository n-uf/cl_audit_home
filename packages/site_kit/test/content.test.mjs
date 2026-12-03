// Tests for content/content.mjs, the content helpers factory (run: npm test).
// The collections, pages and date format are fakes, so the same file passes in every site that has the kit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { byOrder, byUpdated, isLive, kindLabel, makeContent } from "../content/content.mjs";

const entry = (id, data = {}) => ({ id, data: { title: id, h1: `H1 of ${id}`, description: `About ${id}`, draft: false, published: new Date("2026-01-01"), updated: new Date("2026-01-01"), ...data } });
const USE_CASES = [entry("zeta", { order: 2 }), entry("alpha", { order: 2 }), entry("first", { order: 1 }), entry("later", { draft: true })];
const POSTS = [entry("old", { updated: new Date("2026-01-02") }), entry("new", { updated: new Date("2026-03-01") }), entry("scheduled", { draft: true, updated: new Date("2026-04-01") })];
const sections = {
  usecases: { path: "/use-cases/", collection: "useCases", title: "Use cases | site", description: "All the use cases.", sort: byOrder },
  blog: { path: "/blog/", collection: "blog", sort: byUpdated },
};
const pages = [{ path: "/", title: "Home", description: "The home page." }, { path: "/privacy/", title: "Privacy", description: "What it keeps." }];

/** A site: `collections` by name, `asked` logs each getCollection call. */
function site({ collections = { useCases: USE_CASES, blog: POSTS }, files, dev, env } = {}) {
  const was = process.env.VERCEL_ENV;
  if (env === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = env;
  try {
    const asked = [];
    const content = makeContent({
      sections, pages, dev, files,
      getCollection: async (name) => { asked.push(name); return [...(collections[name] ?? [])]; },
      formatDate: (iso) => `day ${iso}`,
    });
    return { ...content, asked };
  } finally {
    if (was === undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV = was;
  }
}
const ids = (list) => list.map((e) => e.id);

test("isLive is true unless draft is exactly true; kindLabel names every kind", () => {
  assert.equal(isLive(entry("a")), true);
  assert.equal(isLive({ data: {} }), true);
  assert.equal(isLive(entry("a", { draft: true })), false);
  assert.deepEqual(Object.keys(kindLabel), ["use-case", "how-to", "what-is", "comparison", "best-tools"]);
});

test("showDrafts: only dev or VERCEL_ENV=preview; production and a plain build hide drafts", () => {
  assert.equal(site().showDrafts, false);
  assert.equal(site({ env: "production" }).showDrafts, false);
  assert.equal(site({ env: "preview" }).showDrafts, true);
  assert.equal(site({ dev: true }).showDrafts, true);
});

test("entries: drafts are hidden in production and shown in a preview; each section is sorted by its own rule", async () => {
  const prod = site();
  assert.deepEqual(ids(await prod.entries("usecases")), ["first", "alpha", "zeta"]);   // order, then title
  assert.deepEqual(ids(await prod.entries("blog")), ["new", "old"]);                   // latest update first
  const preview = site({ env: "preview" });
  assert.deepEqual(ids(await preview.entries("usecases")), ["first", "alpha", "zeta", "later"]);
  assert.deepEqual(ids(await preview.entries("blog")), ["scheduled", "new", "old"]);
});

test("a section with no sort keeps the collection's order", async () => {
  const c = makeContent({ sections: { s: { path: "/s/", collection: "s" } }, pages: [], getCollection: async () => [entry("b"), entry("a")], formatDate: String });
  assert.deepEqual(ids(await c.entries("s")), ["b", "a"]);
});

test("a section listed in files and empty is never asked for; one with files, or not listed, is", async () => {
  const c = site({ files: { usecases: [], blog: ["/src/content/blog/old.md"] } });
  assert.deepEqual(await c.entries("usecases"), []);
  assert.equal(await c.has("usecases"), false);
  assert.equal(await c.hasLive("usecases"), false);
  assert.deepEqual(c.asked, []);
  assert.deepEqual(ids(await c.entries("blog")), ["new", "old"]);
  assert.deepEqual(c.asked, ["blog"]);
  const unlisted = site({ files: {} });
  assert.deepEqual(ids(await unlisted.entries("usecases")), ["first", "alpha", "zeta"]);
});

test("has: a section has a page once it has an entry in this build (a draft counts only where drafts show)", async () => {
  const onlyDrafts = { useCases: [entry("d", { draft: true })], blog: [] };
  assert.equal(await site({ collections: onlyDrafts }).has("usecases"), false);
  assert.equal(await site({ collections: onlyDrafts, env: "preview" }).has("usecases"), true);
  assert.equal(await site({ collections: onlyDrafts }).has("blog"), false);
});

test("hasLive follows published entries in every build, not the preview's drafts", async () => {
  const onlyDrafts = { useCases: [], blog: [entry("d", { draft: true })] };
  assert.equal(await site({ collections: onlyDrafts, env: "preview" }).hasLive("blog"), false);
  assert.equal(await site().hasLive("blog"), true);
  assert.equal(await site({ files: { blog: [] } }).hasLive("blog"), false);
});

test("pathOf and dateText", () => {
  const c = site();
  assert.equal(c.pathOf("usecases", "alpha"), "/use-cases/alpha/");
  assert.equal(c.pathOf("blog", "new"), "/blog/new/");
  assert.equal(c.dateText(new Date("2026-11-02T10:00:00Z")), "day 2026-11-02");
});

test("pageStatus: fixed pages, entries by build, and no page at all", async () => {
  const prod = site();
  assert.equal(await prod.pageStatus("/privacy/"), "built");
  assert.equal(await prod.pageStatus("/use-cases/alpha/"), "built");
  assert.equal(await prod.pageStatus("/use-cases/later/"), "unbuilt");
  assert.equal(await prod.pageStatus("/blog/scheduled/"), "unbuilt");
  assert.equal(await prod.pageStatus("/blog/missing/"), "none");
  assert.equal(await prod.pageStatus("/nowhere/"), "none");
  assert.equal(await prod.pageStatus("/"), "built");
  assert.equal(await site({ env: "preview" }).pageStatus("/blog/scheduled/"), "built");
});

test("pageStatus: a section index is built once it has an entry, unbuilt when only drafts, none with no file; unlisted is always built", async () => {
  const guarded = (collections, files, env) => site({ collections, files, env });
  const drafts = { useCases: [entry("d", { draft: true })], blog: [entry("d", { draft: true })] };
  assert.equal(await guarded(undefined, { usecases: ["a.md"], blog: ["a.md"] }).pageStatus("/blog/"), "built");
  assert.equal(await guarded(drafts, { usecases: ["a.md"], blog: ["a.md"] }).pageStatus("/blog/"), "unbuilt");
  assert.equal(await guarded(drafts, { usecases: ["a.md"], blog: ["a.md"] }, "preview").pageStatus("/blog/"), "built");
  assert.equal(await guarded(drafts, { usecases: ["a.md"], blog: ["a.md"] }).pageStatus("/use-cases/"), "unbuilt");
  assert.equal(await guarded({ useCases: [], blog: [] }, { usecases: [], blog: [] }).pageStatus("/blog/"), "none");
  const open = guarded({ useCases: [], blog: [] }, { blog: [] });
  assert.equal(await open.pageStatus("/use-cases/"), "built");
  assert.equal(await open.pageStatus("/blog/"), "none");
});

test("pageStatus never asks for an empty guarded collection", async () => {
  const c = site({ files: { usecases: [], blog: [] } });
  assert.equal(await c.pageStatus("/use-cases/alpha/"), "none");
  assert.equal(await c.pageStatus("/blog/new/"), "none");
  assert.deepEqual(c.asked, []);
});

test("pageStatus takes any text plus a slash: a bare section prefix or an odd path is none, not an error", async () => {
  const c = site();
  for (const p of ["/use-cases/alpha/extra/", "/use-cases/ALPHA/", "/blog/new", "//", "{{x}}/", "/use-cases/"]) {
    assert.ok(["built", "none"].includes(await c.pageStatus(p)), p);
  }
  assert.equal(await c.pageStatus("/use-cases/alpha/extra/"), "none");
});

test("pageInfo: a fixed page, a section index card, an entry, and a throw for anything else", async () => {
  const c = site();
  assert.deepEqual(await c.pageInfo("/privacy/"), pages[1]);
  assert.deepEqual(await c.pageInfo("/use-cases/"), { title: "Use cases | site", description: "All the use cases." });
  assert.deepEqual(await c.pageInfo("/use-cases/alpha/"), { title: "H1 of alpha", description: "About alpha" });
  await assert.rejects(() => c.pageInfo("/use-cases/later/"), /related link "\/use-cases\/later\/" points to no page on this site/);
  await assert.rejects(() => c.pageInfo("/nowhere/"), /points to no page/);
  assert.deepEqual(await site({ env: "preview" }).pageInfo("/use-cases/later/"), { title: "H1 of later", description: "About later" });
});

test("pageInfo: a section without a title has no index card, so its index path throws", async () => {
  await assert.rejects(() => site().pageInfo("/blog/"), /points to no page/);
});

test("pageInfo: the index card of a section with no entry in this build throws", async () => {
  const c = site({ collections: { useCases: [], blog: [] }, files: { usecases: [], blog: [] } });
  await assert.rejects(() => c.pageInfo("/use-cases/"), /points to no page/);
});
