// Images in use-case pages and articles: captures of the site's own demo (sample data only), in public/img/guides,
// made with /opt/projects/claude/seo/scripts/capture-guide-images.js and saved as WebP under 100 KB with no metadata.
// In markdown: ![alt text under 60 characters](/img/guides/<name>.webp "the caption").
// At build time each becomes a <figure> with its width and height (from guide-images.json, the CSS size of the 2×
// capture), so nothing moves when it loads, lazy loading, and the caption under it. A missing size or an alt over 60
// characters fails the build. The rules are in the kit (site_kit/content/images.mjs); this site brings its one kind
// and its sidecar JSON, which stays here.
import { makeImages } from "site_kit/content/images.mjs";
import guideSizes from "./guide-images.json";

/** The rendered HTML with each guide image as a sized, lazy figure with its caption. */
export const withImages: (html: string) => string = makeImages({
  kinds: [{ prefix: "guides/", sizes: guideSizes, file: "guide-images.json" }],
});
