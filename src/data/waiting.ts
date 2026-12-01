// Waiting on you: from the frozen sketch (cl_audit docs/design/waiting-on-you-sketch.html, c96ac185); re-check against the
// code once it lands on main.
//
// A profile's Claude Code sessions that wait for you (a permission, a question) or have finished, shown in cl_audit: a
// collapsed line under the dashboard card's bars that opens to a list of at most 3 rows (up and down keys and a scroll move
// it, "1–3 of 5" says where it is, a fade at the edge says there's more), a small amber count after the profile's menu bar
// icon (finished doesn't count) with the rows in its menu (at most 3, then "2 more"), a notification, and in Settings ▸ the
// profile a WAITING ON YOU card, folded to one line, whose switch asks first (the approval sheet, or the sheet saying
// Claude Code has helpers switched off). Not built in the app yet (round 3 of the sketch), so every piece of the demo is
// here, behind WAITING_ON_YOU: the card's slot (AccountCard.astro), the menu bar's count and rows (layouts/Desktop.astro,
// data/menubar.ts), the Settings card and its sheet (SettingsPage.astro, pages/settings.astro) and the styles (app.css,
// "Waiting on you") only call into this module.
// Left out on purpose: the sketch's section 6 (Claude Code permissions, a separate proposal) and what a row's click does
// (section 7, still open: rows take no click). Sample folder names are the sketch's; the profiles are the demo's.
import type { AccountId } from "./demo";
import { accounts } from "./demo";
import { loadPrefs } from "./prefs";
// (whatNow touches window as it loads, and data/menubar.ts, which calls in here, is loaded at build time too: it comes in
// only when the Details note is shown)

/** The one switch for the whole demo of Waiting on you: false hides every piece of it. */
export const WAITING_ON_YOU = true;

/** The sketch's words (round 3). */
export const WAITING_WORDS = {
  title: "Waiting on you",   // words: SEO (the sketch's)
  permission: "Needs permission",   // words: SEO (the sketch's)
  question: "Question",   // words: SEO (the sketch's)
  finished: "Finished",   // words: SEO (the sketch's)
  more: (n: number) => `${n} more`,   // words: SEO (the sketch's)
  of: (a: number, b: number, n: number) => `${a}–${b} of ${n}`,   // words: SEO (the sketch's)
  // the notification's title, after "Claude <name>: "
  ntPermission: "needs permission",   // words: SEO (the sketch's)
  ntQuestion: "has a question",   // words: SEO (the sketch's)
  ntFinished: "finished",   // words: SEO (the sketch's)
  // Settings ▸ the profile ▸ WAITING ON YOU
  switchLabel: "Waiting sessions",   // words: SEO (the sketch's)
  switchWords: "tell me when Claude Code waits for me",   // words: SEO (the sketch's)
  switchLine: "Lists sessions that need your OK or an answer, under this profile's usage.",   // words: SEO (the sketch's)
  notifications: "Notifications",   // words: SEO (the sketch's)
  notifyOff: "Off", notifyNeeds: "Needs you", notifyFinished: "+ Finished",   // words: SEO (the sketch's)
  notifyLine: "Needs you: a permission or a question. + Finished: also when a session is done.",   // words: SEO (the sketch's)
  sound: "Sound",   // words: SEO (the sketch's)
  soundWords: "with the alert sound",   // words: SEO (the sketch's)
  hint: "Sessions on this Mac that have waited 6 s or more. Cloud and SSH sessions aren't shown.",   // words: SEO (the sketch's)
  stateOn: "on", stateOff: "off",   // words: SEO (the sketch's: "on · needs you", "off")
  // the approval sheet, and the one when Claude Code blocks it
  askTitle: (name: string) => `Turn on Waiting on you for Claude ${name}?`,   // words: SEO (the sketch's)
  askText: "cl_audit adds a small helper to Claude Code for this profile so it can tell when a session waits for you. Your own settings stay as they are; turning this off removes it.",   // words: SEO (the sketch's)
  details: "Details",   // words: SEO (the sketch's)
  cancel: "Cancel", allow: "Allow", close: "Close",   // words: SEO (the sketch's)
  blockedTitle: "Claude Code has helpers switched off here",   // words: SEO (the sketch's)
  blockedText: "Claude Code's settings for this profile switch off helpers like this one, so cl_audit can't see when a session waits.",   // words: SEO (the sketch's)
  blockedKeep: "cl_audit leaves that setting as it is.",   // words: SEO (the sketch's)
  // a demo note (the sketch: "Details stays collapsed; open, it shows the exact lines, read only")
  detailsNote: "Open, it shows the exact lines cl_audit adds to Claude Code for this profile, read only. This is a demo, so it adds none.",   // words: SEO (a demo note, after the sketch)
};

