// Tests for the time-gone Mark on every limit bar (src/data/timeGone.mjs, as cl_audit's TimeGoneMarkRule / TimeGoneMark / PaceTick),
// and for what the demos pin: Mark is the default of every Time gone setting, the pace tick is the short one. Run: npm test.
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

test("the mark stands out 4 px over a bar of 5.3 px or more, 1.5 times a thinner bar's height", () => {
  assert.equal(markOverhang(9), 4);
  assert.equal(markOverhang(7), 4);
  assert.equal(markOverhang(5), 3.75);
  assert.equal(markOverhang(4), 3);
  // (the app: the tick is the bar's height and 8 pt, so 17 over 9, 15 over 7, 10 over 4, 12.5 over 5)
  for (const [bar, tick] of [[9, 17], [7, 15], [4, 10], [5, 12.5]]) assert.equal(bar + 2 * markOverhang(bar), tick);
});

test("the pace tick is only just taller than its bar, so it is the short one beside the mark", () => {
  assert.equal(PACE_TICK_OVERHANG, 1);
  assert.ok(PACE_TICK_OVERHANG < markOverhang(7));
  const css = read("src/styles/app.css");
  assert.match(css, /\.pn-ptick \{[^}]*top: -1px; bottom: -1px;/);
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
