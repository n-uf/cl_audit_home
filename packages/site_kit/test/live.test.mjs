// Tests for content/live.mjs, the factory that binds a site's `pageStatus` to the live-block resolver (run: npm test).
// The "site" is a fake lookup, so the same file passes in every site that has the kit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { makeLiveBlocks } from "../content/live.mjs";

const PAGES = { "/blog/live-page/": "built", "/blog/draft-page/": "unbuilt" };
const asked = [];
const withLiveBlocks = makeLiveBlocks({
  pageStatus: async (p) => {
    asked.push(p);
    return PAGES[p] ?? "none";
  },
});
const file = "src/content/blog/host.md";

test("a body without {{ comes back as it is, and the lookup is never asked", async () => {
  asked.length = 0;
  assert.equal(await withLiveBlocks("<p>Plain.</p>", file), "<p>Plain.</p>");
  assert.deepEqual(asked, []);
});

test("each target is looked up once, with a trailing slash, and the block follows its status", async () => {
  asked.length = 0;
  const html = "<p>A. {{live:/blog/live-page}}Kept.{{/live}} B. {{live:/blog/draft-page/}}Dropped.{{/live}} C. {{live:/blog/live-page/}}Again.{{/live}}</p>";
  assert.equal(await withLiveBlocks(html, file), "<p>A. Kept. B. C. Again.</p>");
  assert.deepEqual(asked, ["/blog/live-page/", "/blog/draft-page/"]);
});

test("a target the site does not know fails, naming the file", async () => {
  await assert.rejects(() => withLiveBlocks("<p>{{live:/nowhere/}}x{{/live}}</p>", file), (e) => e.message.startsWith(`${file}: `) && /is no page/.test(e.message));
});

test("the error for an unknown target says it is not a page of this site", async () => {
  await assert.rejects(() => withLiveBlocks("<p>{{live:/nowhere/}}x{{/live}}</p>", file), /\/nowhere\/ is no page: not a page of this site$/);
});

test("a pageStatus that throws fails with its own error", async () => {
  const boom = new Error("lookup failed");
  const failing = makeLiveBlocks({ pageStatus: async () => { throw boom; } });
  await assert.rejects(() => failing("<p>{{live:/a/}}x{{/live}}</p>", file), (e) => e === boom);
  const failingSync = makeLiveBlocks({ pageStatus: () => { throw boom; } });
  await assert.rejects(() => failingSync("<p>{{live:/a/}}x{{/live}}</p>", file), (e) => e === boom);
});

test("a pageStatus that answers without a Promise works the same", async () => {
  const asked = [];
  const sync = makeLiveBlocks({ pageStatus: (p) => { asked.push(p); return PAGES[p] ?? "none"; } });
  assert.equal(await sync("<p>A. {{live:/blog/live-page/}}Kept.{{/live}} B. {{live:/blog/draft-page/}}Dropped.{{/live}}</p>", file), "<p>A. Kept. B.</p>");
  assert.deepEqual(asked, ["/blog/live-page/", "/blog/draft-page/"]);
  await assert.rejects(() => sync("<p>{{live:/nowhere/}}x{{/live}}</p>", file), /is no page/);
});

test("pageStatus gets the marker's text as written plus a slash, even when it is no site path (that is then a build error)", async () => {
  const asked = [];
  const odd = makeLiveBlocks({ pageStatus: (p) => { asked.push(p); return "none"; } });
  await assert.rejects(() => odd("<p>{{live:/Blog}}x{{/live}}</p>", file), /is not a site path/);
  assert.deepEqual(asked, ["/Blog/"]);
});
