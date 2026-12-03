// Helpers for the content collections (use cases and blog). The rules are in the kit (site_kit/content/content.mjs);
// this site brings its collections, fixed pages and date format, and keeps the names its pages import.
import { getCollection, type CollectionEntry } from "astro:content";
import { byOrder, byUpdated, makeContent } from "site_kit/content/content.mjs";
import { pages } from "./pages";
import { releasedText } from "./site";

// one rule for "live" (a page is live unless its front matter says `draft: true`), and the labels of the kinds
export { isLive, kindLabel } from "site_kit/content/content.mjs";

export type Entry = CollectionEntry<"useCases"> | CollectionEntry<"blog">;
export type Section = "usecases" | "blog";

// (no title or description: the section index pages have no Related card here)
export const sections = {
  usecases: { label: "Use cases", path: "/use-cases/", collection: "useCases" as const, sort: byOrder },
  blog: { label: "Blog", path: "/blog/", collection: "blog" as const, sort: byUpdated },
};

const content = makeContent({
  sections, pages, getCollection, formatDate: releasedText,
  dev: import.meta.env.DEV,
  // Counted with a file glob first: asking Astro for an empty collection logs a warning on every page. The use cases
  // are always there, so only the blog is counted: /use-cases/ is always built, /blog/ once it has an article in this
  // build (a draft-only blog isn't built yet).
  files: { blog: Object.keys(import.meta.glob("/src/content/blog/*.md")) },
});

/** Dev and Vercel previews also show drafts (with a "Scheduled for" badge and noindex), so a try sees the whole batch.
 *  Production builds, and a plain local `astro build`, hide them. */
export const showDrafts: boolean = content.showDrafts;

export const getUseCases = (): Promise<CollectionEntry<"useCases">[]> => content.entries("usecases");
export const getPosts = (): Promise<CollectionEntry<"blog">[]> => content.entries("blog");
/** The Blog key and the /blog/ pages exist only once there is a first live article (a draft doesn't count in production). */
export const hasBlog = (): Promise<boolean> => content.has("blog");

export const pathOf: (section: Section, id: string) => string = content.pathOf;
/** "2026-11-02" date -> "2 Nov 2026" */
export const dateText: (d: Date) => string = content.dateText;

/** Is a site path a page of this build? "built": a fixed page, or an entry that is live (or a draft, where drafts are
 *  shown); "unbuilt": an entry whose draft is hidden in this build; "none": no page at all. For {{live:}} blocks (live.ts). */
export const pageStatus: (path: string) => Promise<"built" | "unbuilt" | "none"> = content.pageStatus;

/** The title and description of a site path, for the Related cards. Throws on a path that doesn't exist, so a broken link fails the build. */
export const pageInfo: (path: string) => Promise<{ title: string; description: string }> = content.pageInfo;
