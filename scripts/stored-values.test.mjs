// A value read back from this browser's storage, or from the address, counts only when it is one the page offers
// (run: npm test). The dashboard's own script can't be imported by node, so its source is read.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { register } from "node:module";

register("data:text/javascript," + encodeURIComponent(`
export async function resolve(spec, ctx, next) {
  if ((spec.startsWith("./") || spec.startsWith("../")) && !/\\.[mc]?[jt]s$/.test(spec)) {
    try { return await next(spec + ".ts", ctx); } catch {}
  }
  return next(spec, ctx);
}
export async function load(url, ctx, next) {
  if (url.endsWith(".json")) { const { readFileSync } = await import("node:fs"); return { format: "json", shortCircuit: true, source: readFileSync(new URL(url)) }; }
  return next(url, ctx);
}`));

let stored = {};
globalThis.localStorage = { getItem: (k) => (k === "cl_audit.settings.v4" ? JSON.stringify(stored) : null), setItem() {} };
globalThis.window = {};   // cardState.ts keeps the cards' state on window

const prefs = await import("../src/data/prefs.ts");
const panel = await import("../src/data/panelView.ts");
const cards = await import("../src/data/cardState.ts");

/** Stored or typed into the address by hand: names every object has, markup, CSS, other types. */
const WRONG = ["constructor", "__proto__", "toString", "", "nope", "<b>", "red;background:url(/x)", 7, null, ["orange"], { toString: 1 }];

test("a stored profile colour that isn't on offer is the profile's own", () => {
  for (const color of WRONG) {
    stored = { home: { color }, work: { color }, side: { color } };
    const p = prefs.loadPrefs();
    assert.deepEqual([p.home.color, p.work.color, p.side.color], ["orange", "teal", "purple"], JSON.stringify(color));
  }
  stored = { home: { color: "pink" } };
  assert.equal(prefs.loadPrefs().home.color, "pink", "one on offer is kept");
});

test("a stored panel design that doesn't exist is Segments, and it draws", () => {
  for (const design of WRONG) {
    stored = { home: { panel: design }, side: { panel: design } };
    const p = prefs.loadPrefs();
    assert.deepEqual([p.home.panel, p.side.panel], ["segments", "segments"], JSON.stringify(design));
    assert.match(panel.panelHTML("home", p.home.panel), /class="pn-segs"/);
  }
  for (const [design] of panel.designs) {
    stored = { home: { panel: design } };
    assert.equal(prefs.loadPrefs().home.panel, design, "one that exists is kept");
  }
});

test("?state= counts only when it names a demo state", () => {
  let asked = 0;
  globalThis.document = { querySelector: () => { asked++; return null; } };   // null: a page without the demo row
  for (const state of ["constructor", "__proto__", "toString", "nope", ""]) {
    globalThis.location = { search: `?state=${state}` };
    cards.applyUrlState();
  }
  assert.equal(asked, 0, "a wrong value does nothing");
  globalThis.location = { search: "?state=old-numbers" };
  cards.applyUrlState();
  assert.equal(asked, 1, "a known one goes on to the demo row");
});

test("?limit= counts only when it is a profile", () => {
  const page = readFileSync(new URL("../src/pages/dashboard.astro", import.meta.url), "utf8");
  assert.match(page, /if \(want && allIds\.includes\(want\)\) openLimit\(want\);/);
  assert.equal(page.match(/get\("limit"\)/g).length, 1, "read in one place");
});
