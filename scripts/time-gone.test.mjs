// Tests for the time-gone Mark on every limit bar (src/data/timeGone.mjs, as cl_audit's TimeGoneMarkRule / TimeGoneMark / PaceTick),
// and for what the demos pin: Mark is the default of every Time gone setting, the pace tick stays inside its bar. Run: npm test.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { markAt, markOverhang, PACE_TICK_OVERHANG } from "../src/data/timeGone.mjs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("the mark shows on a limit with a number and a window between 1% and 100% gone", () => {
  assert.equal(markAt(38, 31), 31);
  assert.equal(markAt(0, 12.5), 12.5);
  assert.equal(markAt(38, 99.9), 99.9);
  assert.equal(markAt(99, 50), 50);
});

test("none for old numbers, a full limit, no number, a window under 1% gone or over", () => {
  assert.equal(markAt(38, 31, { old: true }), null);
  assert.equal(markAt(100, 31), null);
  assert.equal(markAt(38, 31, { none: true }), null);
  assert.equal(markAt(null, 31), null);
  assert.equal(markAt(38, null), null);
  assert.equal(markAt(5, 0.9), null);
  assert.equal(markAt(5, 1), 1);
  assert.equal(markAt(38, 100), null);
});

test("the mark stands out 2 px over a bar of 4 px or more, 1.5 px over a thinner one", () => {
  assert.equal(markOverhang(9), 2);
  assert.equal(markOverhang(7), 2);
  assert.equal(markOverhang(5), 2);
  assert.equal(markOverhang(4), 2);
  assert.equal(markOverhang(3.9), 1.5);
  assert.equal(markOverhang(3), 1.5);
  // (the app, c32a15d5: the tick is the bar's height and 4 pt, or 3 pt for a bar under 4 pt: 13 over 9, 9 over 5, 6 over 3)
  for (const [bar, tick] of [[9, 13], [7, 11], [5, 9], [4, 8], [3, 6]]) assert.equal(bar + 2 * markOverhang(bar), tick);
});

test("the pace tick is the bar's own height and 2 wide, so it stays inside the bar beside the mark", () => {
  assert.equal(PACE_TICK_OVERHANG, 0);
  assert.ok(PACE_TICK_OVERHANG < markOverhang(7));
  const css = read("src/styles/app.css");
  assert.match(css, /\.pn-ptick \{[^}]*top: 0; bottom: 0; width: 2px;/);
});

test("the mark is a 1.5 px capsule, white at .9, with a .75 px shadow", () => {
  const css = read("src/styles/app.css");
  assert.match(css, /\.pn-mark \{[^}]*width: 1\.5px; margin-left: -\.75px; border-radius: 999px; background: rgba\(255,255,255,\.9\); box-shadow: 0 0 \.75px rgba\(0,0,0,\.35\);/);
});

test("Mark is the default of the dashboard cards' and the widget's Time gone", () => {
  const prefs = read("src/data/prefs.ts");
  assert.match(prefs, /return "mark";\s*\}\s*export function saveTimeGone/);   // nothing stored: Mark; only a picked Bar is kept
  assert.match(read("src/data/widgetView.ts"), /tg: TimeGone = "mark"/);
  assert.match(read("src/data/panelView.ts"), /cardLimitsHTML\(id: AccountId, design: Design, tg: TimeGone = "mark"\)/);
  const page = read("src/components/SettingsPage.astro");
  for (const k of ["card", "widget", "icon"]) {
    assert.match(page, new RegExp(`data-${k}-tg="mark" class="on">Mark</button><button type="button" data-${k}-tg="bar">Bar</button>`), `${k}: Mark is lit as built`);
  }
});

test("every bar that has a mark draws it through the one rule", () => {
  const panel = read("src/data/panelView.ts");
  assert.ok(panel.includes("markAt(l.p, l.elapsed, l)"), "the panel's Glow, Numbers, Segments, Pace and FULL rows");
  assert.ok(read("src/data/menubar.ts").includes("markAt(p,"), "the menu bar menu's rows");
  assert.ok(read("src/components/Row.astro").includes("markAt("), "the launcher's rows");
  assert.ok(read("src/data/widgetView.ts").includes("markAt(p, e, { old })"), "the widget");
});
