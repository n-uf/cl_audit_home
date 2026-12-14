// List prices in Billing and payments on the Capacity timeline (src/data/billing.ts, capacity.ts, capacityView.ts): a plan with no price typed
// counts its list price; a typed price replaces it; a payment in the window is a tick with a label that never touches another; with none in
// the window the row points at the next billed one. Sample names only.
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
const billing = await import("../src/data/billing.ts");

const NOW = new Date(2026, 11, 12, 9, 25);   // Sat 12 Dec 2026 09:25
const text = (runs) => runs.map((r) => r.t).join("");
const rowOf = (card, id) => card.rows.find((r) => r.id === id);
const measure = (s, bold) => s.length * (bold ? 5.7 : 5.3);

test("list prices: Ultra $200, Max $100, Pro $20; a plan of no known size has none; a typed price replaces it", () => {
  assert.deepEqual(["Ultra", "Max", "Pro", "Team"].map(billing.listPrice), [200, 100, 20, null]);
  assert.equal(billing.priceOf("home"), 100);
  assert.equal(billing.priceOf("side"), 20);
  assert.equal(billing.priceOf("work"), null, "a team seat is paid by its organisation");
  assert.equal(billing.priceOf("home", { home: 90 }), 90);
  assert.equal(billing.priceOf("home", { home: 0 }), 0, "a typed $0 is a price");
  assert.equal(billing.monthSum(["home", "side"], 4.2, "extra credits"), "$120 plans + $4.20 extra credits");
  assert.equal(billing.monthSum(["home", "side"], 0, "extra credits", { home: 250 }), "$270 plans");
});

test("the card counts list prices, and a typed price over them", () => {
  const c = cap.build(NOW, "ultra");
  assert.match(text(rowOf(c, "home").money), /^Renews \d+ \w{3} est\. · \$100$/);
  assert.match(text(c.needs), /December \$120 plans \+ \$4\.20 credits/);
  assert.equal(c.facts.spend.plans, 120);
  const typed = cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: {}, typed: { home: 250 } });
  assert.match(text(rowOf(typed, "home").money), /· \$250$/);
  assert.match(text(typed.needs), /December \$270 plans/);
  assert.equal(typed.facts.spend.plans, 270);
});

test("a payment in the window is a tick with its label under the day names", () => {
  const c = cap.build(NOW, "ultra");
  assert.deepEqual(c.chart.renewals.map((r) => [r.name, r.price]), [["side", 20]]);
  assert.equal(c.chart.next, null);
  const svg = view.chartSVG(c.chart, 520, 176, measure);
  assert.match(svg, /class="cp-rtick"/);
  assert.ok(svg.includes(">side $20<"), "the label");
  assert.ok(svg.includes(">Renews<"));
  assert.ok(!svg.includes("cp-ptr"), "no pointer while a payment is inside the window");
});

test("with no payment in the window the row's right edge points at the next billed one only", () => {
  const c = cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: {}, cancelled: ["side"] });
  assert.deepEqual(c.chart.renewals, []);
  assert.equal(c.chart.next.day, "23 Dec");
  assert.deepEqual(c.chart.next.payments, [{ name: "home", price: 100 }]);
  assert.equal(text(rowOf(c, "side").money), "Ends 16 Dec est.", "a cancelled plan's day is an end, not a payment");
  const svg = view.chartSVG(c.chart, 520, 176, measure);
  assert.ok(svg.includes(">home renews 23 Dec · $100 ›<"), svg.match(/cp-ptr[^<]*</)?.[0]);
  assert.ok(!svg.includes("cp-rtick"));
  assert.ok(!svg.includes(">Renews<"));
  // the pointer gives up its words, one form at a time, as the room shrinks
  const next = c.chart.next;
  assert.equal(view.pointerWords(next, 400, measure), "home renews 23 Dec · $100 ›");
  assert.equal(view.pointerWords(next, 100, measure), "23 Dec · $100 ›");
  assert.equal(view.pointerWords(next, 20, measure), "23 Dec ›");
  // the launcher's block and the menu leave the row out; the large widget keeps it
  assert.ok(!view.chartSVG({ ...c.chart, renewals: [], next: null }, 300, 128, measure).includes("cp-ptr"));
});

test("payments on one day, or too close to read apart, are one label that says both; labels never touch, at any width", () => {
  const items = (xs) => xs.map((x, i) => ({ x, name: ["Work", "Main", "Lab", "Test"][i % 4], price: [200, 200, 100, 20][i % 4] }));
  const one = view.placePayments(items([300, 300]), 50, 520, 8, measure);
  assert.deepEqual(one.map((l) => l.text), ["Work, Main $400"], "in the order they came");
  for (let w = 240; w <= 1200; w += 40) {
    for (const xs of [[w * 0.2], [w * 0.2, w * 0.25, w * 0.9], [w * 0.1, w * 0.3, w * 0.5, w * 0.7], [w * 0.5, w * 0.5, w * 0.5, w * 0.5]]) {
      const ls = view.placePayments(items(xs), 56, w, 8, measure);
      assert.ok(ls.length >= 1);
      for (const l of ls) assert.ok(l.left >= 56 - 1e-6 && l.left + l.width <= w + 1e-6, `inside the row at ${w}: ${l.text}`);
      for (let i = 1; i < ls.length; i++) assert.ok(ls[i - 1].left + ls[i - 1].width + 8 <= ls[i].left + 1e-6, `no touch at ${w}: ${ls[i - 1].text} | ${ls[i].text}`);
    }
  }
  // a payment with no price says "renews"; one of several says what is left out of the sum
  assert.equal(view.payWords(["Odd"], [null]), "Odd renews");
  assert.equal(view.payWords(["Work", "Odd"], [200, null]), "Work, Odd $200 + 1 unpriced");
});
