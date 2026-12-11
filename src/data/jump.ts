// The week's jump (after cl_audit 26.12.0; Modules/audit_ui/LimitJump.swift, Sources/LimitJumpWords.swift): while the week rose
// 5 points or more within the last 6 hours, its card shows one line saying how much, since when and what likely used it; a
// click opens the usage history at that jump (its Limit card) and the line's popover ranks the likely drivers. The figures are
// the demo's own (the app reads the percent from Anthropic and the tokens from Claude Code's session files).
import { clockAgo } from "./demo";

export const JUMP_WORDS = {
  help: "What likely used it: open the usage history at this jump",   // words: SEO (the app's, LimitJumpWords.info)
  noSession: "no session on this Mac",   // words: SEO (the app's, LimitJumpWords.info)
  title: (points: number) => `The week rose ${points} points`,   // words: SEO (the app's, LimitJump.swift)
  projects: "PROJECTS", models: "MODELS",   // words: SEO (the app's, LimitJump.swift)
  sessions: (n: number) => `${n} sessions ran in that time`,   // words: SEO (the app's, LimitJump.swift)
  caveat: "Likely drivers, ranked by tokens. The percent comes from Anthropic and the tokens from Claude Code's session files, so they won't match exactly.",   // words: SEO (the app's, LimitJump.swift)
};

/** The demo's jump: +15 points, from 62% to 77%, 130 to 70 minutes ago. */
const JUMP = { points: 15, from: 62, to: 77, fromMin: 130, toMin: 70, sessions: 3,
  projects: [["atlas", 60], ["docs", 25], ["web", 15]] as [string, number][], models: [["Opus 5.5", 70], ["Sonnet 5", 30]] as [string, number][] };

/** "+15 points since 16:29 · atlas · 3 sessions · Opus 5.5 ›": the card's line (the naming goes with Usage history off, html.no-history). */
export function jumpLineHTML() {
  const j = JUMP;
  return `<button type="button" class="jump-line" data-jump-open title="${JUMP_WORDS.help}" aria-haspopup="dialog" aria-expanded="false">+${j.points} points since ${clockAgo(j.toMin)}` +
    `<span class="jn"> · ${j.projects[0][0]} · ${j.sessions} sessions · ${j.models[0][0]}</span> <i aria-hidden="true">›</i></button>`;
}
/** The popover's drivers: the period and the percents, the projects and models with their shares, the sessions, the caveat. */
export function jumpPopHTML() {
  const j = JUMP, d = new Date(Date.now() - j.toMin * 60000), wd = d.toLocaleString("en-GB", { weekday: "short" });
  const group = (t: string, rows: [string, number][]) => `<div class="jp-g"><b>${t}</b>${rows.map(([n, s]) => `<div class="jp-r"><span>${n}</span><span>≈ ${s}%</span></div>`).join("")}</div>`;
  return `<div class="jump-pop" role="dialog" aria-label="${JUMP_WORDS.title(j.points)}" hidden><b class="jp-t">${JUMP_WORDS.title(j.points)}</b>` +
    `<div class="jp-s">${wd} ${clockAgo(j.fromMin)} – ${clockAgo(j.toMin)} · ${j.from}% → ${j.to}%</div>` +
    `${group(JUMP_WORDS.projects, j.projects)}${group(JUMP_WORDS.models, j.models)}<div class="jp-n">${JUMP_WORDS.sessions(j.sessions)}</div><p class="jp-c">${JUMP_WORDS.caveat}</p></div>`;
}
