// Structured data (JSON-LD) builders for the use-case pages, the blog and their index pages. The builders are in the
// kit (site_kit/content/jsonld.mjs); this site brings its address and keeps the names its pages import.
import { makeJsonLd } from "site_kit/content/jsonld.mjs";
import { site } from "./site";

// the shared n-uf Organization node and its reference
export { orgRef, orgNode } from "site_kit/content/jsonld.mjs";

export const { appRef, abs, breadcrumbs, faqPage, webPage, article } = makeJsonLd({ site });
