// Structured data (JSON-LD) builders for the use-case pages, the blog and their index pages. The builders are in the
// kit (site_kit/content/jsonld.mjs); this site brings its address and keeps the names its pages import.
import { makeJsonLd } from "site_kit/content/jsonld.mjs";
import { site } from "./site";

// the shared n-uf Organization node and its reference
export { orgRef, orgNode } from "site_kit/content/jsonld.mjs";

const kit = makeJsonLd({ site });
export const { appRef, abs, breadcrumbs, webPage, article } = kit;

// FAQPage text is read as HTML by search engines. The answers here are plain text that the pages show escaped, so the
// JSON-LD escapes them the same way: & < > become &amp; &lt; &gt; (a placeholder like <project> is not read as a tag),
// and the text read back equals the visible text; stripping tags would make the two differ. The kit's faqPage (a
// byte-for-byte copy) passes the text through, so every page here goes through this.
const ldText = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
export const faqPage = (faq: { q: string; a: string }[]) =>
  kit.faqPage(faq.map(({ q, a }) => ({ q: ldText(q), a: ldText(a) })));
