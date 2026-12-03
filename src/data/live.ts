// Links into a future page, at build time: {{live:/path/}}…{{/live}} in a markdown body shows its sentence only when
// /path/ is built (live, or a draft in dev and previews) and removes it otherwise. The rules and the factory are in
// the kit (site_kit/content/live-blocks.mjs, live.mjs); this site brings its page lookup. Applied next to withImages
// (images.ts) wherever a body is rendered.
import { makeLiveBlocks } from "site_kit/content/live.mjs";
import { pageStatus } from "./content";

/** The rendered HTML with its live blocks resolved; `file` (the entry's file) names the page in a build error. */
export const withLiveBlocks = makeLiveBlocks({ pageStatus });
