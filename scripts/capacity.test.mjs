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
  assert.ok(parts.launcherHTML(c, NOW).includes('href="/dashboard/"'), "the whole block is one link to the Dashboard");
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
  assert.equal(parts.barState(c.facts, 51), "lit");
  const item = (mode, below) => parts.barItemHTML(c, { ...ULTRA, menuBar: mode, below }, NOW);
  const line = (mode, below) => parts.barLineHTML(c, { ...ULTRA, menuBar: mode, below }, NOW);
  // Always: there at any level; quiet shows the weekday of the next reset, lit the countdown, and lit is told by the class and the words
  assert.match(strip(item("always", 30)), /^50%·Thu \d\d:\d\d\+6%$/);
  assert.ok(!item("always", 30).includes("capitem lit"));
  assert.ok(item("always", 60).includes("capitem lit") && /in 5 d \d+ h\+6%$/.test(strip(item("always", 60))), strip(item("always", 60)));
  // Only when little is left: nothing while quiet, the item and the line while lit
  assert.equal(item("whenLow", 30), "");
  assert.equal(line("whenLow", 30), "");
  assert.ok(item("whenLow", 60).includes("capitem lit") && line("whenLow", 60).includes("Next reset in 5 d"));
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
  const lit = strip(parts.barMenuHTML(c, { ...ULTRA, below: 60 }, NOW));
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
