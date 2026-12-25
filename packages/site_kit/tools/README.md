# tools

Scripts the kit's sites run; plain Node (and git or bash), no build step. They import only node modules.

- `check-links.mjs`: fails the build when a built page links to an internal address that has no built file (a live page linking to a draft), or names a share image that is not built. `node packages/site_kit/tools/check-links.mjs --host <host> [dist-dir]`; the site's `package.json` passes its own host, so the file is the same in every site.
- `dist-compare.mjs`: the acceptance tool of a kit stage: builds a base ref and the current branch back to back and compares the two `dist/` trees.
- `site-sweep.mjs`: builds the site as it will be on each publishing day and checks every page in headless Chromium at 375, 768 and 1440 px: width, console, h1, title, description, canonical, anchors, redirects, FAQ markup. The file is the same in every site; its settings are in the site's `scripts/site-sweep.json`. It needs `playwright-core`, or `--playwright <dir>`.
- `same-as.sh`: says whether this repo's kit is byte-identical to another repo's.
