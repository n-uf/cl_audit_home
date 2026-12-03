// Images in use-case pages and articles, each turned into a sized figure at build time. A site has one or more kinds of
// image, each under its own prefix of /img/ and with its own sidecar JSON of sizes (src/data/*.json in the site, where
// the capture and render scripts write it); the site imports the JSON and passes it in.
//
// In markdown: ![alt text under 60 characters](/img/<prefix><name> "the caption"). Each becomes a <figure> with its
// width and height, so nothing moves when it loads, lazy loading, and the caption under it. A missing size or an alt
// over 60 characters fails the build.

const attr = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1];
const escapeRegExp = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * @typedef {{ prefix: string, sizes: Record<string, { width: number, height: number }>, file: string }} ImageKind
 * One kind of image. `prefix`: what follows /img/ in the path: a folder ("guides/", the sizes are keyed by the name
 * under it) or the start of a file name ("qc-", keyed by the whole file name). `sizes`: the sidecar JSON, the width and
 * height to show. `file`: the JSON's file name in src/data/, for the build error of a missing size.
 */

/**
 * @param {{ kinds: ImageKind[] }} site the image kinds of this site
 * @returns {(html: string) => string} the rendered HTML with each image of a kind as a sized, lazy figure with its caption
 */
export function makeImages({ kinds }) {
  const prefixes = kinds.map((k) => escapeRegExp(k.prefix)).join("|");
  const IMG = new RegExp(
    `<p>\\s*(<img\\b[^>]*\\bsrc="\\/img\\/((?:${prefixes})[^"]+)"[^>]*>)\\s*<\\/p>|(<img\\b[^>]*\\bsrc="\\/img\\/((?:${prefixes})[^"]+)"[^>]*>)`,
    "g",
  );
  return function withImages(html) {
    return html.replace(IMG, (_m, pTag, pPath, bareTag, barePath) => {
      const tag = pTag ?? bareTag, path = pPath ?? barePath;
      const kind = kinds.find((k) => path.startsWith(k.prefix));
      const name = kind.prefix.endsWith("/") ? path.slice(kind.prefix.length) : path;
      const size = kind.sizes[name];
      if (!size) throw new Error(`image ${name} is not in src/data/${kind.file}`);
      const alt = attr(tag, "alt") ?? "", caption = attr(tag, "title");
      if (alt.length > 60) throw new Error(`alt text of ${name} is ${alt.length} characters (60 at most)`);
      const img = `<img src="/img/${path}" alt="${alt}" width="${size.width}" height="${size.height}" loading="lazy" decoding="async">`;
      return `<figure class="shot">${img}${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
    });
  };
}
