// The dashboard cards' two switches, working in the demo (client side only): a profile's Claude window
// (open or quit) and its Dock icon (start or quit). A flipped switch shows its target at once, with a
// spinner for a moment ("opening…", "quitting…", "starting…"), then the final state. Opening and closing
// (Settings) is followed too: the Dock icon quits 10 s after the window, the window opens when the Dock
// icon starts, and so on. The state lives on window, so it survives page changes (not a reload).
// The dashboard's "Demo: other states" keys put one card (the home card, or the profile a state names: Plan ended's side) into
// a state (cardStates.ts) and back: its usage slot, keys row, plan badge and account line change, and a state with figures
// changes that profile's menu bar icon and menu too.
import { accounts, setFigures, setNoReading, updatedBadge, ageMin, NO_PLAN_WORDS, type AccountId } from "./demo";
import { loadPrefs, fillCardLimits } from "./prefs";
import { fullLimit, weekResetFor, endedTileHTML } from "./panelView";
import { weekResetNote, WEEK_RESET_WORDS } from "./weekReset.mjs";
import { showWhatNow } from "./whatNow";
import { signInNote, signInOtherNote } from "./signInNotes";
import { cardKeysHTML, fullKeys, usualKeys, inuseHTML } from "./cardKeys";
import { cardStates, demoProfile, stateProfile, stateSlotHTML, type CardStateKey } from "./cardStates";
import { isSplit, setSplit, windowLineHTML, TERMINAL, SPLIT_PROFILE } from "./split";

type S = { win: boolean; dock: boolean; winBusy?: "opening" | "quitting"; dockBusy?: "starting" | "quitting"; quitAt?: number };

const BUSY_MS = 1200;
const QUIT_AFTER_S = 10;   // the Dock icon quits this long after its Claude window

const w = window as any;
// The Dock icon app starts stopped (26.11.76): the Dock draws each profile's usage itself, so the app runs only once it is
// started, by a click on its Dock tile or its switch here (the card's chip says "stopped" until then, as the app's dockChip)
const state: Record<string, S> = (w.__clState ??= Object.fromEntries(accounts.map((a) => [a.id, { win: !!a.winOpen, dock: false }])));
/** A profile's window and Dock icon app as the demo has them now (the Dock's menu and details panel read it). */
export const dockState = (id: string) => ({ win: !!state[id]?.win, dock: !!state[id]?.dock });

// 26.11.82: a Dock icon app the visitor starts with a click on its Dock tile quits by itself a minute or two after they
// leave it, while the Dock draws its icon; its Claude window is left as it is. The app's rule (DockTile.quitsWhenIdle,
// IconApp.quitIfLeft): not started by the agent, the tile drawn, not the app in front, none of its own windows shown
// (its usage panels: the Claude window is another app's and doesn't count) for idleQuitAfter (60 s), checked on 30 s
// ticks. Here: never while its panel is open, not one started from the card's switch (the agent's to quit), and an open
// Claude window doesn't hold it. The demo waits AUTO_QUIT_MS (60 s plus a tick; window.__clAutoQuitMs overrides it, for
// the tries), then the chip and the Dock's running dot go back to stopped.
const AUTO_QUIT_MS = 90_000;
const byDock: Record<string, boolean> = (w.__clByDock ??= {});
const quitTimers: Record<string, number> = (w.__clQuitTimers ??= {});
const forget = (id: string) => { clearTimeout(quitTimers[id]); delete quitTimers[id]; delete byDock[id]; };
/** A click on a profile's Dock tile starts its Dock icon app, as its card switch does (With Dock icon included); the Dock
 *  bar calls this, and renderCards draws the Dock's running dot from the state. */
