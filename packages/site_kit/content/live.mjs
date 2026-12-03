// Links into a future page, at build time: {{live:/path/}}…{{/live}} in a markdown body shows its sentence only when
// /path/ is built (live, or a draft in dev and previews) and removes it otherwise. The rules and the errors are in
// live-blocks.mjs; this adds the lookup, which is the one thing a site brings: its own `pageStatus`. A site's
// src/data/live.ts binds it once (`export const withLiveBlocks = makeLiveBlocks({ pageStatus })`), and the routes
// apply that next to withImages wherever a body is rendered.
import { applyLiveBlocks } from "./live-blocks.mjs";

/**
 * @typedef {"built" | "unbuilt" | "none"} PageStatus
 * "built": a page exists in this build (live, or a draft shown in dev/preview); "unbuilt": a page whose draft is
 * hidden in this build; "none": no such page at all
 */

/**
 * Binds a site's page lookup to the live-block resolver.
 * @param {{ pageStatus: (path: string) => PageStatus | Promise<PageStatus> }} site `pageStatus` gets whatever text a
 *   marker holds, plus a "/" if it has none at the end, so it is not always a site path (it may be `{{x}}/`, or `/Blog/`).
 *   It must return "none" for anything that is not a page of the site, not throw. A throw (or a rejection) fails the
 *   build with that error.
 * @returns {(html: string, file: string) => Promise<string>} the rendered HTML with its live blocks resolved; `file`
 *   (the entry's file) names the page in a build error
 */
export function makeLiveBlocks({ pageStatus }) {
  return async function withLiveBlocks(html, file) {
    if (!html.includes("{{")) return html;
    const paths = new Set();
    for (const m of html.matchAll(/\{\{live:([^{}]*)\}\}/g)) {
      const p = m[1].trim();
      paths.add(p.endsWith("/") ? p : `${p}/`);
    }
    const known = new Map();
    for (const p of paths) known.set(p, await pageStatus(p));
    return applyLiveBlocks(html, (p) => known.get(p) ?? "none", file);
  };
}
