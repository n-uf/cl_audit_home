// Tests for src/data/weekReset.mjs ("Use a week reset…": where it shows, as cl_audit's WeekReset; run: npm test).
import { test } from "node:test";
import assert from "node:assert/strict";
import { weekResetWanted, weekResetInMenu, weekResetAsKey, WEEK_RESET_WORDS } from "../src/data/weekReset.mjs";

test("the week calls for a reset from 95% as a person reads it, or while it's full", () => {
  assert.equal(weekResetWanted(94.4), false);
  assert.equal(weekResetWanted(94.5), true);
  assert.equal(weekResetWanted(97), true);
  assert.equal(weekResetWanted(null, true), true);
  assert.equal(weekResetWanted(Number.NaN), false);
});

test("the menu item from 95% and while full, only where Claude Code offers resets", () => {
  assert.equal(weekResetInMenu({ week: 96, offered: true }), true);
  assert.equal(weekResetInMenu({ week: 96, offered: false }), false);
  assert.equal(weekResetInMenu({ week: 61, offered: true }), false);
  assert.equal(weekResetInMenu({ week: 100, weekFull: true, offered: true }), true);
});

test("the key only while the week is full", () => {
  assert.equal(weekResetAsKey({ week: 96, offered: true }), false);
  assert.equal(weekResetAsKey({ week: 100, weekFull: true, offered: true }), true);
  assert.equal(weekResetAsKey({ week: 100, weekFull: true, offered: false }), false);
});

test("a key never ends with an ellipsis; the menu item keeps its own", () => {
  assert.ok(!WEEK_RESET_WORDS.key.endsWith("…"));
  assert.ok(WEEK_RESET_WORDS.menu.endsWith("…"));
});
