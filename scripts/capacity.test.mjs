// The Dashboard's Capacity card (src/data/capacity.ts, capacityView.ts): what it counts in each demo state, that a typed name
// never becomes markup, and that the list follows the profiles' order. The files are TypeScript (Node strips the types); a hook
// lets their extensionless imports resolve, as the site's bundler does.
import { test } from "node:test";
import assert from "node:assert/strict";
import { register } from "node:module";

register("data:text/javascript," + encodeURIComponent(`
export async function resolve(spec, ctx, next) {
  if ((spec.startsWith("./") || spec.startsWith("../")) && !/\\.[mc]?[jt]s$/.test(spec)) {
    try { return await next(spec + ".ts", ctx); } catch {}
  }
  return next(spec, ctx);
}
export async function load(url, ctx, next) {
  if (url.endsWith(".json")) { const { readFileSync } = await import("node:fs"); return { format: "json", shortCircuit: true, source: readFileSync(new URL(url)) }; }
  return next(url, ctx);
}`));

const cap = await import("../src/data/capacity.ts");
const view = await import("../src/data/capacityView.ts");
const demo = await import("../src/data/demo.ts");
const emails = await import("../src/data/emails.ts");
const states = await import("../src/data/cardStates.ts").catch(() => null);

const NOW = new Date(2026, 11, 12, 9, 25);   // Sat 12 Dec 2026 09:25
const text = (runs) => runs.map((r) => r.t).join("");
const rowOf = (card, id) => card.rows.find((r) => r.id === id);
const withReading = (id, why, fn) => { demo.setNoReading(id, why); try { return fn(); } finally { demo.setNoReading(id, null); } };

test("as built: home and side count, the Team seat is listed and not counted", async () => {
  const c = cap.build(NOW, "ultra");
  assert.equal(c.total, "50%");
  assert.equal(c.totalWords[0], "of an Ultra week left · 0 of 2 full · 1 not counted");
  assert.equal(c.totalWords[1], "of 60% when all are full");
  assert.equal(rowOf(c, "work").adds, "–");
  assert.equal(text(rowOf(c, "work").line), "Plan size not known");
  assert.match(text(c.needs), /December \$120 plans \+ \$4\.20 credits/);
  // Settings ▸ General ▸ Billing draws the same December from the same profiles (data/billing.ts)
  const billing = await import("../src/data/billing.ts");
  assert.equal(billing.monthSum(["home", "side"], 4.2, "extra credits"), "$120 plans + $4.20 extra credits");
  assert.equal(billing.monthLine(NOW, ["home", "side"], 4.2), "December $120 plans + $4.20 credits");
});

test("Signed out and Expired: home has no reading, so it is not counted; it keeps its renewal and the month stays $120", () => {
  const c = withReading("home", "signedOut", () => cap.build(NOW, "ultra"));
  assert.equal(c.total, "6%");
  assert.equal(c.totalWords[0], "of an Ultra week left · 1 account · 2 not counted");
  assert.equal(c.totalWords[1], "of 10% when it is full");
  const home = rowOf(c, "home");
  assert.deepEqual(home.line, [{ t: "Signed out", k: "caution" }]);
  assert.equal(home.adds, "–");
  assert.equal(home.dim, true);
  assert.match(text(home.money), /^Renews \d+ \w{3} est\. · \$100$/);
  assert.match(text(c.needs), /December \$120 plans \+ \$4\.20 credits/);
  assert.equal(states.cardStates.out.noReading, "signedOut");
  assert.equal(states.cardStates.expired.noReading, "signedOut");
});

test("Different account, Keychain denied, Unreadable, Held back: not counted, each with the app's words", () => {
  const other = withReading("home", "otherAccount", () => cap.build(NOW, "ultra"));
  assert.equal(other.total, "6%");
  assert.equal(text(rowOf(other, "home").line), "Its numbers were read for another account");
  const none = withReading("home", "none", () => cap.build(NOW, "ultra"));
  assert.equal(none.total, "6%");
  assert.equal(text(rowOf(none, "home").line), "No weekly reading yet");
  for (const k of ["mismatch", "denied", "unreadable", "held"]) assert.ok(states.cardStates[k].noReading, k);
  assert.equal(cap.build(NOW, "ultra").total, "50%", "a state that is left counts the profile again");
});

test("a plan that ended: only the ended tag, no date, no renewal", () => {
  demo.setFigures("side", { endedSince: "11 Dec" });
  try {
    const row = rowOf(cap.build(NOW, "ultra"), "side");
    assert.equal(row.tag, "ended");
    assert.deepEqual(row.money, []);
    assert.equal(text(row.line), "No plan on this account");
  } finally { demo.setFigures("side", null); }
});

test("the pace is below the ceiling, and the past line ends where the future line starts", () => {
  const ls = cap.lines(NOW, "ultra");
  const pc = cap.pace(ls);
  const ceiling = ls.filter((l) => l.counted).reduce((s, l) => s + l.capacity, 0);
  assert.ok(pc.perWeek < ceiling * 0.6, `${pc.perWeek} of ${ceiling}`);
  const tl = cap.timeline(ls, pc, NOW);
  assert.equal(tl.cover.kind, "covered");
  assert.equal(tl.past[tl.past.length - 1].v, tl.future[0].v);
  assert.equal(tl.past[tl.past.length - 1].at, tl.future[0].at);
  // the past is drawn from the same rates: going back it only rises by the rates, never faster
  const perDay = pc.perDay;
  for (let i = 1; i < tl.past.length; i++) {
    const a = tl.past[i - 1], b = tl.past[i];
    if (b.v > a.v) continue;   // (a reset between the two points, a rise to the right is a use)
    assert.ok((a.v - b.v) / ((b.at - a.at) / 86400000) <= perDay * 1.001 + 1e-6);
  }
});

test("the list follows the profiles' order and their names", () => {
  const who = { order: ["side", "home", "work"], names: { home: "Main", side: "Lab" } };
  const c = cap.build(NOW, "ultra", who);
  assert.deepEqual(c.rows.map((r) => r.id), ["side", "home", "work"]);
  assert.deepEqual(c.rows.map((r) => r.name), ["Lab", "Main", "work"]);
  assert.deepEqual(cap.build(NOW, "ultra").rows.map((r) => r.id), ["home", "work", "side"]);
});