w.clDockStarted = (id: string) => {
  const s = state[id];
  if (s && !s.dock && !s.dockBusy) byDock[id] = true;
  setDock(id, true);
};
/** Its panel is open: the visitor is on it, so it doesn't quit. */
export function dockLooking(id: string) { clearTimeout(quitTimers[id]); delete quitTimers[id]; }
/** Its panel closed: one the visitor's click started quits by itself a while later. */
export function dockLeft(id: string) {
  if (!byDock[id]) return;
  clearTimeout(quitTimers[id]);
  quitTimers[id] = window.setTimeout(() => {
    delete quitTimers[id];
    if (!byDock[id]) return;
    delete byDock[id];
    if (state[id]?.dock) setDock(id, false, true);
  }, typeof w.__clAutoQuitMs === "number" ? w.__clAutoQuitMs : AUTO_QUIT_MS);
}
let ticker = 0;
// the state each card is shown in ("" = its own, with numbers), kept on window like the switches'
const shown: Record<string, CardStateKey | ""> = (w.__clCardShown ??= {});
/** The demo state a profile's card is in now: the one the demo row shows, on the profile it changes (the demo's own, or the one
 *  the state names); only on the page with the demo row (the home page's cards always have their numbers). */
const stateOf = (id: string): CardStateKey | "" => {
  const k = document.querySelector("[data-card-demo]") ? shown[demoProfile] ?? "" : "";
  return k && stateProfile(k) === id ? k : "";
};

// Opening and closing links a profile's Dock icon and Claude window; without a window there's nothing to link
const follows = (id: string) => {
  const pr = loadPrefs()[id as AccountId];
  // Dock icon runs With its window: it starts and quits with the window; the window switch: the window opens and
  // quits with the Dock icon. Neither without a window, and nothing without a Dock icon (26.10.10)
  const linked = pr.win && pr.showInDock;
  return { ...pr, iconFollows: linked && pr.dockRuns === "window", windowFollows: linked && pr.openClaude };
};

// A switch's state as the card's readout shows it: a short state word that always fits, and an optional detail
// after it (it scrolls in the space left on the line when it doesn't fit; see fitTick).
type Sub = [word: string, detail: string];
function winSub(s: S): Sub {
  return [s.winBusy === "opening" ? "opening…" : s.winBusy === "quitting" ? "quitting…" : s.win ? "open" : "closed", ""];
}
function dockSub(id: string, s: S): Sub {
  if (s.dockBusy === "starting") return ["starting…", ""];
  if (s.dockBusy === "quitting") return ["quitting…", ""];
  if (s.dock && s.quitAt) {
    const t = (s.quitAt - Date.now()) / 1000;
    return t < 0.5 ? ["quitting…", ""] : [`quits ${Math.ceil(t)} s`, "after the window"];
  }
  if (s.dock) return ["running", ""];
  // a stopped Dock icon never stops the usage or alerts: cl_audit's background agent reads every profile (26.10.11)
  return follows(id).iconFollows && !s.win && !s.winBusy ? ["starts", "with Claude"] : ["stopped", ""];   // words: SEO (the app's: Dock app runs ▸ With Claude)
}

/** Makes a detail scroll (seamless loop, starts after a pause) only when it is longer than its space. */
function fitTick(tick: HTMLElement) {
  const span = tick.firstElementChild as HTMLElement | null;
  if (!span) return;
  tick.classList.remove("moving");
  const one = span.offsetWidth;
  if (one <= tick.clientWidth) return;
  tick.classList.add("moving");
  const gap = parseFloat(getComputedStyle(span, "::after").paddingLeft) || 0;
  const shift = one - 6 + gap;   // one copy (without its 6 px lead) plus the gap to the next copy
  span.style.setProperty("--shift", `-${shift}px`);
  span.style.setProperty("--dur", `${Math.max(4, shift / 16)}s`);
}
export function fitTicks() { document.querySelectorAll<HTMLElement>(".pchip-sub .tick").forEach(fitTick); }

function setSub(el: HTMLElement, [word, detail]: Sub) {
  let w = el.querySelector<HTMLElement>("b");
  if (!w) { el.textContent = ""; w = document.createElement("b"); el.append(w); }
  if (w.textContent !== word) w.textContent = word;
  const shown = el.querySelector<HTMLElement>(".tick");
  if ((shown?.dataset.detail ?? "") === detail) return;
  shown?.remove();
  if (!detail) return;
  const tick = document.createElement("span");
  tick.className = "tick"; tick.dataset.detail = detail;
  const span = document.createElement("span");
  span.textContent = `· ${detail}`; span.dataset.t = `· ${detail}`;
  tick.append(span); el.append(tick);
  fitTick(tick);
}