type Why = "permission" | "question" | "finished";
type Row = { folder: string; why: Why; ago: string };
/** Sample sessions, oldest first, finished last (the sketch's: "home" has its 2 waiting and 1 finished, "work" its 5
 *  waiting, "side" none). */
const ROWS: Record<AccountId, Row[]> = {
  home: [{ folder: "my-app", why: "permission", ago: "2 min" }, { folder: "docs-site", why: "question", ago: "now" }, { folder: "api-server", why: "finished", ago: "4 min" }],
  work: [
    { folder: "my-app", why: "permission", ago: "12 min" }, { folder: "billing", why: "permission", ago: "5 min" },
    { folder: "docs-site", why: "question", ago: "1 min" }, { folder: "infra", why: "permission", ago: "now" }, { folder: "scripts", why: "question", ago: "now" },
  ],
  side: [],
};
const WINDOW = 3;   // the card's and the menu's rows: never more than 3

type Notify = "off" | "needs" | "finished";
/** A profile's Settings ▸ Waiting on you: on (it asks first), Notifications, Sound; `blocked`: Claude Code's settings for
 *  the profile switch off helpers (the demo's "side"), `refused`: a try to turn it on met that (the amber line). */
type WaitSet = { on: boolean; notify: Notify; sound: boolean; blocked: boolean; refused: boolean };
const DEFAULTS: Record<AccountId, WaitSet> = {
  home: { on: true, notify: "needs", sound: true, blocked: false, refused: false },
  work: { on: true, notify: "needs", sound: true, blocked: false, refused: false },
  side: { on: false, notify: "needs", sound: true, blocked: true, refused: false },
};
type State = { set: Record<AccountId, WaitSet>; cardOpen: Partial<Record<AccountId, boolean>>; top: Partial<Record<AccountId, number>>; settingsOpen: boolean };
const w = (typeof window !== "undefined" ? window : {}) as any;
// kept on window like the cards' switches: it survives page changes, not a reload
const state = (): State => (w.__clWaiting ??= { set: JSON.parse(JSON.stringify(DEFAULTS)), cardOpen: {}, top: {}, settingsOpen: false });

const rowsOf = (id: AccountId) => (WAITING_ON_YOU && state().set[id].on ? ROWS[id] : []);
/** How many sessions need you (finished doesn't count). */
const needs = (id: AccountId) => rowsOf(id).filter((r) => r.why !== "finished").length;
/** The profile's name as set in Settings. */
const nameOf = (id: AccountId) => loadPrefs()[id].name.trim() || accounts.find((a) => a.id === id)!.name;

const rowHTML = (r: Row) => `<div class="wy-r${r.why === "finished" ? " done" : ""}"><i class="wy-l ${r.why === "finished" ? "grn" : "amb"}" aria-hidden="true"></i>` +
  `<b class="wy-f">${r.folder}</b><span class="wy-w">${WAITING_WORDS[r.why]}</span><span class="wy-a">${r.ago}</span></div>`;
