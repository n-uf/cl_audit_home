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
