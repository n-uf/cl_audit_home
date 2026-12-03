// Content collections: the use-case pages and the blog. A file that breaks this schema fails the build.
// The shared article schema is in the kit (site_kit/content/schema.mjs); this site adds its own front-matter fields.
// (Drafts: scripts/publish-due.mjs flips `draft` on the `published` day.)
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { articleSchema } from "site_kit/content/schema.mjs";

const article = articleSchema({
  extra: {
    actions: z.boolean().default(true), // false: no action buttons in this page's body (src/data/actions.ts)
  },
});

export const collections = {
  useCases: defineCollection({ loader: glob({ pattern: "*.md", base: "./src/content/use-cases" }), schema: article }),
  blog: defineCollection({ loader: glob({ pattern: "*.md", base: "./src/content/blog" }), schema: article }),
};
