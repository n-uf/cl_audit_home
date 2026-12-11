// The week's jump (after cl_audit 26.12.0; Modules/audit_ui/LimitJump.swift, LimitHistoryCard.swift, Sources/LimitJumpWords.swift):
// while the week rose 5 points or more within the last 6 hours, its card shows one line saying how much, since when and what likely
// used it. With Usage history on, a click opens the usage history on the Limit card at that jump; with it off there is no
// history to open, and the drivers open in a popover instead. The figures are the demo's own (the app reads the percent from
// Anthropic and the tokens from Claude Code's session files).
import { clockAgo } from "./demo";
import type { AccountId } from "./demo";

export const JUMP_WORDS = {
  helpOn: "What likely used it: open the usage history at this jump",   // words: SEO (the app's, LimitJumpLine)
  helpOff: "What the week's jump was",   // words: SEO (the app's, LimitJumpLine)
  title: (points: number) => `The week rose ${points} points`,   // words: SEO (the app's, LimitJumpWords.info)
  projects: "Projects", models: "Models",   // words: SEO (the app's, LimitDriversView)
  off: "Usage history is off, so cl_audit can't say what ran.",   // words: SEO (the app's, LimitDriversView)
  none: "No session on this Mac in that time: claude.ai, the Claude app or another Mac.",   // words: SEO (the app's, LimitDriversView)
  noRow: "No session on this Mac",   // words: SEO (the app's, LimitJumpWords.row)
  noLine: "no session on this Mac",   // words: SEO (the app's, LimitJumpWords.info)
  sessions: (n: number) => (n === 1 ? "1 session ran in that time" : `${n} sessions ran in that time`),   // words: SEO (the app's, LimitJumpWords.info)
  inLine: (n: number) => (n === 1 ? "1 session" : `${n} sessions`),   // words: SEO (the app's, LimitJumpWords.info)
  caveat: "Likely drivers, ranked by tokens. The percent comes from Anthropic and the tokens from Claude Code's session files, so they won't match exactly.",   // words: SEO (the app's, LimitDrivers.caveat)
};

/** One jump of the week: when it started and ended (minutes ago), the percents, what ran then. Shares are 0…1. */
export type Jump = { fromMin: number; toMin: number; from: number; to: number; sessions: number | null; projects: [string, number][]; models: [string, number][]; tokens: string };

/** The demo's jumps, newest first, for each profile. The first of the first profile is the card's line (the "Week jumped" state). */
export const JUMPS: Record<AccountId, Jump[]> = {
  home: [
    { fromMin: 130, toMin: 70, from: 62, to: 77, sessions: 3, projects: [["atlas", 0.6], ["docs", 0.25], ["web", 0.15]], models: [["Opus 5.5", 0.7], ["Sonnet 5", 0.3]], tokens: "≈ 9.2M" },
    { fromMin: 1 * 1440 + 340, toMin: 1 * 1440 + 255, from: 44, to: 55, sessions: 2, projects: [["atlas", 0.8], ["web", 0.2]], models: [["Opus 5.5", 1]], tokens: "≈ 6.4M" },
    { fromMin: 2 * 1440 + 520, toMin: 2 * 1440 + 470, from: 37, to: 44, sessions: null, projects: [], models: [], tokens: "" },
  ],
  work: [{ fromMin: 1 * 1440 + 200, toMin: 1 * 1440 + 150, from: 48, to: 56, sessions: 1, projects: [["billing", 1]], models: [["Sonnet 5", 1]], tokens: "≈ 2.1M" }],
  side: [],
};

const WD = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const day = (min: number) => new Date(Date.now() - min * 60000);
/** The time in the person's format, with the weekday ("Thu 14:20") when it isn't today (LimitJumpWords.clock). */
const clock = (min: number, ref = 0) => (day(min).toDateString() === day(ref).toDateString() ? clockAgo(min) : `${WD[day(min).getDay()]} ${clockAgo(min)}`);

export const points = (j: Jump) => Math.max(Math.round(j.to - j.from), 1);
/** "Thu 13:10 – 14:20": the end's time alone on the start's day, else with its weekday. */
export const whenWords = (j: Jump) => `${clock(j.fromMin)} – ${clock(j.toMin, j.fromMin)}`;
/** "Atlas · 3 sessions · Opus 5.5": the biggest project and model (the line's tail, a row's summary). */
const tail = (j: Jump) => (j.projects.length ? [j.projects[0][0], ...(j.sessions != null ? [JUMP_WORDS.inLine(j.sessions)] : []), ...(j.models.length ? [j.models[0][0]] : [])] : [JUMP_WORDS.noLine]);
/** "+15 points since 13:10 · atlas · 3 sessions · Opus 5.5" (nothing about who while Usage history is off). */
export const headline = (j: Jump, historyOff = false) => [`+${points(j)} points since ${clock(j.fromMin)}`, ...(historyOff ? [] : tail(j))].join(" · ");
/** A row of the Limit card: what ran. */
export const summary = (j: Jump) => (j.projects.length ? tail(j).join(" · ") : JUMP_WORDS.noRow);

/** The card's line, muted, a link with " ›". `id`: the profile whose Limit card a click opens. */
export function jumpLineHTML(id: AccountId, historyOff = false) {
  const j = JUMPS[id][0];
  if (!j) return "";
  return `<button type="button" class="jump-line" data-jump-open="${id}" title="${historyOff ? JUMP_WORDS.helpOff : JUMP_WORDS.helpOn}"${historyOff ? ' aria-haspopup="dialog" aria-expanded="false"' : ""}>${headline(j, historyOff)} ›</button>` +
    (historyOff ? jumpPopHTML(id) : "");
}

const pct = (s: number) => `${Math.round(Math.min(Math.max(s, 0), 1) * 100)}%`;
/** A jump's likely drivers: when, how far the bar moved, the projects and models by their share of the tokens (a bar each), the
 *  sessions, and the caveat. With Usage history off: only that it is off. */
export function driversHTML(j: Jump, historyOff = false) {
  const group = (t: string, rows: [string, number][]) => rows.length
    ? `<div class="jp-g"><b>${t.toUpperCase()}</b>${rows.map(([n, s]) => `<div class="jp-r"><span class="jp-n1">${n}</span><span class="jp-bar"><i style="width:${Math.max(3, Math.min(Math.max(s, 0), 1) * 100)}%"></i></span><span class="jp-p">≈ ${pct(s)}</span></div>`).join("")}</div>` : "";
  const body = historyOff ? `<p class="jp-c2">${JUMP_WORDS.off}</p>`
    : !j.projects.length && !j.models.length ? `<p class="jp-c2">${JUMP_WORDS.none}</p>`
    : group(JUMP_WORDS.projects, j.projects) + group(JUMP_WORDS.models, j.models) + (j.sessions != null ? `<div class="jp-s2">${JUMP_WORDS.sessions(j.sessions)}</div>` : "");
  return `<div class="jp-t">${JUMP_WORDS.title(points(j))}</div><div class="jp-s">${whenWords(j)} · ${Math.round(j.from)}% → ${Math.round(j.to)}%</div>${body}<p class="jp-c">${JUMP_WORDS.caveat}</p>`;
}
/** The popover beside the line while Usage history is off (there is no history to open). */
export function jumpPopHTML(id: AccountId) {
  const j = JUMPS[id][0];
  return j ? `<div class="jump-pop" role="dialog" aria-label="${JUMP_WORDS.title(points(j))}" hidden>${driversHTML(j, true)}</div>` : "";
}
