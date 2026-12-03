// The sitemap's `lastmod` map of an n-uf home site: a real change date, never a build time. It comes from the
// `updated` date in the front matter of each live use case and blog article, plus any fixed dates the site keeps for
// its own pages. A site's astro.config.mjs calls `buildLastmod` once and gives the map to `lastmodSerialize`. This file
// reads files with node:fs only; it imports no Astro module and no site file.
import { readdirSync, readFileSync, existsSync } from "node:fs";

/** The content folders, as [folder, the section's path segment] (relative to `root`). */
export const defaultDirs = [["src/content/use-cases", "use-cases"], ["src/content/blog", "blog"]];

/**
 * @param {object} options
 * @param {string} options.site the site's origin (no trailing slash), e.g. "https://cl-quick.n-uf.com"
 * @param {Record<string, string>} [options.fixed] fixed dates by site path ("/faq/": "2026-12-01"), for the pages that
 *   are not content files; a page with no entry gets no lastmod
 * @param {[string, string][]} [options.dirs] the content folders (default: use cases and blog)
 * @param {string} [options.root] what the folders are relative to (default: the current directory)
 * @returns {Map<string, Date>} the full address of each page (with its trailing slash) to its change date
 */
export function buildLastmod({ site, fixed = {}, dirs = defaultDirs, root = "." }) {
  const lastmod = new Map();
  for (const [path, day] of Object.entries(fixed)) lastmod.set(`${site}${path}`, new Date(`${day}T00:00:00Z`));
  for (const [rel, section] of dirs) {
    const dir = `${root}/${rel}`;
    if (!existsSync(dir)) continue;
    for (const file of readdirSync(dir).filter((f) => f.endsWith(".md"))) {
      const text = readFileSync(`${dir}/${file}`, "utf8");
      const front = text.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
      if (/^draft:\s*true\s*$/m.test(front)) continue; // a draft isn't built in production, so it has no sitemap entry
      const m = front.match(/^updated:\s*["']?(\d{4}-\d{2}-\d{2})/m);
      if (m) lastmod.set(`${site}/${section}/${file.slice(0, -3)}/`, new Date(`${m[1]}T00:00:00Z`));
    }
  }
  return lastmod;
}

/**
 * The `serialize` function of `@astrojs/sitemap` for a lastmod map: an entry in the map gets its date.
 * @param {Map<string, Date>} lastmod
 */
export function lastmodSerialize(lastmod) {
  return (/** @type {{ url: string, lastmod?: Date | string }} */ item) => {
    const d = lastmod.get(item.url);
    if (d) item.lastmod = d;
    return item;
  };
}
