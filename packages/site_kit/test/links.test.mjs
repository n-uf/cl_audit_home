// Tests for the kit's external-link pieces: content/links.mjs and the two markdown plugins, the rehype step and the
// Sätteri one (run: npm test). They need no site: the "site" here is an example host, and the Sätteri plugin is
// driven through a small stand-in for its visitor context, so the same file passes in every site that has the kit.
// A site's own checks (its templates use ExtLink, its CSS never hides the note) stay in that site's scripts/.
import { test } from "node:test";
import assert from "node:assert/strict";
import { externalCheck, newTabNote, relWith } from "../content/links.mjs";
import rehypeExternalLinks from "../content/rehype-external-links.mjs";
import externalLinksPlugin from "../content/external-links-plugin.mjs";

const isExternal = externalCheck("https://site.example");

test("another host is external, this site, relative links, anchors and mail are not", () => {
  for (const href of ["https://n-uf.com", "https://cl-audit.n-uf.com/x/", "http://example.com", "https://code.claude.com/docs/en/setup", "https://www.site.example/"]) assert.equal(isExternal(href), true, href);
  for (const href of ["/faq/", "install/", "#a", "https://site.example/faq/", "mailto:a@b.c", "tel:123"]) assert.equal(isExternal(href), false, href);
});

test("relWith adds noopener and keeps the rel it finds, as a string or a list", () => {
  assert.deepEqual(relWith(undefined), ["noopener"]);
  assert.deepEqual(relWith("nofollow"), ["nofollow", "noopener"]);
  assert.deepEqual(relWith(["nofollow", "ugc"]), ["nofollow", "ugc", "noopener"]);
  assert.deepEqual(relWith("noopener nofollow"), ["noopener", "nofollow"]);
});

const link = (href, text = "text") => ({ type: "element", tagName: "a", properties: { href }, children: [{ type: "text", value: text }] });
const el = (tagName, ...children) => ({ type: "element", tagName, properties: {}, children });
const run = (...blocks) => {
  const tree = { type: "root", children: blocks };
  rehypeExternalLinks({ isExternal, note: newTabNote })()(tree);
  return tree.children;
};

test("an external link in markdown opens in a new tab with rel noopener, the arrow and a screen-reader note", () => {
  const [[a]] = run(el("p", link("https://n-uf.com", "n-uf"))).map((p) => p.children);
  assert.equal(a.properties.target, "_blank");
  assert.deepEqual(a.properties.rel, ["noopener"]);
  assert.equal(a.children.length, 3);
  assert.equal(a.children[2].children[0].value, " (opens in a new tab)");
});

test("an internal link is left alone", () => {
  const [[a]] = run(el("p", link("/faq/"))).map((p) => p.children);
  assert.equal(a.properties.target, undefined);
  assert.equal(a.children.length, 1);
});

test("in a heading the link opens in a new tab but gets no arrow and no note", () => {
  for (const tag of ["h1", "h2", "h3"]) {
    const [[a]] = run(el(tag, link("https://n-uf.com", "n-uf"))).map((h) => h.children);
    assert.equal(a.properties.target, "_blank", tag);
    assert.equal(a.children.length, 1, tag);
  }
});

// The Sätteri plugin: Sätteri calls `element.visit(node, ctx)` for each <a>; this ctx is a stand-in for the three calls
// the plugin uses (setProperty, parent, appendChild), with the parents known from the tree built by the test.
function visitLinks(root) {
  const parents = new Map();
  const walk = (node) => { for (const child of node.children ?? []) { parents.set(child, node); walk(child); } };
  walk(root);
  const ctx = {
    setProperty: (node, name, value) => { node.properties[name] = value; },
    parent: (node) => parents.get(node),
    appendChild: (node, child) => { node.children.push(child); },
  };
  const { element } = externalLinksPlugin({ isExternal, note: newTabNote, relWith })();
  assert.deepEqual(element.filter, ["a"]);
  const links = [];
  const find = (node) => { if (node.type === "element" && node.tagName === "a") links.push(node); (node.children ?? []).forEach(find); };
  find(root);
  for (const a of links) element.visit(a, ctx);
  return links;
}
const anchor = (href, extra = {}) => ({ ...link(href, "n-uf"), properties: { href, ...extra } });

test("satteri plugin: an external link opens in a new tab, keeps its rel, and gets the note", () => {
  const [a] = visitLinks({ type: "root", children: [el("p", anchor("https://n-uf.com", { rel: "nofollow" }))] });
  assert.equal(a.properties.target, "_blank");
  assert.deepEqual(a.properties.rel, ["nofollow", "noopener"]);
  assert.equal(a.children.length, 2);
  assert.deepEqual(a.children[1].properties.className, ["sr-only"]);
  assert.equal(a.children[1].children[0].value, newTabNote);
});

test("satteri plugin: an internal link is left alone", () => {
  const [a] = visitLinks({ type: "root", children: [el("p", anchor("/faq/"), anchor("https://site.example/x/"))] });
  assert.equal(a.properties.target, undefined);
  assert.equal(a.children.length, 1);
});

test("satteri plugin: in a heading the link opens in a new tab but gets no note", () => {
  for (const tag of ["h1", "h2", "h6"]) {
    const [a] = visitLinks({ type: "root", children: [el(tag, anchor("https://n-uf.com"))] });
    assert.equal(a.properties.target, "_blank", tag);
    assert.equal(a.children.length, 1, tag);
  }
});
