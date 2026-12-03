// Tests for content/schema.mjs, the shared article schema factory (run: npm test).
// The sample article and the extra fields are made up, so the same file passes in every site that has the kit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { z } from "astro/zod";
import { articleSchema } from "../content/schema.mjs";

const sample = (over = {}) => ({
  title: "A short title",
  description: "d".repeat(130),
  h1: "A heading of enough length",
  mainKeyword: "keyword",
  kind: "how-to",
  published: "2026-01-02",
  updated: "2026-01-03",
  author: "n-uf",
  takeaways: ["t".repeat(20), "t".repeat(21), "t".repeat(22)],
  faq: Array.from({ length: 4 }, () => ({ q: "Why?", a: "a".repeat(40) })),
  related: ["/a/", "/b/c/"],
  ...over,
});
const issues = (schema, data) => {
  const r = schema.safeParse(data);
  return r.success ? [] : r.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`);
};

test("a valid article parses, and draft, sources and the dates get their defaults and types", () => {
  const r = articleSchema().parse(sample());
  assert.equal(r.draft, false);
  assert.deepEqual(r.sources, []);
  assert.ok(r.published instanceof Date);
  assert.equal(r.order, undefined);
});

test("the shared limits hold: title, description, takeaways, FAQ, related, author", () => {
  const schema = articleSchema();
  assert.match(issues(schema, sample({ title: "x".repeat(61) })).join(), /^title/);
  assert.match(issues(schema, sample({ description: "d".repeat(119) })).join(), /^description/);
  assert.match(issues(schema, sample({ description: "d".repeat(156) })).join(), /^description/);
  assert.match(issues(schema, sample({ takeaways: ["t".repeat(20), "t".repeat(20)] })).join(), /^takeaways/);
  assert.match(issues(schema, sample({ faq: [{ q: "No question mark", a: "a".repeat(40) }, ...sample().faq.slice(1)] })).join(), /^faq\.0\.q/);
  assert.match(issues(schema, sample({ related: ["/a/", "b"] })).join(), /^related\.1/);
  assert.match(issues(schema, sample({ author: "someone" })).join(), /^author/);
  assert.match(issues(schema, sample({ kind: "essay" })).join(), /^kind/);
});

test("extra fields are added beside the shared ones and checked", () => {
  const schema = articleSchema({ extra: { key: z.string().max(5).optional(), actions: z.boolean().default(true) } });
  const r = schema.parse(sample({ key: "short" }));
  assert.equal(r.key, "short");
  assert.equal(r.actions, true);
  assert.match(issues(schema, sample({ key: "too long" })).join(), /^key/);
  // without `extra`, an unknown field is dropped, as before
  assert.equal("key" in articleSchema().parse(sample({ key: "short" })), false);
});

test("an extra field that is already a shared one is refused", () => {
  assert.throws(() => articleSchema({ extra: { title: z.string() } }), /extra field "title"/);
});

test("updated may not be earlier than published", () => {
  assert.deepEqual(issues(articleSchema(), sample({ published: "2026-01-05", updated: "2026-01-04" })), ["updated: updated is earlier than published"]);
});

test("a future date needs a draft; a draft may wait for it", () => {
  const future = "2999-01-01";
  assert.match(issues(articleSchema(), sample({ published: future, updated: future })).join(), /^published: published is a future date/);
  assert.deepEqual(issues(articleSchema(), sample({ published: future, updated: future, draft: true })), []);
});

test("a {{live:}} marker is refused in front matter", () => {
  assert.match(issues(articleSchema(), sample({ title: "See {{live:/x/}}" })).join(), /only in the markdown body/);
  assert.match(issues(articleSchema(), sample({ takeaways: ["t".repeat(20), "{{/live}} " + "t".repeat(20), "t".repeat(20)] })).join(), /only in the markdown body/);
});