test("a typed profile name never becomes markup", () => {
  const evil = "<img src=x onerror=alert(1)>@example.com";
  const c = cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: { home: evil, work: 'a"b<script>', side: "x&y" } });
  const html = view.fullHTML(c) + view.shortHTML(c) + view.panelHTML(c);
  assert.ok(!html.includes("<img"), "no tag from the name");
  assert.ok(!html.includes("<script"), "no script from the name");
  assert.ok(html.includes("&lt;img src=x onerror=alert(1)&gt;@example.com"));
  assert.ok(html.includes("x&amp;y"));
  // the chart's words and the labels say it as text too
  const svg = view.chartSVG(c.chart, 500, 176);
  assert.ok(!svg.includes("<img"));
});

test("every address helper escapes what it is given", () => {
  const evil = '"><img src=x onerror=alert(1)>@e.co';
  for (const html of [emails.emailHTML(evil), emails.shortHTML(evil + "x"), emails.addressRowHTML(evil)]) {
    assert.ok(!html.includes("<img"), html);
    assert.ok(!html.includes('"><'), html);
  }
  assert.ok(emails.emailHTML("you@example.com").includes(">you@example.com<"));
  // text that emailsHTML has escaped once is not escaped twice
  assert.equal(emails.emailsHTML("a & b: you@example.com").includes("&amp;amp;"), false);
});

// ── The launcher's block, the widget and the menu bar item (src/data/capacityParts.ts) ───────────────────────────────────
const parts = await import("../src/data/capacityParts.ts");
const ULTRA = { compared: "ultra", place: "top", menuBar: "always", below: 30, launcher: true };
const strip = (html) => html.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&");
const withFigures = (id, patch, fn) => { demo.setFigures(id, patch); try { return fn(); } finally { demo.setFigures(id, null); } };

test("one arithmetic: the card, the launcher's block, the widget and the menu bar item say the same total and the same December", () => {
  const c = cap.build(NOW, "ultra");
  assert.equal(c.total, "50%");
  assert.equal(c.facts.left, 50);
  assert.equal(cap.percent(c.facts.left), c.total);
  const block = strip(parts.launcherHTML(c, NOW));
  assert.ok(block.includes("50% of an Ultra week · 0 of 2 full · 1 not counted"), block);
  const widgets = ["small", "medium", "large"].map((s) => strip(parts.widgetCapHTML(c, s, "std", NOW)));
  for (const w of widgets) assert.ok(w.includes("50%"), w);
  assert.ok(strip(parts.barItemHTML(c, ULTRA, NOW)).includes("50%"));
  assert.ok(strip(parts.barLineHTML(c, ULTRA, NOW)).includes("All accounts50%"));
  // the month: the plans still paid and the credits, once (the card words it "December $120 plans + $4.20 credits")
  assert.equal(c.facts.spend.total, 124.2);
  assert.ok(block.includes("Dec $124.20"), block);
  assert.ok(widgets[1].includes("Dec $124.20"), widgets[1]);
  assert.ok(widgets[2].includes("Dec: $120 + $4.20 credits"), widgets[2]);
  assert.match(text(c.needs), /December \$120 plans \+ \$4\.20 credits/);
  // the same pace and cover words as the card's, shortened as the block says them
  assert.ok(block.includes("You use 24% a week · covered"), block);
  assert.ok(widgets[2].includes("You use 24% a week · covered to every reset"), widgets[2]);
  assert.ok(widgets[1].includes("Covered to every reset") && widgets[0].includes("Covered"));
});

test("the launcher's block: the next renewal, a hidden address in words, a typed name never markup, a state with no total", () => {
  const who = { order: ["home", "work", "side"], names: { side: "<img src=x onerror=alert(1)>@example.com" } };
  const c = cap.build(NOW, "ultra", who);
  const html = parts.launcherHTML(c, NOW);
  assert.ok(!html.includes("<img"), "no tag from the name");
  assert.ok(html.includes("&lt;img src=x onerror=alert(1)&gt;@example.com"));
  assert.ok(html.includes('class="email-m">hidden address'), "an address has its hidden-address words");
  assert.ok(!html.includes('class="addr"'), "no blur and no click in the block: the app says it in words");
  assert.match(strip(parts.launcherHTML(cap.build(NOW, "ultra"), NOW)), /side renews \d+ Dec est\./);
  assert.ok(parts.launcherHTML(c, NOW).includes('href="/dashboard/#capacity"'), "the whole block is one link to the Dashboard's card");
  // old numbers: the words say so and the total is amber
  const old = withFigures("home", { oldMin: 45 }, () => parts.launcherHTML(cap.build(NOW, "ultra"), NOW));
  assert.ok(strip(old).includes("read 45 min ago") && old.includes("cl-total warn"), strip(old));
  // nothing countable: the short words, no timeline
  const none = demo.setNoReading("home", "signedOut") && demo.setNoReading("side", "none") && parts.launcherHTML(cap.build(NOW, "ultra"), NOW);
  demo.setNoReading("home", null); demo.setNoReading("side", null);
  assert.ok(strip(none).includes("Nothing to add up") && !none.includes("data-cap-fit"), none);
});