function paint(chip: HTMLElement | null, sw: HTMLElement | null, on: boolean, busy: boolean, sub: Sub) {
  if (!chip || !sw) return;
  chip.classList.toggle("off", !on);
  sw.classList.toggle("on", on);
  sw.classList.toggle("busy", busy);
  sw.setAttribute("aria-checked", String(on));
  sw.toggleAttribute("aria-busy", busy);
  (sw as HTMLButtonElement).disabled = busy;
  const el = chip.querySelector<HTMLElement>("[data-sub]");
  if (el) setSub(el, sub);
}

/** A card in a state with no numbers (or back with them): the usage slot says why, the keys row, the plan badge's tone
 *  and the account line follow. A limit that is full keeps its own keys and red badge once the state is taken away. */
function paintState(card: HTMLElement, a: (typeof accounts)[number], win: boolean) {
  // the split (data/split.ts) shows wherever the profile's card is; the other states only on the page with the demo
  // row (the home page's cards always have their numbers)
  const split = isSplit(a.id);
  const key = split ? "split" : stateOf(a.id);
  if ((card.dataset.cardStateKey ?? "") === key) return;
  card.dataset.cardStateKey = key;
  // a state with numbers (its `figures`, already put on the profile by renderCards) draws the card as its own, unless it also
  // has a notice in the limits' place (Plan ended)
  const st = key && key !== "split" && (!cardStates[key].figures || cardStates[key].notice) ? cardStates[key] : undefined, full = !split && !!fullLimit(a.id);
  // a state with a line (Held back) has no notice: its limits stay, with no numbers, and the line goes under the account
  const notice = st && !st.line ? st : undefined, held = !!st?.line;
  const msg = card.querySelector<HTMLElement>("[data-card-msg]")!;
  msg.hidden = !notice;
  msg.className = `msgslot${notice ? ` ${notice.tone}` : ""}`;
  msg.innerHTML = notice ? stateSlotHTML(a, notice) : "";
  card.querySelector(".usage-slot")?.classList.toggle("msg", !!notice);
  card.querySelector("[data-card-limits]")?.toggleAttribute("data-none", held);
  // the one line under the account: Held back's muted one, or (a state with numbers) an amber one, as old numbers have
  const noteText = held ? st!.line! : key && key !== "split" ? cardStates[key].note?.(a) ?? "" : "";
  const note = card.querySelector<HTMLElement>("[data-inuse-note]");
  if (note) { note.hidden = !noteText; note.textContent = noteText; note.classList.toggle("amber", !held && !!noteText); }
  // the split by hand (sketch 97ebf0a): Terminal's numbers (fillCardLimits), its account on the account line, the amber
  // line under the numbers (a link to Settings ▸ Accounts) and the window key amber, then Terminal and ⋯
  card.querySelector("[data-split-line]")?.remove();
  if (split) card.querySelector(".usage-slot")?.insertAdjacentHTML("afterend", `<div class="split-line" data-split-line>${windowLineHTML(a.id)}</div>`);
  fillCardLimits();
  // (the week full: Use reset above Switch account, while Claude Code offers week resets: weekResetFor)
  card.querySelector("[data-card-keys]")!.innerHTML = cardKeysHTML(a, st ? st.keys : full ? { ...fullKeys, weekReset: weekResetFor(a.id).asKey } : usualKeys, win, split);
  card.querySelector("[data-inuse]")!.innerHTML = inuseHTML(split ? TERMINAL.email : a.email, split);
  const plan = card.querySelector(".plan");
  plan?.classList.toggle("red", st ? st.tone === "red" : full);
  plan?.classList.toggle("amber", st?.tone === "amber");
  const planName = plan?.querySelector<HTMLElement>("[data-plan]");
  // held back: no plan and no read time to show (the badge's "–" over "reading…", PlanBadge with neither: a seat not known
  // is a stale reading, Headline.otherReading, so StatusRecord.shown drops the plan and updatedAt, CardAgo.words(nil))
  // a plan that ended: NO PLAN over SINCE 11 DEC (NoPlanWords)
  if (planName) planName.textContent = held ? "–" : split ? TERMINAL.plan : a.endedSince != null ? NO_PLAN_WORDS.badgeTop : planName.dataset.plan!;
  card.querySelector(".inuse")?.classList.toggle("split", split);
  card.querySelector(".inuse")?.classList.toggle("out", !!st?.out);
  card.querySelector(".inuse")?.classList.toggle("unlit", !!st?.lampOff);
}

