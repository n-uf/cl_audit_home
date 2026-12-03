# tools

Scripts the kit's sites run; plain Node (and git or bash), no build step. They import only node modules.

- `check-links.mjs`: fails the build when a built page links to an internal address that has no built file (a live page linking to a draft), or names a share image that is not built. `node packages/site_kit/tools/check-links.mjs --host <host> [dist-dir]`; the site's `package.json` passes its own host, so the file is the same in every site.
- `dist-compare.mjs`: the acceptance tool of a kit stage: builds a base ref and the current branch back to back and compares the two `dist/` trees.
- `same-as.sh`: says whether this repo's kit is byte-identical to another repo's.
