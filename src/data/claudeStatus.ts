// Claude's status (after cl_audit 26.12.0; Sources/ClaudeStatus.swift, ClaudeStatusSetting.swift, ClaudeStatusViews.swift): while
// Claude Code, claude.ai or the Claude API has an open incident on status.claude.com, a small dot sits after each profile's name
// on its dashboard card and at the top right of its menu bar icon, with one line saying what it is; a click on the line opens
// the page. cl_audit's background agent reads that public page for all profiles at once. Never says "all fine": no problem, no
// dot and no line. The site shows it through the dashboard's "Claude problem" demo key (data/cardStates.ts); the dot and the
// line are always in the page and html.claude-problem (cardState.ts) shows them, html.no-status (Privacy's switch) hides them.

/** The demo's incident: Claude Code has elevated errors since 14:10. */
export const STATUS_WORDS = {
  problem: "Claude reports a problem: Elevated errors on Claude Code · since 14:10",   // words: SEO (the app's, ClaudeStatus.line)
  help: "Open status.claude.com",   // words: SEO (the app's, ClaudeStatusViews)
  /** Settings ▸ General ▸ Privacy: the row's label, its switch's words and its ⓘ. */
  setting: "Show Claude's status problems",   // words: SEO (the app's, ClaudeStatusSetting)
  shown: "shown", hidden: "hidden",   // words: SEO (the app's, ClaudeStatusSetting)
  info: "While Claude Code, claude.ai or the Claude API has an open incident on status.claude.com, a small dot sits on each profile's menu bar icon and dashboard card, with one line saying what it is (a click opens the page). cl_audit's background agent reads that public page at most every 5 minutes, for all profiles at once, with nothing about you or your accounts in the request. Off: it isn't read, and nothing shows.",   // words: SEO (the app's, ClaudeStatusSetting)
};

const KEY = "cl_audit.showStatus";
/** Whether Show Claude's status problems is on (as built); this browser's choice. */
export function loadShowStatus(): boolean {
  try { return localStorage.getItem(KEY) !== "0"; } catch { return true; }
}
export function saveShowStatus(on: boolean) {
  try { localStorage.setItem(KEY, on ? "1" : "0"); } catch {}
}
