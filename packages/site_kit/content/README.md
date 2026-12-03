# content

Content helpers of the kit: collections, drafts and links logic. `look/` never imports from here. A file here imports only kit files and npm packages, never a site file; what it needs from a site comes in as a prop or argument.

- `ScheduledBadge.astro`: the "Scheduled for <date>" mark on a draft page; props `date` and `text` (the site's own formatted date).
- `links.mjs`: n-uf's rule for external links. `externalCheck(siteUrl)` says whether an href goes to another host than the site's, `newTabNote` is the screen-reader text after such a link, `relWith(rel)` adds `noopener` to a link's rel tokens.
- `ExtLink.astro`: a hand-written link to another host (new tab, `rel` with `noopener`, the screen-reader note). Other attributes (`class`, `title`, ...) go on the `<a>`. Prop `arrow` adds the small ↗ after the text (default off; the site's CSS styles `.ext-arrow`, and `.sr-only` hides the note).
- `rehype-external-links.mjs`: the same rule for links in markdown, as a rehype step (for the `unified` processor of `@astrojs/markdown-remark`): new tab, `rel="noopener"`, the ↗ and the note, none of the two in a heading. A site's `astro.config.mjs` calls it with `{ isExternal, note }`.
- `external-links-plugin.mjs`: the same rule as a Sätteri hast plugin (for `@astrojs/markdown-satteri`): new tab, `rel` kept with `noopener` added, the note, none in a heading. A site's `astro.config.mjs` calls it with `{ isExternal, note, relWith }`. Each site uses the one that matches its markdown processor.
