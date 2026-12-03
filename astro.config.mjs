// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { satteri } from "@astrojs/markdown-satteri";
import externalLinksPlugin from "site_kit/content/external-links-plugin.mjs";
import { externalCheck, newTabNote, relWith } from "site_kit/content/links.mjs";
import { buildLastmod, lastmodSerialize } from "site_kit/content/lastmod.mjs";

const site = "https://cl-audit.n-uf.com";

// lastmod only for the use-case pages and the blog, from the `updated` date in their front matter (a build time isn't a change date).
// Other pages get none.
const lastmod = buildLastmod({ site });

export default defineConfig({
  site,
  // a link to another host in a use case or an article opens in a new tab (links.mjs)
  markdown: { processor: satteri({ hastPlugins: [externalLinksPlugin({ isExternal: externalCheck(site), note: newTabNote, relWith })] }) },
  integrations: [sitemap({ serialize: lastmodSerialize(lastmod) })],
  build: { inlineStylesheets: "always" },
  devToolbar: { enabled: false }, // it sits over the Dock
});