export function renderCards() {
  const root = document.documentElement;
  // a demo state with numbers puts its figures on the profile while the dashboard (the page with the demo row) shows it,
  // so its menu bar icon and menu and its Dock panels draw them too; elsewhere the profile has its own
  const figKey = document.querySelector("[data-card-demo]") ? shown[demoProfile] ?? "" : "";
  // Claude's status page reports a problem (the demo's Claude problem key): every profile's dot and line, and the menu bar icons'
  const problem = !!figKey && !!cardStates[figKey].claudeProblem;
  if (root.classList.contains("claude-problem") !== problem) { root.classList.toggle("claude-problem", problem); w.clMenuBar?.(); }
  // (the state's figures go on the profile it names: the demo's own, or another, Plan ended's side)
  let figuresChanged = false;
  // (a state with no weekly reading: the Capacity card doesn't count the profile, demo.ts NoReading)
  for (const a of accounts) {
    const why = (figKey && stateProfile(figKey) === a.id && cardStates[figKey].noReading) || null;
    if (setNoReading(a.id, why, why && figKey ? cardStates[figKey].heading(a) : "")) figuresChanged = true;
  }
  for (const a of accounts) {
    if (!setFigures(a.id, (figKey && stateProfile(figKey) === a.id && cardStates[figKey].figures) || null)) continue;
    figuresChanged = true;
    w.clMenuBar?.();
    // a card whose figures changed draws again, whatever its key now (back to its own: "", which an unset key also reads as,
    // so the mark is one no state has)
    document.querySelectorAll<HTMLElement>(`.acc[data-account="${a.id}"]`).forEach((c) => (c.dataset.cardStateKey = "-"));
  }
  // the Capacity card adds up these figures (dashboard.astro draws it again)
  if (figuresChanged) document.dispatchEvent(new Event("cl:figures"));
  for (const a of accounts) {
    // a plan that ended: the profile's Dock icon tile, on its card, is drawn as its label over "ended"
    document.querySelectorAll<HTMLElement>(`.ico[data-ico="${a.id}"]`).forEach((ico) => {
      const tile = ico.querySelector(":scope > .ico-ended");
      if (a.endedSince == null) { tile?.remove(); ico.classList.remove("ended"); return; }
      if (tile) return;
      ico.classList.add("ended");
      ico.insertAdjacentHTML("beforeend", endedTileHTML(a, parseFloat(ico.querySelector("img")?.getAttribute("width") ?? "") || 56));
    });
    const s = state[a.id];
    root.classList.toggle(`win-${a.id}`, s.win && !s.winBusy);
    document.querySelectorAll<HTMLElement>(`.acc[data-account="${a.id}"]`).forEach((card) => {
      paintState(card, a, s.win);
      // the read badge under the plan: "Updated 14:02" (its help: "12 min ago"), "43 min old" in amber once the numbers are old,
      // "reading…" while held back (as the app's CardAgo.words says it)
      const age = card.querySelector<HTMLElement>(".plan small");
      if (age) {
        const held = card.dataset.cardStateKey === "held";
        age.textContent = held ? "reading…" : updatedBadge(a);   // words: SEO (the app's, CardAgo.words)
        age.title = held || a.oldMin != null || a.endedSince != null ? "" : `${ageMin(a) < 1 ? "just now" : `${ageMin(a)} min ago`}`;
        age.classList.toggle("old", !held && a.oldMin != null);
        // within the badge: "Updated 14:02" when it fits, else the time alone (PlanBadge's ViewThatFits)
        if (!held && a.oldMin == null && age.clientWidth && age.scrollWidth > age.clientWidth + 1) age.textContent = age.textContent!.replace(/^Updated /, "");
      }
      const winOn = s.winBusy ? s.winBusy === "opening" : s.win;
      const dockOn = s.dockBusy ? s.dockBusy === "starting" : s.dock;
      paint(card.querySelector("[data-chip-w]"), card.querySelector("[data-win-switch]"), winOn, !!s.winBusy, winSub(s));
      paint(card.querySelector("[data-chip-d]"), card.querySelector("[data-dock-switch]"), dockOn, !!s.dockBusy, dockSub(a.id, s));
      const b = card.querySelector<HTMLElement>("[data-open-label]");
      const label = s.win ? "Show window" : "Open window";
      if (b && b.textContent !== label) b.textContent = label;
      b?.classList.toggle("unlit", !s.win);   // a lit LED means running: dark while the window is closed (26.11.0)
    });
    document.querySelectorAll<HTMLElement>(`[data-win-badge="${a.id}"]`).forEach((b) => (b.hidden = !(s.win && !s.winBusy)));
    // the Dock's running dot under the profile's Dock tile: only while its Dock icon app runs
    document.querySelectorAll<HTMLElement>(`.dock-item[data-pop="${a.id}"]`).forEach((b) => b.classList.toggle("launched", s.dock && !s.dockBusy));
  }
  // the site's one sentence under the demo row for the state shown (if it has one)
  document.querySelectorAll<HTMLElement>("[data-card-demo-note]").forEach((n) => {
    const k = shown[demoProfile], target = k ? accounts.find((x) => x.id === stateProfile(k)) : undefined;
    const text = k && target && cardStates[k].demoNote ? cardStates[k].demoNote!(target) : "";
    n.textContent = text; n.hidden = !text;
  });
  // the demo row's keys: lit while their state is shown
  document.querySelectorAll<HTMLElement>("[data-card-state]").forEach((b) => {
    const on = shown[demoProfile] === b.dataset.cardState;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
  });
  document.querySelectorAll<HTMLElement>("[data-split-demo-key]").forEach((b) => {
    const on = isSplit(SPLIT_PROFILE);
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
  });
}

