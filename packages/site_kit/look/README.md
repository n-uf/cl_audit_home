# look

The look of the sites: layouts, components and styles. It imports nothing from `content/` (the kit's test enforces it).

- `reader.css`: the shared rules of the reader pages (`content/Reader.astro`) and the two index pages: crumbs, byline, takeaways, text column and table of contents, the article body (`.prose`), FAQ, Related, Sources, index cards. A quote has a light background, never a left stripe (the kit's test checks). A site imports it once, in its layout, before its own reader CSS, and keeps there what is its own: the selectors of its card heading (cl_quick: `.cap`; cl_audit: `h4`), extra blocks, faceplates, phone sizes.
