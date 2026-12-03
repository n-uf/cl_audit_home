// Tests for content/images.mjs, the factory over a site's image kinds and their sidecar size files (run: npm test).
// The kinds and sizes are made up, so the same file passes in every site that has the kit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { makeImages } from "../content/images.mjs";

const guides = { "one.webp": { width: 400, height: 300 } };
const renders = { "qc-two.webp": { width: 880, height: 100 } };
const both = makeImages({ kinds: [
  { prefix: "guides/", sizes: guides, file: "guide-images.json" },
  { prefix: "qc-", sizes: renders, file: "content-images.json" },
] });
const onlyGuides = makeImages({ kinds: [{ prefix: "guides/", sizes: guides, file: "guide-images.json" }] });
const img = (src, alt = "an alt", title = "the caption") => `<img src="${src}" alt="${alt}" title="${title}">`;

test("a folder kind is keyed by the name under the folder, a file-name kind by the whole name", () => {
  assert.equal(
    both(`<p>${img("/img/guides/one.webp")}</p>`),
    '<figure class="shot"><img src="/img/guides/one.webp" alt="an alt" width="400" height="300" loading="lazy" decoding="async"><figcaption>the caption</figcaption></figure>',
  );
  assert.match(both(`<p>${img("/img/qc-two.webp")}</p>`), /<img src="\/img\/qc-two\.webp" alt="an alt" width="880" height="100"/);
});

test("an image inside other text is sized too, and without a title there is no caption", () => {
  const out = both(`<p>see ${`<img src="/img/guides/one.webp" alt="x">`} here</p>`);
  assert.match(out, /^<p>see <figure class="shot"><img [^>]*width="400"[^>]*><\/figure> here<\/p>$/);
});

test("a missing size names the image and the site's JSON file", () => {
  assert.throws(() => both(`<p>${img("/img/guides/none.webp")}</p>`), /image none\.webp is not in src\/data\/guide-images\.json/);
  assert.throws(() => both(`<p>${img("/img/qc-none.webp")}</p>`), /image qc-none\.webp is not in src\/data\/content-images\.json/);
});

test("an alt over 60 characters fails", () => {
  assert.throws(() => both(`<p>${img("/img/guides/one.webp", "x".repeat(61))}</p>`), /alt text of one\.webp is 61 characters \(60 at most\)/);
  assert.doesNotThrow(() => both(`<p>${img("/img/guides/one.webp", "x".repeat(60))}</p>`));
});

test("a path of a kind this site does not have, and other images, are left alone", () => {
  const other = `<p>${img("/img/og.png")}</p>`;
  assert.equal(both(other), other);
  const qc = `<p>${img("/img/qc-two.webp")}</p>`;
  assert.equal(onlyGuides(qc), qc);
});

test("a prefix with regex characters is matched literally", () => {
  const dotted = makeImages({ kinds: [{ prefix: "a.b/", sizes: { "x.webp": { width: 1, height: 2 } }, file: "x.json" }] });
  assert.match(dotted(`<img src="/img/a.b/x.webp" alt="">`), /width="1" height="2"/);
  const lookalike = `<img src="/img/aXb/x.webp" alt="">`;
  assert.equal(dotted(lookalike), lookalike);
});