function tick() {
  const any = Object.values(state).some((s) => s.quitAt);
  if (!any) { clearInterval(ticker); ticker = 0; }
  renderCards();
}
function startTicker() { if (!ticker) ticker = window.setInterval(tick, 500); }

export function setWin(id: string, on: boolean, byFollow = false) {
  const s = state[id];
  if (!s || s.winBusy || s.win === on) return;
  s.winBusy = on ? "opening" : "quitting";
  if (!on) document.querySelector(`.dapp[data-desktop="${id}"]`)?.setAttribute("hidden", "");
  renderCards();
  setTimeout(() => {
    s.win = on; s.winBusy = undefined;
    renderCards();
    if (byFollow) return;
    const pr = follows(id);
    if (on) {
      s.quitAt = undefined;   // opened again before the Dock icon quit
      if (pr.iconFollows && !s.dock && !s.dockBusy) setDock(id, true, true);
    } else if (pr.iconFollows && s.dock && !s.dockBusy) {
      s.quitAt = Date.now() + QUIT_AFTER_S * 1000;
      startTicker();
      setTimeout(() => { if (s.quitAt && Date.now() >= s.quitAt - 50) { s.quitAt = undefined; setDock(id, false, true); } }, QUIT_AFTER_S * 1000);
    }
    renderCards();
  }, BUSY_MS);
}