test("the widget: three sizes on the chosen look, old numbers in words, nothing to add up, no name in what a screen reader gets", () => {
  const c = cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: { home: "ann@example.com" } });
  for (const [size, cls] of [["small", "wgc-s"], ["medium", "wgc-m"], ["large", "wgc-l"]]) {
    const html = parts.widgetCapHTML(c, size, "silver", NOW);
    assert.ok(html.includes(`wg wg-silver wgc ${cls}`), size);
    const label = html.match(/aria-label="([^"]*)"/)[1];
    assert.ok(!label.includes("ann@example.com"), `${size}: ${label}`);
  }
  const medium = parts.widgetCapHTML(c, "medium", "std", NOW);
  assert.ok(medium.includes("COMES BACK") && medium.includes("hidden address") && medium.includes("+24%"), strip(medium));
  assert.ok(parts.widgetCapHTML(c, "large", "std", NOW).includes("data-cap-fit=\"widget\""));
  const old = withFigures("home", { oldMin: 45 }, () => cap.build(NOW, "ultra"));
  assert.ok(strip(parts.widgetCapHTML(old, "medium", "std", NOW)).includes("read 45 min ago"));
  assert.ok(strip(parts.widgetCapHTML(old, "small", "std", NOW)).includes("read 45 min ago"));
  assert.ok(strip(parts.widgetCapHTML(old, "large", "std", NOW)).includes("oldest read 45 min ago"));
  demo.setNoReading("home", "signedOut"); demo.setNoReading("side", "none");
  try {
    const nothing = cap.build(NOW, "ultra");
    assert.ok(strip(parts.widgetCapHTML(nothing, "large", "std", NOW)).includes("Nothing to add up yet"));
    assert.ok(strip(parts.widgetCapHTML(nothing, "small", "std", NOW)).includes("Nothing to add up"));
  } finally { demo.setNoReading("home", null); demo.setNoReading("side", null); }
  // Compare with moves every size: 50% of an Ultra week is 100% of a Max week
  const max = cap.build(NOW, "max");
  assert.ok(strip(parts.widgetCapHTML(max, "small", "std", NOW)).includes("100%") && strip(parts.widgetCapHTML(max, "small", "std", NOW)).includes("Max week left"));
});

test("the menu bar item follows Always / Only when little is left / Off and its level", () => {
  const c = cap.build(NOW, "ultra");
  assert.equal(parts.barState(c.facts, 30), "quiet");
  assert.equal(parts.barState(c.facts, 50), "quiet", "the number as shown: 50% is not below 50");
  assert.equal(parts.barState(c.facts, 51), "quiet", "50% of a 60% ceiling is not below 51% of that ceiling");
  // the app's rule: lit takes the shown number under the level AND what is left under that share of the ceiling: at 50% of 60% it lights from 84
  assert.equal(parts.barState(c.facts, 83), "quiet");
  assert.equal(parts.barState(c.facts, 84), "lit");
  assert.equal(parts.barState(c.facts, 90), "lit");
  const item = (mode, below) => parts.barItemHTML(c, { ...ULTRA, menuBar: mode, below }, NOW);
  const line = (mode, below) => parts.barLineHTML(c, { ...ULTRA, menuBar: mode, below }, NOW);
  // Always: there at any level; quiet shows the weekday of the next reset, lit the countdown, and lit is told by the class and the words
  assert.match(strip(item("always", 30)), /^50%·Thu \d\d:\d\d\+6%$/);
  assert.ok(!item("always", 30).includes("capitem lit"));
  assert.ok(item("always", 90).includes("capitem lit") && /in 5 d \d+ h\+6%$/.test(strip(item("always", 90))), strip(item("always", 90)));
  // Only when little is left: no item while quiet (the line stays: it hides only with Off), the item and the countdown line while lit
  assert.equal(item("whenLow", 30), "");
  assert.ok(strip(line("whenLow", 30)).includes("All accounts50%") && strip(line("whenLow", 30)).includes("Next reset Thu"), "quiet: the line stays");
  assert.ok(item("whenLow", 90).includes("capitem lit") && line("whenLow", 90).includes("Next reset in 5 d"));
  assert.equal(parts.barLineShown("whenLow", "quiet"), true);
  assert.equal(parts.barLineShown("whenLow", "nothing"), false);
  assert.equal(parts.barLineShown("always", "allFull"), true);
  assert.equal(parts.barLineShown("off", "lit"), false);
  // Off: nothing at any level, and the profile menus carry no line
  assert.equal(item("off", 99), "");
  assert.equal(line("off", 99), "");
  // the line under a profile's limits: "All accounts 50% · 0 of 2 full" over "Next reset Thu 17:08 · side +6%"
  assert.equal(strip(line("always", 30)).replace(/\d\d:\d\d/, "HH:MM"), "All accounts50%0 of 2 fullNext reset Thu HH:MM · side +6%");
  // the gauge is what is left of everything there'd be with every counted account full, with a tick at one full Ultra week
  assert.ok(item("always", 30).includes("width:83%"), item("always", 30));
  assert.ok(item("always", 30).includes("left:166.7%") === false, "a tick only where one full week is inside the gauge");
});

