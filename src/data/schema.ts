// Structured data (JSON-LD) builders for the use-case pages, the blog and their index pages. The builders are in the
// kit (site_kit/content/jsonld.mjs); this site brings its address and keeps the names its pages import.
import { makeJsonLd } from "site_kit/content/jsonld.mjs";
import { site } from "./site";

// the shared n-uf Organization node and its reference
export { orgRef, orgNode } from "site_kit/content/jsonld.mjs";

const kit = makeJsonLd({ site });
export const { appRef, abs, breadcrumbs, webPage, article } = kit;

// FAQPage text is read as HTML by search engines: an HTML tag such as <code> is dropped (its text stays) and a literal
// < or > (a placeholder like <project>) is written as &lt; / &gt;, so no markup is left in the text. The visible answer
// has the same words. The kit's faqPage (a byte-for-byte copy) passes the text through, so every page here goes through this.
const ldText = (s: string) =>
  s.replace(/<\/?(?:code|em|strong|b|i|a|kbd|span|br)\b[^>]*>/gi, "").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const faqPage = (faq: { q: string; a: string }[]) =>
  kit.faqPage(faq.map(({ q, a }) => ({ q: ldText(q), a: ldText(a) })));