export function setDock(id: string, on: boolean, byFollow = false) {
  const s = state[id];
  if (!s || s.dockBusy || s.dock === on) return;
  if (!on) forget(id);   // quit by any way: nothing left to quit by itself
  s.quitAt = undefined;
  s.dockBusy = on ? "starting" : "quitting";
  renderCards();
  setTimeout(() => {
    s.dock = on; s.dockBusy = undefined;
    renderCards();
  }, BUSY_MS);
  if (!byFollow) {
    const pr = follows(id);
    if (pr.windowFollows) setTimeout(() => setWin(id, on, true), 0);
  }
}

export const isWindowOpen = (id: string) => !!state[id]?.win;

/** Closes the cards' ⋯ and Switch account menus; the focus goes back to the key that opened one if it was inside it. */
function closeCardMenus() {
  document.querySelectorAll<HTMLElement>(".more-menu, .nmenu").forEach((m) => {
    const opener = m.parentElement?.querySelector<HTMLElement>("[data-more], [data-switch-menu]");
    const refocus = !m.hidden && m.contains(document.activeElement);
    m.hidden = true;
    opener?.setAttribute("aria-expanded", "false");
    if (refocus) opener?.focus();
  });
}

/** Registers the click handling once and paints the cards of the page that just loaded. */
/** Links to demo states for guide images: /dashboard/?state=old-numbers, week-jumped, claude-problem, credits-in-use, plan-ended
 *  (any other value, or none, leaves the card as built). Read once on load, like the other demo keys' state. */
const URL_STATES: Record<string, CardStateKey> = {
  "old-numbers": "old", "week-jumped": "jump", "claude-problem": "problem", "credits-in-use": "creditsfull", "plan-ended": "ended",
};
export function applyUrlState() {
  const want = new URLSearchParams(location.search).get("state") ?? "";
  if (!Object.hasOwn(URL_STATES, want) || !document.querySelector("[data-card-demo]")) return;
  const key = URL_STATES[want];
  shown[demoProfile] = key;
  renderCards();
}