test("the menu bar item: old numbers, every account full, nothing countable, the menu, and one plain sentence with no name", () => {
  const who = { order: ["home", "work", "side"], names: { side: "<b>x</b>@example.com" } };
  const c = cap.build(NOW, "ultra", who);
  const menu = parts.barMenuHTML(c, ULTRA, NOW);
  assert.ok(!menu.includes("<b>x</b>") && menu.includes("&lt;b&gt;x&lt;/b&gt;@example.com"), "a typed name never becomes markup");
  assert.ok(menu.includes('class="addr"'), "in the menu a hidden address is the blurred stand-in a click shows");
  assert.ok(menu.includes("Open the Dashboard") && menu.includes("Capacity settings") && menu.includes("data-cap-fit=\"menu\""));
  assert.ok(strip(menu).includes("50% left · 0 of 2 full") && strip(menu).includes("Next reset") && strip(menu).includes("1 of 3 accounts isn't counted."));
  const lit = strip(parts.barMenuHTML(c, { ...ULTRA, below: 90 }, NOW));
  assert.match(lit, /Next resetin 5 d \d+ h/, lit);   // lit: the countdown first
  const sentence = parts.barSpoken(c, ULTRA, NOW);
  assert.ok(!sentence.includes("example.com") && /^Capacity: 50% of an Ultra week left, 0 of 2 full, 1 not counted\. Next reset Thu \d\d:\d\d brings back 6%\.$/.test(sentence), sentence);
  // old numbers: a "~" before the total, amber ink as well (the class), and the words in the menu
  const old = withFigures("home", { oldMin: 45 }, () => cap.build(NOW, "ultra"));
  assert.match(strip(parts.barItemHTML(old, ULTRA, NOW)), /^~50%/);
  assert.ok(parts.barItemHTML(old, ULTRA, NOW).includes("capitem old") && strip(parts.barMenuHTML(old, ULTRA, NOW)).includes("Some numbers are old: the oldest was read 45 min ago."));
  // every counted account full: the total alone, no reset to say, the menu's one sentence
  demo.setFigures("home", { week: 0 }); demo.setFigures("side", { week: 0 });
  try {
    const full = cap.build(NOW, "ultra");
    assert.equal(parts.barState(full.facts, 30), "allFull");
    assert.equal(strip(parts.barItemHTML(full, ULTRA, NOW)), "60%");
    assert.ok(strip(parts.barMenuHTML(full, ULTRA, NOW)).includes("60% · all 2 fullEvery account is full: no reset brings anything back"));
    assert.equal(parts.barItemHTML(full, { ...ULTRA, menuBar: "whenLow" }, NOW), "", "full is never lit");
    assert.ok(strip(parts.barLineHTML(full, ULTRA, NOW)).includes("All accounts60%all 2 full") && !parts.barLineHTML(full, ULTRA, NOW).includes("Next reset"));
  } finally { demo.setFigures("home", null); demo.setFigures("side", null); }
  // nothing countable: a dash, the item still drawn for Always, no line in the profiles' menus, and not drawn for Only when little is left
  demo.setNoReading("home", "signedOut"); demo.setNoReading("side", "none");
  try {
    const none = cap.build(NOW, "ultra");
    assert.equal(parts.barState(none.facts, 30), "nothing");
    assert.equal(strip(parts.barItemHTML(none, ULTRA, NOW)), "–");
    assert.equal(parts.barLineHTML(none, ULTRA, NOW), "");
    assert.equal(parts.barItemHTML(none, { ...ULTRA, menuBar: "whenLow" }, NOW), "");
    assert.ok(strip(parts.barMenuHTML(none, ULTRA, NOW)).includes("CAPACITYNothing to add up"));
  } finally { demo.setNoReading("home", null); demo.setNoReading("side", null); }
});

test("the countdown the item says: the figures keep their length, a reset that has passed is not counted down to", () => {
  const at = (min) => NOW.getTime() + min * 60000;
  assert.equal(parts.countdown(at(42), NOW), "42 min");
  assert.equal(parts.countdown(at(5 * 60 + 9), NOW), "5 h 09 min");
  assert.equal(parts.countdown(at(30 * 60), NOW), "1 d 6 h");
  assert.equal(parts.countdown(at(9 * 1440), NOW), "9 days");
  assert.equal(parts.countdown(at(-5), NOW), "0 min");
  const c = cap.build(NOW, "ultra");
  const later = new Date(NOW.getTime() + 6 * 86400000);   // side's reset (Thu) has passed: the next one is home's
  assert.match(strip(parts.barItemHTML(c, ULTRA, later)), /Fri \d\d:\d\d\+24%/);
});

