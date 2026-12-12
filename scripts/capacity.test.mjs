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