export function initCards() {
  if (!w.__clCardsInit) {
    w.__clCardsInit = true;
    document.addEventListener("click", (e) => {
      const t = e.target as HTMLElement;
      let b: HTMLElement | null;
      // the card's "⋯" and Switch account menus: one open at a time; their key opens or closes its own, any other click
      // (on an item, a switch, the page) closes them
      const menuBtn = t.closest<HTMLElement>("[data-more], [data-switch-menu]");
      if (menuBtn) {
        const m = menuBtn.parentElement!.querySelector<HTMLElement>(".more-menu, .nmenu")!, open = m.hidden;
        closeCardMenus();
        m.hidden = !open;
        menuBtn.setAttribute("aria-expanded", String(open));
        return;
      }
      closeCardMenus();
      // the week's jump line: with Usage history on a click opens the history on the Limit card at that jump (the dashboard, from
      // another page); with it off there is no history to open and the drivers open in a popover beside the line (LimitJumpLine)
      document.querySelectorAll<HTMLElement>(".jump-pop:not([hidden])").forEach((pop) => {
        if (!pop.contains(t) && !t.closest("[data-jump-open]")) { pop.hidden = true; pop.parentElement?.querySelector("[data-jump-open]")?.setAttribute("aria-expanded", "false"); }
      });
      if ((b = t.closest("[data-jump-open]"))) {
        const pop = b.parentElement!.querySelector<HTMLElement>(".jump-pop");
        if (pop) { pop.hidden = !pop.hidden; b.setAttribute("aria-expanded", String(!pop.hidden)); return; }
        const id = b.dataset.jumpOpen!;
        if (document.getElementById("history")) document.dispatchEvent(new CustomEvent("cl:open-limit", { detail: { id } }));
        else location.href = `/dashboard/?limit=${id}`;
        return;
      }
      if ((b = t.closest("[data-win-switch]"))) { setWin(b.dataset.winSwitch!, !state[b.dataset.winSwitch!].win); return; }
      // (started from its switch, it runs until quit: it doesn't quit by itself)
      if ((b = t.closest("[data-dock-switch]"))) { forget(b.dataset.dockSwitch!); setDock(b.dataset.dockSwitch!, !state[b.dataset.dockSwitch!].dock); return; }
      // Open window / Show window, the launcher rows and the Dock's Claude tiles open the demo window
      if ((b = t.closest("[data-open-desktop]"))) {
        const id = b.dataset.openDesktop!;
        setTimeout(() => {
          const panel = document.querySelector<HTMLElement>(`.dapp[data-desktop="${id}"]`);
          if (panel && !panel.hidden && !state[id].win) setWin(id, true);
        }, 0);
        return;
      }
      // ("Profile settings…" and the split's amber line: the capture listener below)
      // the "Demo: other states" keys: one card goes into that state; the same key again puts it back
      if ((b = t.closest("[data-card-state]"))) {
        const key = b.dataset.cardState as CardStateKey;
        shown[demoProfile] = shown[demoProfile] === key ? "" : key;
        renderCards();
        return;
      }
      // the Split key: work's Claude app and Terminal on different accounts (data/split.ts), on every surface at once;
      // the same key puts it back
      if (t.closest("[data-split-demo-key]")) { setSplit(SPLIT_PROFILE, !isSplit(SPLIT_PROFILE)); return; }
      // Refresh now (a key, or in ⋯): reads every profile's usage again
      if (t.closest("[data-refresh]")) {
        showWhatNow("Refresh now", "", "Reads every profile's usage again now. It doesn't use any of your limits. This is a demo, so nothing is read.");   // words: SEO
        return;
      }
      // Use reset (the card's key and the Dock panel's, 26.12.0): Claude Code's /limit-reset weekly in Terminal
      if ((b = t.closest("[data-week-reset]"))) {
        const acc = accounts.find((x) => x.id === b!.dataset.weekReset)!;
        showWhatNow(WEEK_RESET_WORDS.key, "", weekResetNote(acc.dir));
        return;
      }
      // Sign in… (a state without numbers): Claude Code's own sign-in, with the address filled in
      if ((b = t.closest("[data-card-signin]"))) {
        const acc = accounts.find((x) => x.id === b!.dataset.cardSignin)!;
        showWhatNow("Sign in", "", signInNote(acc.dir, acc.email));   // words: SEO
      }
      // Switch account's menu (while a limit is full): a standby account opens the Switch page, in Settings as in the
      // app, with it picked; Sign in to another account… says what it would do
      if ((b = t.closest("[data-card-switch]"))) { location.href = `/settings/?switch=${b.dataset.cardSwitch}&to=${encodeURIComponent(b.dataset.to!)}`; return; }
      if ((b = t.closest("[data-card-signin-other]"))) {
        const id = b.dataset.cardSigninOther as AccountId;
        showWhatNow("Sign in to another account…", "", signInOtherNote(accounts.find((x) => x.id === id)!.dir, loadPrefs()[id].name.trim() || "this profile"));   // words: SEO
      }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeCardMenus(); });
    // "Profile settings…" and the split's amber line open Settings on that profile: the profile is stored for the page
    // that loads. While Settings is already the page, the link is a same-page one, which the router would only scroll
    // (to the wrong profile's Accounts): Settings selects that profile and goes there itself, and the link's default is
    // prevented before the router sees it (capture, on window, ahead of the router's own listener).
    window.addEventListener("click", (e) => {
      const b = (e.target as HTMLElement).closest?.<HTMLElement>("[data-profile-settings]");
      if (!b) return;
      const id = b.dataset.profileSettings!, to = b instanceof HTMLAnchorElement ? b.hash.slice(1) : "";
      if (location.pathname.startsWith("/settings") && w.clSettingsProfile?.(id, to)) { e.preventDefault(); return; }
      try { sessionStorage.setItem("cl_audit.settingsProfile", id); } catch {}
    }, true);
    window.addEventListener("resize", fitTicks);
    document.addEventListener("cl:split", () => renderCards());
  }
  renderCards();
  if (Object.values(state).some((s) => s.quitAt)) startTicker();
}