test("Settings ▸ General ▸ Capacity no longer says the menu bar item and the launcher are missing, and has the places the pieces are drawn in", async () => {
  const { readFileSync } = await import("node:fs");
  const page = readFileSync(new URL("../src/components/SettingsPage.astro", import.meta.url), "utf8");
  assert.ok(!/not in this build yet/i.test(page));
  assert.ok(page.includes("data-cap-widgets") && page.includes("data-cap-mbprev") && page.includes("data-cap-launcher") && page.includes("data-cap-menubar") && page.includes("data-cap-below"));
  const settings = readFileSync(new URL("../src/pages/settings.astro", import.meta.url), "utf8");
  assert.ok(!/not in the app's build yet/i.test(settings));
  // each choice reaches every place that draws a piece
  assert.ok(/data-cap-menubar[^\n]*capChanged/.test(settings) && /data-cap-below[\s\S]{0,300}capChanged/.test(settings) && /data-cap-launcher[^\n]*capChanged/.test(settings) && /data-cap-compare[^\n]*capChanged/.test(settings));
});

// ── The second round: the app's lit rule, times that stay put, the menu, the widget's footer and ink, names, and the small things ───────────────
const { readFileSync } = await import("node:fs");
const src = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const WHO = { order: ["home", "work", "side"], names: {} };

test("lit is the app's rule: the shown number under the level AND what is left under that share of what there'd be full", () => {
  const f = (left, ceil, over = {}) => ({ counted: 2, full: 0, left, ceil, ...over });
  assert.equal(parts.barState(f(29.6, 100), 30), "quiet", "29.6 reads 30%, which is not below 30");
  assert.equal(parts.barState(f(29.4, 100), 30), "lit");
  assert.equal(parts.barState(f(50, 60), 90), "lit", "50 is under 90% of 60 (54)");
  assert.equal(parts.barState(f(58, 60), 90), "quiet", "58 reads under 90, but it is not under 90% of 60");
  assert.equal(parts.barState(f(0.2, 100), 1), "lit");
  assert.equal(parts.barState(f(3, 100, { full: 2 }), 30), "allFull");
  assert.equal(parts.barState(f(0, 0, { counted: 0 }), 30), "nothing");
  // the comments and the words say it too: nothing in the sources still says the line hides with the item
  assert.ok(!/while the item (is|in the bar is)/.test(src("src/data/capacityBar.ts") + src("src/data/menubar.ts")));
});

test("a reset is a fixed moment from the page's start: the countdown runs down while the page stays open, and nothing slides", () => {
  const since = NOW, hour = new Date(NOW.getTime() + 3600000), minute = new Date(NOW.getTime() + 61000);
  const c0 = cap.build(NOW, "ultra", { ...WHO, since }), c1 = cap.build(minute, "ultra", { ...WHO, since }), c2 = cap.build(hour, "ultra", { ...WHO, since });
  for (const c of [c1, c2]) {
    assert.deepEqual(c.facts.resets.map((r) => r.at), c0.facts.resets.map((r) => r.at), "the resets stay where they were");
    assert.deepEqual(c.facts.renewals.map((r) => r.at), c0.facts.renewals.map((r) => r.at), "so do the renewals");
  }
  const lit = { ...ULTRA, below: 90 }, tail = (c, now) => strip(parts.barItemHTML(c, lit, now)).match(/in ([^+]+)\+/)[1].trim();
  assert.equal(tail(c0, NOW), "5 d 1 h");
  assert.equal(tail(c1, minute), "5 d 1 h", "61 s later: still 5 d 1 h (the minutes count down, the ceiling of the hour does not move)");
  assert.equal(tail(c2, hour), "5 d 0 h", "an hour later, an hour less");
  // the countdown is the same in the item, the menu and the profile line: one moment, one wording
  assert.ok(strip(parts.barMenuHTML(c2, lit, hour)).includes("in 5 d 0 h") && strip(parts.barLineHTML(c2, lit, hour)).includes("in 5 d 0 h"));
  // without a start moment (a page built once) the reset is counted from `now`, as before
  const slide = cap.build(hour, "ultra", WHO);
  assert.equal(slide.facts.resets[0].at - hour.getTime(), c0.facts.resets[0].at - NOW.getTime());
  // every piece of the client gets its card from capNow(), which passes the page's start; the Dashboard has no copy of its own
  const dash = src("src/pages/dashboard.astro");
  assert.ok(dash.includes("capNow()") && !/buildCapacity\(new Date\(\), prefs\.compared/.test(dash) && !dash.includes("const capWho"));
  const now = src("src/data/capacityNow.ts");
  assert.ok(/since \?\?= now/.test(now) && /since \}/.test(now) && now.includes('"cl:minute"'));
  // one minute event: each piece listens, nothing keeps a clock of its own
  for (const p of ["src/layouts/Desktop.astro", "src/pages/index.astro", "src/pages/settings.astro", "src/pages/dashboard.astro"]) assert.ok(src(p).includes("MINUTE"), p);
  assert.ok(!/setInterval\(\(\) => drawCap/.test(src("src/layouts/Desktop.astro")));
  assert.ok(!/and the minutes\.?\s*$/m.test(src("src/pages/index.astro").split("\n").filter((l) => /Capacity on top of the launcher/.test(l) || /names, and the/.test(l)).join("\n")) || src("src/pages/index.astro").includes("cl:minute") || src("src/pages/index.astro").includes("MINUTE"));
});

test("the item's menu: a redraw replaces only the block that says the numbers, never the keys", () => {
  const c = cap.build(NOW, "ultra", WHO), later = new Date(NOW.getTime() + 3600000);
  const body = parts.barMenuBodyHTML(c, ULTRA, NOW), whole = parts.barMenuHTML(c, ULTRA, NOW);
  assert.ok(whole === body + parts.BAR_MENU_KEYS && body.startsWith('<div class="mbm-cap"') && body.endsWith("</div>"));
  assert.ok(!body.includes("<button") && !body.includes("data-mbm"), "the block holds no key to lose focus from");
  assert.equal((parts.BAR_MENU_KEYS.match(/<button/g) ?? []).length, 2);
  assert.notEqual(parts.barMenuBodyHTML(cap.build(later, "ultra", { ...WHO, since: NOW }), { ...ULTRA, below: 90 }, later), parts.barMenuBodyHTML(c, { ...ULTRA, below: 90 }, NOW));
  // the key behaviour (Escape and its opener, keyboard focus, aria-expanded, the redraw of the block, a revealed address kept, placement, scroll, Tab) is in Desktop.astro
  const d = src("src/layouts/Desktop.astro");
  assert.ok(/e\.key === "Escape"[^\n]*closeMenu\(true\)/.test(d), "Escape closes it and gives the focus back");
  assert.ok((d.match(/closeMenu\(true\)/g) ?? []).length >= 3, "so does choosing an item, in the item's menu and in the profiles'");
  assert.ok(/byKey[^\n]*detail === 0/.test(d) && /if \(byKey\) focusFirst\(menu\)/.test(d), "opened from the keyboard: focus goes to the first key");
  assert.ok(d.includes("aria-expanded") && d.includes("markOpen"), "the key says it is open");
  assert.ok(/querySelector<HTMLElement>\("\.mbm-cap"\)/.test(d) && d.includes("keepRevealed"), "only .mbm-cap is replaced, and a revealed address stays");
  assert.ok(/e\.key !== "Tab"/.test(d) && /"scroll"/.test(d) && /"resize"/.test(d), "Tab stays in the menu; a scroll or a resize closes it");
  assert.ok(d.includes("getBoundingClientRect") && /below = vh - r\.bottom/.test(d) && /above = r\.top/.test(d), "from the Settings copy it opens downwards, or upwards, inside the window");
  const reveal = src("src/data/reveal.ts");
  assert.ok(/export function keepRevealed/.test(reveal));
});

test("the launcher's block leads to the card where it stands, and says nothing of a card that is off", () => {
  const c = cap.build(NOW, "ultra");
  for (const place of ["top", "firstCard", "aboveHistory", "topStrip"]) {
    const h = parts.launcherHTML(c, NOW, place);
    assert.ok(h.includes('href="/dashboard/#capacity"') && h.includes("Opens the Dashboard at its capacity card"), place);
  }
  const off = parts.launcherHTML(c, NOW, "off");
  assert.ok(off.includes('href="/dashboard/"') && !off.includes("#capacity") && !off.includes("capacity card") && off.includes('title="Opens the Dashboard"'));
  // the card has that id wherever it stands
  const dash = src("src/pages/dashboard.astro");
  assert.ok(dash.includes('data-cap-host="top" id="capacity"') && /setAttribute\("id", "capacity"\)/.test(dash) && /h\.id = "capacity"/.test(dash) && dash.includes("scrollToCapacity"));
});

test("the launcher block switched off does not flash: the page hides it before the first paint", () => {
  assert.ok(/cap-launch-off/.test(src("src/layouts/Base.astro")) && /launcher === false/.test(src("src/layouts/Base.astro")));
  assert.ok(/\.cap-launch-off \[data-cap-launcher-host\] \{ display: none; \}/.test(src("src/styles/app.css")));
  assert.ok(src("src/pages/index.astro").includes('toggle("cap-launch-off"'));
});

test("the Capacity widget's footer is one line, shrinks under a 300 px box and wraps only when it must; the Silver plate reads at 4.5:1 or better", () => {
  const css = src("src/styles/app.css");
  assert.ok(/\.wc-foot \{[^}]*flex-wrap: nowrap/.test(css) && /\.wc-foot > span:last-child \{[^}]*font-size: 10px/.test(css));
  assert.ok(/@container wgc \(max-width: 296px\) \{[^}]*\.wc-foot \{ font-size: 8\.4px/.test(css), "short of the room the two parts need (297 px) it shrinks to 80%");
  assert.ok(/@container wgc \(max-width: 237px\) \{[\s\S]*?flex-wrap: wrap[\s\S]*?text-align: left/.test(css), "short of the room at 80% (238 px) it wraps, left-aligned");
  // contrast, from the real values: ink #1c1c1e at 72% over the plate's foot (#c6c8c9), and the three accents
  const hex = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
  const lum = ([r, g, b]) => [r, g, b].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  const foot = hex("#c6c8c9"), ink = hex("#1c1c1e");
  const silver = css.match(/\.wg-silver\.wgc \{([^}]*)\}/)[1];
  assert.match(silver, /--muted: color-mix\(in srgb, currentColor 72%, transparent\)/);
  const muted = ink.map((v, i) => 0.72 * v + 0.28 * foot[i]);
  assert.ok(ratio(muted, foot) >= 4.5, "muted " + ratio(muted, foot));
  for (const [name, want] of [["--cap-good", "#1f5f2d"], ["--cap-unit", "#084f79"], ["--cap-warn", "#6b3d00"]]) {
    assert.ok(silver.includes(`${name}: ${want}`), name);
    assert.ok(ratio(hex(want), foot) >= 4.5, name + " " + ratio(hex(want), foot));
  }
  // and the Silver launcher: labels and keys in the muted ink, percents darker
  assert.match(css, /\.face-silver \.mini-palette \.mini \.tag \{ color: var\(--muted\); \}/);
  assert.match(css, /\.face-silver \.mini-palette \.kbd \{[^}]*color: var\(--muted\)/);
  assert.match(css, /\.face-silver \.mini-palette \.mini \.p \{ filter: brightness\(/);
});

test("signed out in the menu bar: the icon asks for the sign-in in place of empty bars, and the menu says why in the card's words", async () => {
  const menubar = await import("../src/data/menubar.ts");
  const a = demo.accounts.find((x) => x.id === "home");
  const glyph = (look = {}) => menubar.profileGlyph("home", { style: "bars", colours: "levels", label: false, whenFull: "countdown", ...look }, "HOME", "#fff", true);
  for (const [key, why] of [["out", "Terminal is signed out"], ["expired", "Terminal's sign-in has expired"], ["mismatch", "Terminal is signed in to another account"]]) {
    demo.setNoReading("home", states.cardStates[key].noReading, states.cardStates[key].heading(a));
    try {
      for (const style of ["bars", "barsNumber", "ring", "ringNumber", "number", "twoNumbers"]) {
        const g = glyph({ style });
        assert.ok(strip(g).replace(/\s+/g, "").includes("HOMEsignin") && !/mbg-(bars|ring|num|cd|old)/.test(g), `${key}, ${style}: ${g}`);
      }
      const m = menubar.menuHTML("home", "Home");
      assert.ok(m.includes(`<div class="mbm-why">${why}</div>`) && !/mbm-row|mbm-read|class="hot"/.test(m), key);
      assert.ok(m.includes('data-mbm="signin"') && m.includes("mbm-acc off"), `${key}: the key that signs Terminal in, the lamp off`);
      assert.equal(m.includes('class="ck"'), key !== "out", `${key}: no account ticked only while signed out`);
    } finally { demo.setNoReading("home", null); }
  }
  demo.setNoReading("home", "none", "Can't read Terminal's sign-in yet");
  try {
    assert.ok(!glyph().includes("mbg-signin") && menubar.menuHTML("home", "Home").includes("Can't read Terminal's sign-in yet") && !menubar.menuHTML("home", "Home").includes('data-mbm="signin"'));
  } finally { demo.setNoReading("home", null); }
  assert.ok(!glyph().includes("mbg-signin") && menubar.menuHTML("home", "Home").includes("mbm-row"), "with its numbers back, as before");
});

test("a typed name is escaped wherever it is drawn as markup, and a stored value that isn't a name or a look is ignored", async () => {
  const bad = `<img src=x onerror=alert(1)>"&`;
  const menubar = await import("../src/data/menubar.ts");
  const m = menubar.menuHTML("home", bad);
  assert.ok(!m.includes("<img") && m.includes("Claude &lt;img src=x onerror=alert(1)&gt;&quot;&amp;"), "the menu's head");
  assert.ok(!menubar.glyphHTML({ label: true, mode: "bars", countdown: false }, 10, 20, { label: bad, hex: "#fff", dark: true }).includes("<img"), "the icon's label");
  const panel = await import("../src/data/panelView.ts");
  assert.ok(!panel.panelHTML("home", "segments", { name: bad }).includes("<img src=x") && !panel.detailsHTML("home", "segments", { name: bad, open: false, split: false }).includes("<img src=x"));
  // the sources: the aria-label of the bar's icons, Settings' restore heading and folder list, the Dock menu's head and the Waiting on you texts
  assert.ok(/aria-label="cl_audit \$\{escapeHTML\(p\[a\.id\]\.name\)\}/.test(src("src/layouts/Desktop.astro")));
  const settings = src("src/pages/settings.astro");
  assert.ok(/h\.innerHTML = escapeHTML\(/.test(settings) && /\$\{escapeHTML\(prefs\[x\.id\]\.name\)\}/.test(settings));
  assert.ok(/escapeHTML\(title\(pr\.name/.test(src("src/components/Dock.astro")));
  assert.equal((src("src/data/waiting.ts").match(/const name = escapeHTML\(nameOf\(id\)\)/g) ?? []).length, 2);
  // loadWidget: only the four known plates and the five designs, anything else is the default
  globalThis.localStorage = { getItem: (k) => (k === "cl_audit.widget" ? JSON.stringify(globalThis.__widget) : k === "cl_audit.settings.v4" ? JSON.stringify(globalThis.__prefs ?? {}) : null), setItem() {} };
  const prefs = await import("../src/data/prefs.ts");
  const look = (v) => { globalThis.__widget = v; return prefs.loadWidget(); };
  assert.deepEqual(look({ design: "pace", plate: "silver" }), { design: "pace", plate: "silver" });
  assert.deepEqual(look({ design: "x", plate: "<b>" }), { design: "segments", plate: "std" });
  assert.deepEqual(look({ design: 7, plate: null }), { design: "segments", plate: "std" });
  assert.deepEqual(look("silver"), { design: "segments", plate: "std" });
  assert.deepEqual(look({ plate: "black", extra: 1 }), { design: "segments", plate: "black" }, "nothing else is let through");
  // capNow: a stored name that isn't text is ignored (the profile keeps its own name), and the card carries the page's start moment
  const { capNow } = await import("../src/data/capacityNow.ts");
  globalThis.__prefs = { home: { name: 42 }, side: { name: { x: 1 } }, work: { name: "Ann" } };
  const { card } = capNow(NOW);
  assert.deepEqual(card.rows.map((r) => r.name).sort(), ["Ann", "home", "side"]);
  const later = capNow(new Date(NOW.getTime() + 3600000)).card;
  assert.deepEqual(later.facts.resets.map((r) => r.at), card.facts.resets.map((r) => r.at), "the second call keeps the first call's start");
  globalThis.__prefs = undefined;
});

test("the profile menu's line says the total in the menu's full ink and the names a weight heavier, and a phone's key and rows are 44 px", () => {
  const c = cap.build(NOW, "ultra", { ...WHO, names: { side: "<i>x</i>" } });
  const line = parts.barLineHTML(c, ULTRA, NOW);
  assert.match(line, /<span class="cl-n">[^<]*<span class="email|<span class="cl-n">/, "the name has its own span");
  assert.ok(!line.includes("<i>x</i>") && line.includes("&lt;i&gt;x&lt;/i&gt;"));
  const css = src("src/styles/app.css");
  assert.match(css, /\.mbm-capline \.cl-1 > b \{ color: #f2f2f4; \}/);
  assert.match(css, /\.face-silver \.mbm-capline \.cl-1 > b \{ color: #1d1d1f; \}/);
  assert.match(css, /\.cl-n \{ font-weight: 600; \}/);
  assert.match(css, /@media \(max-width: 600px\) \{\s*\.cap-mbprev \.capitem \{ min-height: 44px;[^}]*\}\s*\.mb-menu \.mbm-it \{ min-height: 44px;/);
});

test("the copy: the Home sentence, no 'reads only what cl_audit saves', and the bar's item isn't built where CSS hides it", () => {
  assert.ok(src("src/pages/index.astro").includes("The launcher, a widget and the menu bar show it too. Settings ▸ General ▸ Capacity moves the card, and turns the card, the launcher's block or the menu bar item off."));
  assert.ok(!src("src/components/SettingsPage.astro").includes("It reads only what cl_audit saves"));
  const d = src("src/layouts/Desktop.astro"), css = src("src/styles/app.css");
  assert.ok(d.includes('matchMedia("(max-width: 600px), (min-width: 861px) and (max-width: 1319px)")') && d.includes("noRoom.matches"));
  assert.ok(css.includes("@media (min-width: 861px) and (max-width: 1319px) { .mb-cap { display: none; } }") && css.includes("@media (max-width: 600px) { .mb-cap { display: none; } }"), "the two queries are the CSS's own");
  // the menu's and the chart's code come when the menu opens
  assert.ok(/import\("\.\.\/data\/capacityParts"\)/.test(d) && /import\("\.\.\/data\/capacityFit"\)/.test(d));
  assert.ok(!/^\s*import \{[^}]*\} from "\.\.\/data\/capacity(Parts|Fit)";/m.test(d), "no static import of the menu's code in the layout");
  assert.ok(!/chartSVG|capacityView/.test(src("src/data/capacityBar.ts").replace(/import \{ esc, nameHTML \} from "\.\/capacityView";/, "")), "the item's module carries no chart");
});

test("Billing's capacity switch (build 2077): off leaves the account out of the total, pace, timeline, widget, bar item and block; the month stays", () => {
  const as = cap.build(NOW, "ultra");
  const off = cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: {}, off: ["side"] });
  // side (a Pro week = 10%) is gone from the sum: only home counts
  assert.equal(as.total, "50%");
  assert.equal(off.total, "44%");
  assert.equal(off.totalWords[0], "of an Ultra week left · 1 account · 2 not counted");
  assert.equal(off.facts.counted, 1);
  assert.deepEqual(off.facts.notCounted.map((n) => n.name), ["work", "side"]);
  assert.equal(off.facts.notCounted[1].reason, "Not counted: capacity switched off in Billing");
  assert.equal(off.facts.pace.accounts, 1);
  assert.equal(off.facts.pace.byAccount.has("side"), false);
  assert.ok(off.chart.ticks.every((t) => t.name !== "side"), "no reset of side on the timeline");
  const row = rowOf(off, "side");
  assert.equal(text(row.line), "Not counted: capacity switched off in Billing");
  assert.equal(row.adds, "–");
  assert.equal(row.dim, true);
  // the month's money does not change: side's plan is still paid, and its renewal still shows
  assert.match(text(off.needs), /December \$120 plans \+ \$4\.20 credits/);
  assert.equal(off.facts.spend.total, 124.2);
  assert.match(text(row.money), /^Renews \d+ \w{3} est\. · \$20$/);
  // every other form follows the same facts
  assert.ok(strip(parts.launcherHTML(off, NOW)).includes("44% of an Ultra week · 2 not counted"));
  assert.ok(strip(parts.launcherHTML(off, NOW)).includes("side renews"), "its renewal is still named: the money stays");
  assert.ok(strip(parts.widgetCapHTML(off, "medium", "std", NOW)).includes("44%"));
  assert.ok(strip(parts.barItemHTML(off, ULTRA, NOW)).includes("44%"));
  assert.ok(strip(parts.barLineHTML(off, ULTRA, NOW)).includes("All accounts44%"));
});

test("Billing's capacity switch: every account off says so, and still has the month's money line", () => {
  const all = cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: {}, off: ["home", "work", "side"] });
  assert.equal(all.total, null);
  assert.equal(all.allOff, true);
  assert.match(text(all.needs), /^December \$120 plans \+ \$4\.20 credits$/);
  const html = view.fullHTML(all);
  assert.ok(html.includes("Every account is switched off"), html);
  assert.ok(html.includes("December $120 plans + $4.20 credits"), html);
  assert.equal(rowOf(all, "work").line.map((r) => r.t).join(""), "Not counted: capacity switched off in Billing");
  // one account on again is a total, not the message
  const some = cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: {}, off: ["work", "side"] });
  assert.equal(some.allOff, false);
  assert.equal(some.total, "44%");
  assert.ok(!view.fullHTML(some).includes("switched off</b>"));
  // a plan that ended has no switch: switching it off changes nothing
  demo.setFigures("side", { endedSince: "11 Dec" });
  try {
    const row = rowOf(cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: {}, off: ["side"] }), "side");
    assert.equal(text(row.line), "No plan on this account");
  } finally { demo.setFigures("side", null); }
});

test("Billing draws two lamp switches in place of Active | Cancelled, and a team seat only the capacity one", () => {
  const page = src("src/components/SettingsPage.astro"), css = src("src/styles/app.css");
  assert.ok(!/Active \| Cancelled|data-bill-choice/.test(page + src("src/pages/settings.astro")));
  assert.equal((page.match(/data-bill-sw="billing"/g) ?? []).length, 1);
  assert.equal((page.match(/data-bill-sw="capacity"/g) ?? []).length, 2, "one for a paid account, one for a seat");
  assert.ok(/class="mswitch on" role="switch"[^>]*data-bill-sw="billing"/.test(page), "the demo's own lamp switch");
  assert.ok(/\.bill-sws \{[^}]*grid-template-columns: var\(--bsw\) var\(--bsw\)/.test(css) && /\.bill-sw2 \{ grid-column: 2; \}/.test(css), "the seat's switch stands in the capacity column");
  assert.ok(/\.bill-v\[data-bill-verb\] \{ min-width: 44px; \}/.test(css));
  assert.ok(!/Active or Cancelled/.test(src("src/pages/index.astro")));
});

test("the accounts list (build 2088): two lines a row, one name column, the footnote in the (i), columns that end together", () => {
  const c = cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: {}, off: ["side"] });
  const html = view.fullHTML(c);
  const rows = html.split(/<div class="cap-row(?=[" ])/).slice(1).map((r) => r.replace(/^[^"]*">/, ""));
  assert.equal(rows.length, c.rows.length, "one row for each account");
  for (const r of rows) {
    // line 1: the name, the bar, the percent; line 2: the plan with the reset or why not, the money on the right. Nothing else.
    assert.match(r, /^<div class="cap-r1"><b class="cap-name" title="[^"]+">.*<\/b><span class="cap-bar"><i style="width:\d+%"><\/i><\/span><b class="cap-adds">[^<]+<\/b><\/div>/);
    assert.equal((r.match(/class="cap-r[0-9]"/g) ?? []).length, 2, r);
  }
  assert.ok(/<span class="cap-sub"><span class="cap-plan">(Max|Ultra)<\/span> · Resets /.test(rows[0]), "the plan word, then the reset: " + rows[0]);
  assert.ok(/class="cap-money"/.test(rows[0]), "the renewal on the right of line 2");
  // an account switched off in Billing: the plan word and the reason on line 2, in the muted colour
  const off = rows.find((r) => r.includes("switched off in Billing"));
  assert.ok(off, "the switched-off row");
  assert.ok(/<span class="cap-sub"><span class="cap-plan">[A-Za-z]+<\/span> · <span class="cap-mu">Not counted: capacity switched off in Billing<\/span><\/span>/.test(off), off);
  // the footnote is in the (i) next to ACCOUNTS (a tooltip), no longer a paragraph under the list
  assert.ok(!html.includes("cap-caption"));
  const tip = /<b>Accounts<i class="idot" tabindex="0" role="img" aria-label="([^"]+)" title="([^"]+)">i<\/i><\/b>/.exec(html);
  assert.ok(tip && tip[2] === tip[1], "the (i) after Accounts");
  assert.match(tip[2], /^Each bar is the account(&#39;|')s own week; the number beside it is what it adds, against Ultra\. A full week of each plan: /);
  // a long name is cut in the column and shows whole as a tooltip
  const long = view.fullHTML(cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: { home: "A very long account name for the cut" }, off: [] }));
  assert.ok(/class="cap-name" title="A very long account name for the cut"/.test(long));
  // the CSS: one name column sized to the widest and capped (the rows take it over), the cut, the columns' fit
  const css = src("src/styles/app.css");
  assert.ok(/\.cap-rows \{[^}]*grid-template-columns: fit-content\(120px\) minmax\(40px, 1fr\) 44px/.test(css), "one name column");
  assert.ok(/\.cap-row \{[^}]*grid-template-columns: subgrid/.test(css) && /\.cap-r1 \{[^}]*grid-template-columns: subgrid/.test(css));
  assert.ok(/\.cap-name \{[^}]*text-overflow: ellipsis/.test(css));
  assert.ok(/\.cap-cols\.cap-fit \{ align-items: stretch; \}/.test(css) && /Math\.min\(Math\.max\(h \+ aside\.offsetHeight - main\.offsetHeight, h\), h \* 1\.6\)/.test(src("src/pages/dashboard.astro")), "the chart grows up to 1.6 times to the list's height");
  // the rows stay at the top and grow by at most 24 px each; the list's box takes the rest
  assert.ok(/\.cap-rows \{[^}]*align-content: start/.test(css) && /\.cap-row \{[^}]*padding: calc\(6px \+ var\(--cap-grow, 0px\) \/ 2\) 8px/.test(css));
  assert.ok(/Math\.min\(24, \(rows\.clientHeight - used\)/.test(src("src/pages/dashboard.astro")), "each row grows by at most 24 px");
});
