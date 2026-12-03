// Helpers for the content collections of an n-uf home site (use cases and blog): which entries are live, the lists of
// them, a page's path, date and status. A site's src/data/content.ts calls `makeContent` once and re-exports the parts
// under the names its pages import. This file imports no Astro module and no site file: what it needs from the site
// (the collections, the fixed pages, the date format) comes in as arguments.

/** "2026-11-02" style labels of an article's `kind`. */
export const kindLabel = {
  "use-case": "Use case", "how-to": "How-to", "what-is": "Explainer", "comparison": "Comparison", "best-tools": "Best tools",
};

/** The one rule for "live": a page is live unless its front matter says `draft: true`. */
export const isLive = (entry) => entry.data.draft !== true;

/** Use cases: the lowest `order` first, then by title. */
export const byOrder = (a, b) => (a.data.order ?? 99) - (b.data.order ?? 99) || a.data.title.localeCompare(b.data.title);
/** Articles: the latest update first, then the latest publication. */
export const byUpdated = (a, b) => +b.data.updated - +a.data.updated || +b.data.published - +a.data.published;

/**
 * @typedef {{ path: string, collection: string, title?: string, description?: string, sort?: (a: any, b: any) => number }} SectionConfig
 * One section of the site (a key of `sections`). `path`: its index page, with a trailing slash. `collection`: the
 * name of its content collection. `title` and `description`: its index page's, for the Related cards (a section
 * without them has no index card). `sort`: the order of its list (default: as the collection returns them).
 */

/**
 * Binds a site's collections, fixed pages and date format to the content helpers.
 * @param {object} site
 * @param {Record<string, SectionConfig>} site.sections the sections by key (cl_quick and cl_audit: `usecases`, `blog`)
 * @param {{ path: string, title: string, description: string }[]} site.pages the site's fixed pages
 * @param {(collection: string) => Promise<any[]>} site.getCollection Astro's `getCollection`
 * @param {(isoDay: string) => string} site.formatDate "2026-11-02" to the site's text, e.g. "2 Nov 2026"
 * @param {boolean} [site.dev] `import.meta.env.DEV` (the kit can't read it from a linked package, so the site passes it)
 * @param {Record<string, string[]>} [site.files] for a section whose folder may be empty: the files in it, from an
 *   `import.meta.glob` in the site. Asking Astro for an empty collection logs a warning on every page, so a section
 *   listed here is never asked while it has no file; one with no file has no section yet, and one with only drafts
 *   is built only in a preview. A section that is not listed is always asked and always has its index page.
 */
export function makeContent({ sections, pages, getCollection, formatDate, dev = false, files = {} }) {
  const keys = Object.keys(sections);
  const hasFiles = (key) => files[key] === undefined || files[key].length > 0;
  /** Dev and Vercel previews also show drafts (with a "Scheduled for" badge and noindex), so a try sees the whole batch.
   *  Production builds, and a plain local `astro build`, hide them. */
  const showDrafts = dev || process.env.VERCEL_ENV === "preview";
  const visible = (list) => (showDrafts ? list : list.filter(isLive));

  /** The entries of a section in this build (drafts only where they are shown), sorted by the section's `sort`. */
  async function entries(key) {
    if (!hasFiles(key)) return [];
    const list = visible(await getCollection(sections[key].collection));
    return sections[key].sort ? list.sort(sections[key].sort) : list;
  }
  /** Does a section have a first page in this build? The links to it and its pages exist only then (a draft doesn't
   *  count in production). */
  async function has(key) {
    return (await entries(key)).length > 0;
  }
  /** Is there a live (published) entry in a section, in any build? Not the preview's drafts. */
  async function hasLive(key) {
    return hasFiles(key) && (await getCollection(sections[key].collection)).some(isLive);
  }

  const pathOf = (key, id) => `${sections[key].path}${id}/`;
  /** "2026-11-02" date -> "2 Nov 2026" */
  const dateText = (d) => formatDate(d.toISOString().slice(0, 10));

  /**
   * Is a site path a page of this build? "built": a fixed page, or an entry that is live (or a draft, where drafts are
   * shown); "unbuilt": an entry whose draft is hidden in this build; "none": no page at all. It takes any text plus
   * "/" (a {{live:}} marker's target, not yet checked), and returns "none" for anything that is not a page.
   * @param {string} path
   * @returns {Promise<"built" | "unbuilt" | "none">}
   */
  async function pageStatus(path) {
    if (pages.some((p) => p.path === path)) return "built";
    // the section indexes: each once it has an entry in this build (a draft-only section isn't built yet)
    for (const key of keys) {
      if (path !== sections[key].path) continue;
      if (files[key] === undefined) return "built";
      return (await entries(key)).length > 0 ? "built" : files[key].length > 0 ? "unbuilt" : "none";
    }
    for (const key of keys) {
      if (!path.startsWith(sections[key].path)) continue;
      const all = hasFiles(key) ? await getCollection(sections[key].collection) : [];
      const e = all.find((x) => pathOf(key, x.id) === path);
      if (e) return showDrafts || isLive(e) ? "built" : "unbuilt";
    }
    return "none";
  }

  /**
   * The title and description of a site path, for the Related cards. Throws on a path that doesn't exist, so a broken
   * link fails the build.
   * @param {string} path
   * @returns {Promise<{ title: string, description: string }>}
   */
  async function pageInfo(path) {
    const fixed = pages.find((p) => p.path === path);
    if (fixed) return fixed;
    // the section index pages, once they exist in this build (a section with no live entry has no index page)
    for (const key of keys) {
      const s = sections[key];
      if (s.title !== undefined && path === s.path && (await pageStatus(path)) === "built") return { title: s.title, description: s.description };
    }
    for (const key of keys) {
      if (!path.startsWith(sections[key].path)) continue;
      const e = (await entries(key)).find((x) => pathOf(key, x.id) === path);
      if (e) return { title: e.data.h1, description: e.data.description };
    }
    throw new Error(`related link "${path}" points to no page on this site`);
  }

  return { showDrafts, entries, has, hasLive, pathOf, dateText, pageStatus, pageInfo };
}
