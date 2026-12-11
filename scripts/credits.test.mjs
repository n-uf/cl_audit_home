// Tests for src/data/credits.mjs (the Credits bar's rule and words, as cl_audit's Credits.bar; run: npm test).
import { test } from "node:test";
import assert from "node:assert/strict";
import { creditsBar, creditsColor, CREDITS_COLORS } from "../src/data/credits.mjs";

const usd = (o) => ({ enabled: true, currency: "USD", ...o });

test("off: no bar at all", () => {
  assert.equal(creditsBar(null), null);
  assert.equal(creditsBar({ enabled: false, used: 6.4, cap: 10, currency: "USD" }), null);
});

test("with a cap and the amount spent: the share of the cap, this month under it", () => {
  assert.deepEqual(creditsBar(usd({ used: 6.4, cap: 10 })), { value: "$6.40 of $10", percent: 64, level: "green", period: "this month" });
});

test("amber from 80% of the cap, crimson once it is reached or the credits ran out", () => {
  assert.equal(creditsBar(usd({ used: 7.99, cap: 10 })).level, "green");
  assert.equal(creditsBar(usd({ used: 8, cap: 10 })).level, "amber");
  assert.equal(creditsBar(usd({ used: 10, cap: 10 })).level, "crimson");
  const over = creditsBar(usd({ used: 12.5, cap: 10 }));
  assert.equal(over.level, "crimson");
  assert.equal(over.percent, 100);
  assert.equal(creditsBar(usd({ out: true, used: 3, cap: 10 })).level, "crimson");
});

test("amounts are rounded to the currency's minor digits first, so $9.996 is full", () => {
  assert.deepEqual(creditsBar(usd({ used: 9.996, cap: 10 })), { value: "$10 of $10", percent: 100, level: "crimson", period: "this month" });
});

test("no cap: the amount and the period on one line, no bar", () => {
  assert.deepEqual(creditsBar(usd({ used: 6.4 })), { value: "$6.40 this month", percent: null, level: "green", period: null });
});

test("a cap but no amount spent: the cap alone; a cap of nothing is crimson", () => {
  assert.deepEqual(creditsBar(usd({ cap: 10 })), { value: "Cap $10", percent: null, level: "green", period: null });
  assert.equal(creditsBar(usd({ used: 2, cap: 0 })).value, "Cap $0");
  assert.equal(creditsBar(usd({ used: 2, cap: 0 })).level, "crimson");
});

test("no amounts, or no currency: On; ran out: Out of credits", () => {
  assert.deepEqual(creditsBar(usd({})), { value: "On", percent: null, level: "green", period: null });
  assert.equal(creditsBar({ enabled: true, used: 6.4, cap: 10 }).value, "On");
  assert.equal(creditsBar({ enabled: true, used: 6.4, cap: 10, currency: "dollars" }).value, "On");
  assert.deepEqual(creditsBar({ enabled: false, out: true }), { value: "Out of credits", percent: null, level: "crimson", period: null });
});

test("never a number made up: below zero or not finite counts as absent", () => {
  assert.equal(creditsBar(usd({ used: -1, cap: 10 })).value, "Cap $10");
  assert.equal(creditsBar(usd({ used: Number.NaN })).value, "On");
  assert.equal(creditsBar(usd({ used: 5, cap: Number.POSITIVE_INFINITY })).value, "$5 this month");
});

test("another currency: its own sign and digits", () => {
  assert.equal(creditsBar({ enabled: true, currency: "jpy", used: 640.4, cap: 1000 }).value, "¥640 of ¥1,000");
  assert.equal(creditsBar({ enabled: true, currency: "EUR", used: 6.4, cap: 10 }).value, "€6.40 of €10");
});

test("colours: the level's, grey for old figures", () => {
  const bar = creditsBar(usd({ used: 8.5, cap: 10 }));
  assert.equal(creditsColor(bar), CREDITS_COLORS.amber);
  assert.equal(creditsColor(bar, true), CREDITS_COLORS.grey);
});

