// Tests for content/llms.mjs, the llms.txt builder (run: npm test).
// The site, the summary and the pages are made up, so the same file passes in every site that has the kit.
import { test } from "node:test";
import assert from "node:assert/strict";
import { llmsTxt } from "../content/llms.mjs";

const site = "https://home.example";
const pages = [
  { path: "/", title: "Home", description: "The home page." },
  { path: "/faq/", title: "FAQ", description: "Questions." },
];
const section = (heading, n, extra = {}) => ({
  heading,
  index: { path: `/${heading.toLowerCase()}/`, title: `All ${heading}`, description: `About ${heading}.` },
  pages: Array.from({ length: n }, (_, i) => ({ path: `/${heading.toLowerCase()}/p${i}/`, title: `P${i}`, description: `Page ${i}.` })),
  ...extra,
});

test("the heading, the quoted summary and the fixed pages come first, one line each, with absolute addresses", () => {
  const text = llmsTxt({ site, name: "demo", summary: "A summary.", pages });
  assert.equal(text, [
    "# demo", "", "> A summary.", "", "## Pages", "",
    "- [Home](https://home.example/): The home page.",
    "- [FAQ](https://home.example/faq/): Questions.",
    "",
  ].join("\n"));
});

test("a section lists its index page first, then its pages, after a blank line", () => {
  const text = llmsTxt({ site, name: "demo", summary: "S.", pages, sections: [section("Blog", 2)] });
  assert.ok(text.endsWith([
    "- [FAQ](https://home.example/faq/): Questions.",
    "",
    "## Blog",
    "",
    "- [All Blog](https://home.example/blog/): About Blog.",
    "- [P0](https://home.example/blog/p0/): Page 0.",
    "- [P1](https://home.example/blog/p1/): Page 1.",
    "",
  ].join("\n")));
});

test("a section with no page is left out, unless it is marked always", () => {
  const left = llmsTxt({ site, name: "demo", summary: "S.", pages, sections: [section("Blog", 0)] });
  assert.ok(!left.includes("## Blog"));
  const kept = llmsTxt({ site, name: "demo", summary: "S.", pages, sections: [section("Blog", 0, { always: true })] });
  assert.ok(kept.endsWith("## Blog\n\n- [All Blog](https://home.example/blog/): About Blog.\n"));
});

test("sections come in the order given, and the file ends with one newline", () => {
  const text = llmsTxt({ site, name: "demo", summary: "S.", pages, sections: [section("Cases", 1), section("Blog", 1)] });
  assert.ok(text.indexOf("## Cases") < text.indexOf("## Blog"));
  assert.ok(text.endsWith("\n") && !text.endsWith("\n\n"));
});
