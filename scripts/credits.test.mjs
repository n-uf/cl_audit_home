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
