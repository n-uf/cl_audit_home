// The article collection schema of the n-uf home sites (use cases and blog): one factory, so both sites check the same
// front matter. A file that breaks it fails the build. Each site adds its own fields through `extra`; the collection
// names and loaders stay in the site's src/content.config.ts.
import { z } from "astro/zod";

const sitePath = z.string().regex(/^\/(?:[a-z0-9-]+\/)*$/, "a site path in lower case with a trailing slash, e.g. /use-cases/x/");

/**
 * The schema of one article (a use case or a blog post).
 * @param {{ extra?: Record<string, import("astro/zod").ZodTypeAny> }} [options] `extra`: this site's own front-matter
 *   fields, as zod types (cl_quick adds `key`, cl_audit adds `actions`); they sit beside the shared ones, and a name
 *   that is already shared is a mistake, so it throws
 * @returns the zod schema to give to `defineCollection({ schema })`
 */
export function articleSchema({ extra = {} } = {}) {
  const base = {
    title: z.string().max(60),
    description: z.string().min(120).max(155),
    h1: z.string().min(10).max(90),
    mainKeyword: z.string().min(3),
    kind: z.enum(["use-case", "how-to", "what-is", "comparison", "best-tools"]),
    published: z.coerce.date(),         // the day the page goes live (UTC); for a draft, the day it is scheduled for
    updated: z.coerce.date(),
    draft: z.boolean().default(false),  // true: scheduled, not live yet; the site's publish step flips it on its `published` day
    author: z.literal("n-uf"),
    takeaways: z.array(z.string().min(20)).min(3).max(5),
    faq: z.array(z.object({ q: z.string().endsWith("?"), a: z.string().min(40) })).min(4).max(5),
    sources: z.array(z.object({ title: z.string(), url: z.string().url(), checked: z.coerce.date() })).default([]),
    related: z.array(sitePath).min(2).max(4),
    order: z.number().int().optional(),   // optional: where a use case sits in the /use-cases/ list (lowest first); otherwise by title
  };
  for (const name of Object.keys(extra)) {
    if (name in base) throw new Error(`articleSchema: the extra field "${name}" is already in the shared schema`);
  }
  return z.object({ ...base, ...extra })
    .refine((d) => d.updated >= d.published, { message: "updated is earlier than published", path: ["updated"] })
    // For a draft dated ahead (draft: true, published in the future) set `updated` equal to `published`: this rule needs
    // updated >= published, and the publish step's flip changes only the `draft` line when the day comes.
    // a live page can't be dated in the future (UTC days); only a draft may wait for its date
    .refine((d) => d.draft || d.published.toISOString().slice(0, 10) <= new Date().toISOString().slice(0, 10),
      { message: "published is a future date but the page is not a draft: set draft: true (it goes live on that date)", path: ["published"] })
    // {{live:/path/}}…{{/live}} works only in the markdown body (the site's live.ts): in front matter it would show as is
    // in titles, meta tags, FAQ and JSON-LD
    .refine((d) => !/\{\{\s*\/?\s*live/i.test(JSON.stringify(d)),
      { message: "{{live:…}} blocks work only in the markdown body, not in front matter (title, description, takeaways, FAQ, related)" });
}