const countHTML = (n: number) => (n ? `<span class="wy-n" aria-label="${n} need you">${n}</span>` : "");
const navIcon = (up: boolean) => `<svg viewBox="0 0 10 10" width="9" height="9" aria-hidden="true"><path d="${up ? "M2 6.5 5 3.5l3 3" : "M2 3.5 5 6.5l3-3"}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

/** The card's part, under the bars: collapsed, one line (the title and the count; with only finished sessions no count);
 *  open, a window of at most 3 rows. With nothing waiting (or it off) there's no line at all. */
export function cardWaitingHTML(id: AccountId) {
  const rows = rowsOf(id);
  if (!rows.length) return "";
  const s = state(), n = needs(id), open = !!s.cardOpen[id];
  const head = (o: boolean) => `<button type="button" class="wy-hb" data-wy-toggle="${id}" aria-expanded="${o}"><i class="wy-chev${o ? " open" : ""}" aria-hidden="true">›</i><span class="wy-t">${WAITING_WORDS.title}</span>${countHTML(n)}</button>`;
  if (!open) return `<div class="wy wy-c"><div class="wy-h">${head(false)}</div></div>`;
  const last = Math.max(0, rows.length - WINDOW), top = Math.min(Math.max(0, s.top[id] ?? 0), last);
  const many = rows.length > WINDOW;
  const pos = many
    ? `<span class="wy-pos">${WAITING_WORDS.of(top + 1, top + WINDOW, rows.length)}</span>` +
      `<button type="button" class="pill small wy-nav" data-wy-nav="${id}" data-dir="-1" aria-label="Up"${top === 0 ? " disabled" : ""}>${navIcon(true)}</button>` +
      `<button type="button" class="pill small wy-nav" data-wy-nav="${id}" data-dir="1" aria-label="Down"${top === last ? " disabled" : ""}>${navIcon(false)}</button>`
    : "";
  const fade = many ? `${top > 0 ? " above" : ""}${top < last ? " below" : ""}` : "";
  return `<div class="wy"><div class="wy-h">${head(true)}<span class="wy-rule"></span>${pos}</div>` +
    `<div class="wy-win${fade}" data-wy-win="${id}">${rows.slice(top, top + WINDOW).map(rowHTML).join("")}</div></div>`;
}

/** The menu bar menu's part, under the profile's limits: the title and the count, at most 3 rows, then "2 more" opening
 *  the rest (the app's submenu; here it opens under it, as the menu's Claude window does). */
export function menuWaitingHTML(id: AccountId) {
  const rows = rowsOf(id);
  if (!rows.length) return "";
  const rest = rows.slice(WINDOW);
  return `<div class="wy wy-menu"><div class="wy-h"><span class="wy-t">${WAITING_WORDS.title}</span>${countHTML(needs(id))}<span class="wy-rule"></span></div>` +
    rows.slice(0, WINDOW).map(rowHTML).join("") +
    (rest.length ? `<button type="button" class="mbm-it wy-more" data-mbm="wymore" aria-expanded="false">${WAITING_WORDS.more(rest.length)}<span class="chev">›</span></button>` +
      `<div class="wy-subm" hidden>${rest.map(rowHTML).join("")}</div>` : "") + `</div>`;
}

/** The small amber count after a profile's menu bar icon while something needs you ("9+" beyond nine). */
export function menuCountHTML(id: AccountId) {
  const n = needs(id);
  return n ? `<span class="mb-c" aria-hidden="true">${n > 9 ? "9+" : n}</span>` : "";
}
/** The count for the icon's label (", 2 waiting"), or nothing while none need you. */
export function menuCountWords(id: AccountId) {
  const n = needs(id);
  return n ? `, ${n} waiting` : "";
}

/** Settings' folded state after the title: "on · needs you", "off". */
function stateWords(s: WaitSet) {
  if (!s.on) return WAITING_WORDS.stateOff;
  // (the sketch shows "on · needs you"; "on · + finished" and, with Notifications off, "on" alone are this demo's guess)
  return s.notify === "off" ? WAITING_WORDS.stateOn : `${WAITING_WORDS.stateOn} · ${(s.notify === "needs" ? WAITING_WORDS.notifyNeeds : WAITING_WORDS.notifyFinished).toLowerCase()}`;
}

/** The Settings card for the profile shown (SettingsPage.astro's [data-wy-settings]): folded to its title and state, open
 *  the switch row, its line, Notifications and Sound while it's on, and the hint at the foot. */
export function paintWaitingSettings(id: AccountId) {
  const card = document.querySelector<HTMLElement>("[data-wy-settings]");
  if (!card) return;
  card.hidden = !WAITING_ON_YOU;
  if (!WAITING_ON_YOU) return;
  card.dataset.wyFor = id;
  const st = state(), s = st.set[id], open = st.settingsOpen;
  card.classList.toggle("folded", !open);
  const seg = (k: Notify, t: string) => `<button type="button" data-wy-notify="${k}" class="${s.notify === k ? "on" : ""}" aria-pressed="${s.notify === k}">${t}</button>`;
  const sw = (attr: string, on: boolean, label: string, words: string) =>
    `<span class="ctl-pair"><button type="button" class="mswitch${on ? " on" : ""}" role="switch" aria-checked="${on}" ${attr} aria-label="${label}"></button><span class="sw-t">${words}</span></span>`;
  card.innerHTML =
    `<h4 class="wy-fold" data-wy-fold><button type="button" class="wy-foldb" aria-expanded="${open}"><i class="wy-chev${open ? " open" : ""}" aria-hidden="true">›</i>${WAITING_WORDS.title}</button>${open ? "" : `<span class="st">${stateWords(s)}</span>`}</h4>` +
    (open
      ? `<div class="srow"><span>${WAITING_WORDS.switchLabel} <i class="idot" title="${WAITING_WORDS.switchLine}">i</i></span>${sw("data-wy-on", s.on, WAITING_WORDS.switchLabel, WAITING_WORDS.switchWords)}</div>` +
        // the line under the switch; after a refused try, the blocked sentence in amber in its place
        (s.refused && !s.on ? `<p class="g-note sub rline wy-amb">${WAITING_WORDS.blockedText}</p>` : `<p class="g-note sub rline">${WAITING_WORDS.switchLine}</p>`) +
        (s.on
          ? `<div class="srow seg-row wy-seg"><span>${WAITING_WORDS.notifications}</span><span class="switch small-switch" role="group" aria-label="${WAITING_WORDS.notifications}">${seg("off", WAITING_WORDS.notifyOff)}${seg("needs", WAITING_WORDS.notifyNeeds)}${seg("finished", WAITING_WORDS.notifyFinished)}</span></div>` +
            `<p class="g-note sub rline">${WAITING_WORDS.notifyLine}</p>` +
            `<div class="srow"><span>${WAITING_WORDS.sound}</span>${sw("data-wy-sound", s.sound, WAITING_WORDS.sound, WAITING_WORDS.soundWords)}</div>`
          : "") +
        `<p class="g-note sub wy-hint">${WAITING_WORDS.hint}</p>`
      : "");
}

/** The sheet over Settings when the switch is turned on: the approval (Cancel, Allow, a collapsed Details), or, where
 *  Claude Code switches helpers off, the sheet that says so (Close). */
function openSheet(id: AccountId) {
  const veil = document.querySelector<HTMLElement>("[data-wy-veil]");
  if (!veil) return;
  const s = state().set[id];
  veil.dataset.wyFor = id;
  veil.innerHTML = s.blocked
    ? `<div class="dialog wy-sheet" role="alertdialog" aria-modal="true" aria-labelledby="wy-sheet-t"><b id="wy-sheet-t">${WAITING_WORDS.blockedTitle}</b>` +
      `<p>${WAITING_WORDS.blockedText}</p><p>${WAITING_WORDS.blockedKeep}</p>` +
      `<div class="dialog-btns"><button type="button" class="pill small" data-wy-sheet="close">${WAITING_WORDS.close}</button></div></div>`
    : `<div class="dialog wy-sheet" role="alertdialog" aria-modal="true" aria-labelledby="wy-sheet-t"><b id="wy-sheet-t">${WAITING_WORDS.askTitle(nameOf(id))}</b>` +
      `<p>${WAITING_WORDS.askText}</p>` +
      `<p class="wy-det"><button type="button" class="linkish" data-wy-sheet="details">${WAITING_WORDS.details}</button> <b aria-hidden="true">›</b></p>` +
      `<div class="dialog-btns"><button type="button" class="pill small" data-wy-sheet="cancel">${WAITING_WORDS.cancel}</button>` +
      `<button type="button" class="disp xs trustlike sw-acc wy-allow" data-wy-sheet="allow"><em>${WAITING_WORDS.allow}</em></button></div></div>`;
  veil.hidden = false;
  veil.querySelector<HTMLElement>(".dialog")?.scrollIntoView({ block: "center" });
  veil.querySelector<HTMLElement>("[data-wy-sheet='cancel'], [data-wy-sheet='close']")?.focus();
}
/** Closes the sheet; the Settings card is drawn again and the focus goes back to its switch. */
function closeSheet() {
  const veil = document.querySelector<HTMLElement>("[data-wy-veil]");
  if (!veil || veil.hidden) return;
  veil.hidden = true; veil.innerHTML = "";
  repaintAll();
  document.querySelector<HTMLElement>("[data-wy-on]")?.focus();
}

/** The notification, as macOS shows it at the top right: "Claude home: needs permission · my-app"; with + Finished also
 *  the finished one. Shown when Notifications is set, so the visitor sees what arrives (sound: none in the demo). */
function notify(id: AccountId, kind: Notify) {
  document.querySelector(".wy-nts")?.remove();
  if (kind === "off") return;
  const name = nameOf(id), rows = ROWS[id];
  const pick = rows.filter((r) => r.why !== "finished").slice(0, 2).concat(kind === "finished" ? rows.filter((r) => r.why === "finished").slice(0, 1) : []);
  const words = (r: Row) => (r.why === "permission" ? WAITING_WORDS.ntPermission : r.why === "question" ? WAITING_WORDS.ntQuestion : WAITING_WORDS.ntFinished);
  const box = document.createElement("div");
  box.className = "wy-nts"; box.setAttribute("role", "status");
  box.innerHTML = pick.map((r) => `<div class="wy-nt"><span class="wy-nt-ic" aria-hidden="true"><i style="height:62%"></i><i style="height:40%"></i></span>` +
    `<b>Claude ${name}: ${words(r)} · ${r.folder}</b><span>now</span></div>`).join("");
  document.body.append(box);
  box.addEventListener("click", () => box.remove());
  setTimeout(() => box.remove(), 6000);
}

/** Redraws every card's part (the dashboard's cards carry a [data-wy-card] slot). */
export function paintWaitingCards() {
  document.querySelectorAll<HTMLElement>("[data-wy-card]").forEach((el) => {
    const html = cardWaitingHTML(el.dataset.wyCard as AccountId);
    if (el.innerHTML !== html) el.innerHTML = html;
    el.hidden = !html;
  });
}
const repaintAll = () => {
  paintWaitingCards();
  w.clMenuBar?.();
  const card = document.querySelector<HTMLElement>("[data-wy-settings]");
  if (card?.dataset.wyFor) paintWaitingSettings(card.dataset.wyFor as AccountId);
};

/** Registers the clicks once (the card's line and keys, the list's scroll, the menu's "2 more" is the menu's own, the
 *  Settings card and its sheet) and paints the page that just loaded. */
export function initWaiting() {
  if (!WAITING_ON_YOU) return;
  paintWaitingCards();
  if (w.__clWaitingInit) return;
  w.__clWaitingInit = true;
  const move = (id: AccountId, dir: number) => {
    const s = state(), last = Math.max(0, ROWS[id].length - WINDOW), now = s.top[id] ?? 0, next = Math.min(last, Math.max(0, now + dir));
    if (next === now) return false;
    s.top[id] = next; paintWaitingCards();
    return true;
  };
  document.addEventListener("click", (e) => {
    const t = e.target as HTMLElement;
    let b: HTMLElement | null;
    if ((b = t.closest("[data-wy-toggle]"))) {
      const id = b.dataset.wyToggle as AccountId, s = state();
      s.cardOpen[id] = !s.cardOpen[id];
      paintWaitingCards();
      document.querySelector<HTMLElement>(`[data-wy-toggle="${id}"]`)?.focus();
      return;
    }
    if ((b = t.closest("[data-wy-nav]"))) {
      const id = b.dataset.wyNav as AccountId, dir = Number(b.dataset.dir);
      move(id, dir);
      // the key keeps the focus while it can still move; at the end the other one takes it
      const keys = document.querySelectorAll<HTMLButtonElement>(`[data-wy-nav="${id}"]`);
      const same = [...keys].find((k) => k.dataset.dir === String(dir));
      (same && !same.disabled ? same : [...keys].find((k) => !k.disabled))?.focus();
      return;
    }
    // Settings ▸ Waiting on you
    if (t.closest("[data-wy-fold]")) { const s = state(); s.settingsOpen = !s.settingsOpen; repaintAll(); document.querySelector<HTMLElement>(".wy-foldb")?.focus(); return; }
    const card = t.closest<HTMLElement>("[data-wy-settings]"), id = card?.dataset.wyFor as AccountId | undefined;
    if (card && id) {
      const s = state().set[id];
      if (t.closest("[data-wy-on]")) {
        // turning it on asks first; off, the helper goes at once
        if (s.on) { s.on = false; repaintAll(); } else openSheet(id);
        return;
      }
      if ((b = t.closest("[data-wy-notify]"))) { s.notify = b.dataset.wyNotify as Notify; repaintAll(); notify(id, s.notify); return; }
      if (t.closest("[data-wy-sound]")) { s.sound = !s.sound; repaintAll(); return; }
    }
    const veil = t.closest<HTMLElement>("[data-wy-veil]");
    if ((b = t.closest("[data-wy-sheet]")) && veil) {
      const id2 = veil.dataset.wyFor as AccountId, s = state().set[id2], what = b.dataset.wySheet;
      if (what === "details") { void import("./whatNow").then((m) => m.showWhatNow(WAITING_WORDS.details, "", WAITING_WORDS.detailsNote)); return; }
      if (what === "allow") { s.on = true; s.refused = false; }
      if (what === "close" && s.blocked) s.refused = true;   // the switch stays off, with the same words in amber
      closeSheet();
      return;
    }
    if (veil && t === veil) closeSheet();   // a click outside the sheet: as Cancel
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });
  // a scroll in the open list moves its window one row (and the page only once it can't move further)
  document.addEventListener("wheel", (e) => {
    const win = (e.target as HTMLElement).closest?.<HTMLElement>("[data-wy-win]");
    if (!win || Math.abs(e.deltaY) < 4) return;
    if (move(win.dataset.wyWin as AccountId, e.deltaY > 0 ? 1 : -1)) e.preventDefault();
  }, { passive: false });
}