// ── the Credits row (Credits.row, after 26.12.0) ───────────────────────────────────────────────────────────────────
import { creditsRow, creditsFill, creditsBreathing, creditsSegmentTone } from "../src/data/credits.mjs";

test("row: off, no row", () => {
  assert.equal(creditsRow(null), null);
  assert.equal(creditsRow({ enabled: false, used: 1, cap: 2, currency: "USD" }), null);
});

test("row: the plan pays: grey words, slate bar, the amount by the share of the cap", () => {
  const r = creditsRow(usd({ used: 20.6, cap: 164 }));
  assert.equal(r.state, "spent");
  assert.equal(r.words, "not in use now");
  assert.equal(r.amount, "$20.60");
  assert.equal(r.capWords, "of $164");
  assert.equal(r.tone, "amber");
  assert.equal(r.barTone, "slate");
  assert.equal(r.lamp, null);
  assert.equal(r.panelLine, null);
  assert.equal(r.help, "Spent $20.60 of $164 this month");
  assert.equal(creditsRow(usd({ used: 0, cap: 164 })).words, "not used this month");
  assert.equal(creditsRow(usd({ used: 0, cap: 164 })).tone, "grey");
  assert.equal(creditsRow(usd({ used: 140, cap: 164 })).tone, "red");
});

test("row: a limit full: in use now, amber, its lamp breathes, the panel says on credits", () => {
  const r = creditsRow(usd({ used: 20.6, cap: 164 }), true);
  assert.equal(r.state, "spending");
  assert.equal(r.words, "in use now");
  assert.equal(r.lamp, "amber");
  assert.equal(r.barTone, "amber");
  assert.deepEqual(r.panelLine, { text: "on credits", tone: "amber" });
  const near = creditsRow(usd({ used: 148, cap: 164 }), true);
  assert.equal(near.state, "nearCap");
  assert.equal(near.words, "in use · $16 left");
  assert.equal(near.wordsTone, "red");
});

test("row: used up is all red, the cap reached or out of credits", () => {
  const r = creditsRow(usd({ used: 164, cap: 164 }));
  assert.equal(r.state, "usedUp");
  assert.equal(r.words, "used up this month");
  assert.equal(r.percent, 100);
  assert.equal(r.lamp, "red");
  assert.deepEqual(r.panelLine, { text: "credits used up", tone: "red" });
  assert.equal(creditsRow({ enabled: false, out: true, currency: "USD", used: 3, cap: 10 }).words, "out of credits");
});

test("row: no cap, no amount, no currency", () => {
  const nocap = creditsRow(usd({ used: 4.2 }));
  assert.equal(nocap.amount, "$4.20");
  assert.equal(nocap.capWords, null);
  assert.equal(nocap.percent, null);
  assert.equal(creditsRow(usd({})).amount, "On");
  assert.equal(creditsRow(usd({ cap: 164 })).amount, "–");
  assert.equal(creditsRow({ enabled: true, used: 5, cap: 10 }).amount, "On");
});

test("row: a segment fills by the exact share, the part being spent into breathes", () => {
  assert.equal(creditsFill(12.6, 0), 1);
  assert.ok(Math.abs(creditsFill(12.6, 1) - 0.512) < 1e-9);
  assert.equal(creditsFill(12.6, 2), 0);
  const r = creditsRow(usd({ used: 20.6, cap: 164 }), true);
  assert.deepEqual(creditsBreathing(r), { index: 1, tone: "amber", partial: true });
  const onEnd = creditsRow(usd({ used: 41, cap: 164 }), true);   // exactly 3 of 12
  assert.deepEqual(creditsBreathing(onEnd), { index: 3, tone: "amber", partial: false });
  assert.equal(creditsBreathing(creditsRow(usd({ used: 20.6, cap: 164 }))), null);
  assert.equal(creditsSegmentTone(creditsRow(usd({ used: 148, cap: 164 }), true), 11), "red");
});
