// "Use a week reset…" (cl_audit, CHANGELOG "Unreleased", for 26.11.90; Sources/WeekReset.swift and cl_kit 26.11.11's
// WeekReset): when the week runs low, cl_audit offers Claude's week resets through Claude Code itself. It opens Terminal
// in the profile's own Claude Code folder running `claude "/limit-reset weekly"`: Claude Code shows the resets left and
// asks before using one. cl_audit never counts or uses resets itself.
// Where: the menu bar menu's item after the week line, from 95% of the week and while it's full; the card's green USE
// RESET key (above Switch account) and the Dock panel's, in its keys row, while the week is full. Only while Claude Code
// offers week resets on that folder (the demo's `weekResets`, data/demo.ts).
//
// Plain JS with no Astro imports so that scripts/week-reset.test.mjs can run it.

export const WEEK_RESET_WORDS = {
  menu: "Use a week reset…",   // words: SEO (the app's, WeekReset.swift: a menu item keeps its "…")
  key: "Use reset",   // words: SEO (the app's, WeekReset.swift: never an ellipsis on a key)
  help: "Opens Terminal: Claude Code shows the resets left and asks before using one.",   // words: SEO (the app's, WeekReset.swift)
  command: "/limit-reset weekly",   // (cl_kit's WeekReset.command: Claude Code's own)
};

/** The week's level from which a reset is offered (percent): cl_kit's one threshold, shared with cl_quick. */
export const WEEK_RESET_THRESHOLD = 95;

/** The week calls for a reset: the week at 95% or more as a person reads it (rounded, so 94.5 is, 94.4 isn't), or the
 *  week holds the profile back (full) (cl_kit's WeekReset.wanted). */
export function weekResetWanted(week, weekFull = false) {
  if (typeof week === "number" && Number.isFinite(week) && Math.round(week) >= WEEK_RESET_THRESHOLD) return true;
  return !!weekFull;
}

/** The menu bar menu's item: the week calls for a reset and Claude Code offers resets on the folder (WeekReset.inMenu). */
export const weekResetInMenu = ({ week, weekFull = false, offered }) => !!offered && weekResetWanted(week, weekFull);

/** What the item and the key say in the demo, where nothing opens (in the app's CHANGELOG's words). */
export const weekResetNote = (dir) =>
  `Terminal opens in ${dir} running Claude Code's own ${WEEK_RESET_WORDS.command}: Claude Code shows the resets left and asks before using one. cl_audit never counts or uses resets itself. Claude Code offers week resets only once Claude turns the feature on for the account, so for most accounts it doesn't show yet. This is a demo, so nothing opens.`;   // words: SEO (a demo note, after the app's CHANGELOG)

/** The card's and the Dock panel's key: only while the week is full (WeekReset.asKey). */
export const weekResetAsKey = ({ week, weekFull = false, offered }) => !!offered && !!weekFull && weekResetWanted(week, weekFull);
