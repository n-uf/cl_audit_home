// Tests for content/jsonld.mjs, the JSON-LD builders (run: npm test).
// The site address is made up, so the same file passes in every site that has the kit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { makeJsonLd, orgNode, orgRef } from "../content/jsonld.mjs";

const site = "https://home.example";
const ld = makeJsonLd({ site });
const day = (s) => new Date(`${s}T00:00:00Z`);

test("the shared Organization node and its reference are the n-uf ones, and the app reference is the site's", () => {
  assert.deepEqual(orgRef, { "@id": "https://n-uf.com/#org" });
  assert.equal(orgNode["@id"], orgRef["@id"]);
  assert.equal(orgNode["@type"], "Organization");
  assert.deepEqual(ld.appRef, { "@id": "https://home.example/#app" });
});

test("abs turns a site path into the site's address", () => {
  assert.equal(ld.abs("/use-cases/x/"), "https://home.example/use-cases/x/");
  assert.equal(ld.abs("/"), "https://home.example/");
});

test("breadcrumbs numbers the items from 1 and gives each an absolute address", () => {
  const b = ld.breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog/" }]);
  assert.equal(b["@type"], "BreadcrumbList");
  assert.deepEqual(b.itemListElement.map((i) => [i.position, i.name, i.item]), [
    [1, "Home", "https://home.example/"], [2, "Blog", "https://home.example/blog/"],
  ]);
});

test("faqPage makes a Question with an accepted Answer for each pair", () => {
  const f = ld.faqPage([{ q: "Why?", a: "Because." }]);
  assert.equal(f["@type"], "FAQPage");
  assert.deepEqual(f.mainEntity, [{ "@type": "Question", name: "Why?", acceptedAnswer: { "@type": "Answer", text: "Because." } }]);
});

test("webPage has an id, the author and publisher refs, and dates only when given", () => {
  const bare = ld.webPage({ path: "/faq/", name: "FAQ", description: "d" });
  assert.equal(bare["@type"], "WebPage");
  assert.equal(bare["@id"], "https://home.example/faq/#webpage");
  assert.equal(bare.url, "https://home.example/faq/");
  assert.equal(bare.about, ld.appRef);
  assert.equal(bare.author, orgRef);
  assert.equal(bare.publisher, orgRef);
  assert.ok(!("datePublished" in bare) && !("dateModified" in bare));
  const dated = ld.webPage({ path: "/blog/", name: "Blog", description: "d", type: "CollectionPage", published: day("2026-01-02"), updated: day("2026-03-04") });
  assert.equal(dated["@type"], "CollectionPage");
  assert.equal(dated.datePublished, "2026-01-02");
  assert.equal(dated.dateModified, "2026-03-04");
});

test("article uses its own image, else the share image (default /og.png, or the site's own)", () => {
  const info = { path: "/blog/x/", headline: "H", description: "d", published: day("2026-01-02"), updated: day("2026-01-03") };
  const a = ld.article({ ...info, image: "/img/x.png" });
  assert.equal(a["@type"], "Article");
  assert.equal(a["@id"], "https://home.example/blog/x/#article");
  assert.equal(a.image, "https://home.example/img/x.png");
  assert.equal(a.datePublished, "2026-01-02");
  assert.equal(a.dateModified, "2026-01-03");
  assert.equal(a.mainEntityOfPage, "https://home.example/blog/x/");
  assert.equal(ld.article(info).image, "https://home.example/og.png");
  assert.equal(makeJsonLd({ site, shareImage: "/share.png" }).article(info).image, "https://home.example/share.png");
});
