// Typed names are escaped: every helper that is handed a profile's name, its icon label or an account's address and
// builds HTML from it writes it as text (run: npm test). A new helper of that kind belongs in this list. The helpers
// that live inside a page's own script can't be imported by node, so their source is read, as capacity.test.mjs does.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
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

const emails = await import("../src/data/emails.ts");
const panel = await import("../src/data/panelView.ts");
const menubar = await import("../src/data/menubar.ts");
const cardKeys = await import("../src/data/cardKeys.ts");
const cap = await import("../src/data/capacity.ts");
const view = await import("../src/data/capacityView.ts");
const bar = await import("../src/data/capacityBar.ts");
const parts = await import("../src/data/capacityParts.ts");

/** A name that would end an attribute and start an element if it were written as it is. */
const NAME = `" data-x="1<b>&`;
/** The same as an address: a name with "@" takes the address helpers' path. */
const ADDRESS = `${NAME}@x.co`;
const NOW = new Date(2026, 11, 12, 9, 25);
const LOOK = { on: true, style: "bars", colours: "levels", label: true, whenFull: "countdown" };

/** `drawn`: the output says the name (so the check is not passing on an output that left it out). */
function escaped(what, html, { drawn = true } = {}) {
  assert.ok(!html.includes("<b>&"), `${what}: the name starts an element`);
  assert.ok(!html.includes(`" data-x="`), `${what}: the name ends an attribute`);
  assert.ok(!/&amp;(amp|lt|gt|quot|#39);/.test(html), `${what}: escaped twice`);
  if (drawn) assert.ok(html.includes("data-x=&quot;1&lt;b&gt;&amp;"), `${what}: the name is not drawn: ${html}`);
}

test("typed names are escaped: the address helpers", () => {
  escaped("emailHTML", emails.emailHTML(ADDRESS));
  escaped("shortHTML", emails.shortHTML(ADDRESS));
  escaped("addressRowHTML", emails.addressRowHTML(ADDRESS));
  escaped("inuseHTML", cardKeys.inuseHTML(ADDRESS));
  escaped("inuseHTML, Terminal's", cardKeys.inuseHTML(ADDRESS, true));
  // emailsHTML writes a sentence as element text, never an attribute: quotes may stay as they are there
  for (const t of [`Claude ${NAME}`, `Claude ${ADDRESS}`]) assert.ok(!emails.emailsHTML(t).includes("<b>&"), `emailsHTML: ${t}`);
});

test("typed names are escaped: a sentence with an address in it", () => {
  // the address has to be one emailsHTML really picks out, so that its own path through emailHTML runs
  const html = emails.emailsHTML(`${NAME}a.b+c@x.co <b>&`);
  assert.equal(html, `" data-x="1&lt;b&gt;&amp;${emails.emailHTML("a.b+c@x.co")} &lt;b&gt;&amp;`);
  assert.ok(html.includes(`<span class="email">a.b+c@x.co</span>`), "the address is drawn by emailHTML");
});

test("typed names are escaped: New profile's own escaper", () => {
  // the one the New profile page's script declares, run as it is written there
  const page = readFileSync(new URL("../src/components/NewProfile.astro", import.meta.url), "utf8");
  const body = page.match(/const esc = \(s: string\) => (s\..*);\n/)?.[1];
  assert.ok(body, "NewProfile.astro declares esc");
  const esc = new Function("s", `return ${body}`);
  // it is used in text and in double-quoted values
  escaped("NewProfile's esc", `<input value="${esc(NAME)}">`);
  escaped("NewProfile's esc, an address", `<span>${esc(ADDRESS)}</span>`);
});

test("typed names are escaped: the Dock panels, the menu bar icon and its menu", () => {
  for (const name of [NAME, ADDRESS]) {
    escaped("panelHTML", panel.panelHTML("home", "segments", { name }));
    for (const split of [false, true]) escaped("detailsHTML", panel.detailsHTML("work", "segments", { name, open: true, split }));
    escaped("endedTileHTML", panel.endedTileHTML({ id: "side", label: name }, 56));
    for (const id of ["home", "work", "side"]) for (const split of [false, true]) escaped("menuHTML", menubar.menuHTML(id, name, { split, open: true }));
    escaped("glyphHTML", menubar.glyphHTML(LOOK, 10, 20, { label: name, hex: "#fff", dark: true }));
    escaped("profileGlyph", menubar.profileGlyph("work", LOOK, name, "#fff", true));
  }
});

test("typed names are escaped: every form of Capacity", () => {
  for (const name of [NAME, ADDRESS]) {
    escaped("nameHTML", view.nameHTML(name));
    escaped("nameWordsHTML", view.nameWordsHTML(name));
    escaped("runsHTML", view.runsHTML([{ t: name, k: "name" }]));
    escaped("runsHTML, plain", view.runsHTML([{ t: name }]));
    const prefs = cap.CAP_DEFAULTS;
    const card = cap.build(NOW, "ultra", { order: ["home", "work", "side"], names: { home: name, work: name, side: name } });
    // drawn wide, so no label of the timeline is left out for room; its words are SVG text
    escaped("chartSVG", view.chartSVG(card.chart, 4000, view.CHART_H.full));
    escaped("fullHTML", view.fullHTML(card));
    escaped("fullHTML, pop-up", view.fullHTML(card, true));
    escaped("shortHTML", view.shortHTML(card), { drawn: false });
    escaped("panelHTML", view.panelHTML(card), { drawn: false });
    escaped("launcherHTML", parts.launcherHTML(card, NOW));
    escaped("widgetCapHTML, large", parts.widgetCapHTML(card, "large", "std", NOW));
    escaped("widgetCapHTML, medium", parts.widgetCapHTML(card, "medium", "std", NOW));
    escaped("widgetCapHTML, small", parts.widgetCapHTML(card, "small", "std", NOW), { drawn: false });
    escaped("barItemHTML", bar.barItemHTML(card, prefs, NOW), { drawn: false });
    escaped("barLineHTML", bar.barLineHTML(card, prefs, NOW));
    escaped("barMenuBodyHTML", parts.barMenuBodyHTML(card, prefs, NOW));
    escaped("barMenuHTML", parts.barMenuHTML(card, prefs, NOW));
  }
});

test("typed names are escaped: the pages' own scripts and the parts that draw into the page", () => {
  const src = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
  const has = (p, re) => assert.match(src(p), re, p);
  // the menu bar icons' label, the Dock icon's menu head
  has("src/layouts/Desktop.astro", /aria-label="cl_audit \$\{escapeHTML\(p\[a\.id\]\.name\)\}/);
  has("src/components/Dock.astro", /\$\{escapeHTML\(title\(pr\.name/);
  // Settings: a restore's heading, the folder list, the standby accounts' "last used on <name>"
  const settings = src("src/pages/settings.astro");
  has("src/pages/settings.astro", /h\.innerHTML = escapeHTML\(/);
  has("src/pages/settings.astro", /\$\{escapeHTML\(prefs\[x\.id\]\.name\)\}/);
  const box = settings.slice(settings.indexOf("const boxHTML"), settings.indexOf("const splitRowsHTML"));
  assert.equal(box.split("${escapeHTML(who())}").length - 1, 2, "both standby lines");
  assert.ok(!box.includes("${who()}"), "a standby box writes the name as it is");
  // Settings ▸ App icon: its choices are read back from storage and end up in a picture's address
  has("src/pages/settings.astro", /src="\$\{escapeHTML\(appIconSrc\(/);
  has("src/pages/settings.astro", /const src = escapeHTML\(appIconSrc\(ai\)\)/);
  // Waiting on you: the sheet and the notification
  assert.equal(src("src/data/waiting.ts").match(/const name = escapeHTML\(nameOf\(id\)\)/g)?.length, 2);
  // New profile: the typed name in the steps and the typed address back in its field
  has("src/components/NewProfile.astro", /cl_audit \$\{esc\(nm \|\| "…"\)\}/);
  has("src/components/NewProfile.astro", /value="\$\{esc\(s\.email\)\}"/);
  has("src/components/NewProfile.astro", /\$\{esc\(r\.title\)/);
  has("src/components/NewProfile.astro", /\$\{esc\(emailText\(s\.signedIn\)\)\}/);
  has("src/components/NewProfile.astro", /signedAs = \(email: string\) => `<span class="addr">\$\{emailHTML\(email\)\}<\/span>`/);
});
