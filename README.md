<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/logo-light.svg">
    <img alt="cl_audit_home by n-uf" src="docs/logo-light.svg" height="60">
  </picture>
</p>

# cl_audit_home

The home site of [cl_audit](https://github.com/n-uf/cl_audit), live at **https://cl-audit.n-uf.com**.
The whole site is the app: a Mac desktop with a menu bar, one cl_audit window and the Dock. The
window's top-bar switch is the site navigation, and each page is its own address:

| Page | Address | What it shows |
| --- | --- | --- |
| Overview | `/` | the three features: several Claude profiles side by side (the launcher's demo has the Capacity block on top, when Settings ▸ General ▸ Capacity ▸ In the launcher is on), usage limits in the Dock, a dashboard read directly from Anthropic; the switches, adding a profile and the words used |
| Dashboard | `/dashboard` | the app's dashboard with demo profiles: the Capacity card (top, first card, above usage history, top panel or off, as Settings ▸ General ▸ Capacity says), a card each with working Claude window and Dock icon switches, and usage history (24 h / 7 d / 30 d) |
| Settings | `/settings` | the app's Settings page, working: General (with Billing, the Capacity display choices that move the Dashboard card, the launcher's block and the item in the menu bar, and the Capacity widget in three sizes beside the usage widget) and each profile's settings (Profile, Claude Code, Claude window, Alerts and Sessions, then Dock icon and Menu bar), with a note saying what a changed setting now does |
| Install | `/install` | build steps, the latest version, requirements, adding a profile, update and uninstall |
| FAQ | `/faq` | questions and answers (also as FAQPage data) |
| About | `/about` | who makes cl_audit, where the site's facts come from and how to report a problem; linked from the foot of every page |

A **profile** is one Claude setup in cl_audit (Claude Code folder and sign-in, Claude window, Dock icon);
an **account** is only the claude.ai account a profile is signed in to. The site uses the app's words:
Claude window, Dock icon, profile settings, General settings, New profile, Remove profile…, Sign in….

- [Astro](https://astro.build) with its client router: switching pages swaps only the window content, while the
  menu bar, window frame and Dock stay. Every page is pre-rendered HTML with its own title and description,
  plus a sitemap, robots.txt, an Open Graph image and structured data.
- The icons and panels in `public/img` are rendered by cl_audit itself with demo profiles
  (`UsageDock --render-preview` / `--render-panel`). The demo history in `src/data/demo.ts` is generated at
  build time from a fixed seed.
- **Profile icons** (`public/img/acc`, 1,872 small PNGs, about 4.4 MB) are drawn by the app's own painter for
  every profile, icon style, icon colour and preview-lane step, so Settings ▸ Icon ▸ Colour redraws them
  everywhere (`iconSrc` / `laneSrc` in `src/data/prefs.ts`). Only styles whose look depends on the colour get
  a picture per colour; the others have one for every colour. After the app's painter changes, regenerate
  them (and `src/data/icon-manifest.json`, which lists the colour-dependent styles):

  ```bash
  (cd ../cl_audit && ./build.sh --no-install)   # builds ./build/UsageDock only, installs nothing
  scripts/render-icons.sh                       # needs macOS (sips) and, for small files, pngquant
  ```

  The frame and the Claude open dot are drawn in CSS.
- **Open Graph image:** `public/og.png` is drawn by `scripts/render-og.py` (Pillow + numpy, no browser) in
  Inter. The font file stays out of the repo: pass Inter's variable font from Google Fonts or the
  rsms/inter release with `--font`. Edit the wording at the top of the script.
- The demo is client side only: a profile's settings and the dashboard card style (General settings) are kept in this browser (`src/data/prefs.ts`), and
  the dashboard switches keep their state while you move between pages (`src/data/cardState.ts`). The
  "What this does now" panel (`src/data/whatNow.ts`) is an overlay that takes no layout space.
- **Version:** `src/data/site.ts` holds the current cl_audit `version` and `released` date. Update both on
  each cl_audit release (the number is in the app's `VERSION`, the date in its `CHANGELOG.md`); the footer on
  the Overview, the Install page and the structured data read them.

```bash
npm install
npm run dev      # http://localhost:5190
npm run build    # static site in dist/, then site_kit's tools/check-links.mjs (no live page may link to a missing page)
npm test         # scripts/publish-due.mjs on a fixture folder
```

Deployed by Vercel from `main` (GitHub connection).

**Scheduled publishing.** A finished use-case page or article merges to `main` with `draft: true` and its go-live
date (UTC) in `published`. A draft is built nowhere in production (no page, sitemap entry, list card, `llms.txt`
line or Related link; a live page linking to one fails the build); `npm run dev` and Vercel previews show it with a
"Scheduled for <date>" badge and `noindex`. `.github/workflows/publish.yml` runs daily at 00:10 UTC, sets
`draft: false` on every page whose date has come (`scripts/publish-due.mjs`, `--dry-run` lists them), builds the
site (a red build pushes nothing) and pushes `publish: <section>/<slug>` (e.g. `publish: blog/some-page`) to `main`,
retrying a rejected push up to 3 times. It pushes over SSH with the repo's write deploy key, which may bypass
`main`'s ruleset; the key (`PUBLISH_DEPLOY_KEY`) is a secret of the `publish` environment, released to runs on `main`
only. To undo, revert that commit, or set `draft: true` again (with a future `published`).
The workflow runs as two jobs, so that no third-party code shares a job with that key. `build` has no secret: it
flips the drafts, uploads the flip as a `git diff` patch plus the page list before anything third-party runs, then runs
`npm ci` and `npm run build` (only a green build lets `push` start).
`push` holds the key and runs no node or npm. Both jobs check out `github.sha` (the commit the run started on), and
only the patch and the page list cross between them, never a commit id. Before applying the patch, `push` runs
`scripts/check-publish-patch.py` from its own checkout (Python standard library only; tests in
`scripts/check-publish-patch.test.mjs`), which refuses it unless it is under 64 KB, every file is an existing
`src/content/blog/<slug>.md` or `src/content/use-cases/<slug>.md` with exactly one change, a `draft: true` line inside
the front matter written back as `draft: false`, the page's `published` day is today (UTC) or earlier, and the page
list equals the files in the patch. Then it commits (one line, `publish: ...`) and pushes with git hooks off, ssh
reading no config, agent or proxy, and GitHub's SSH host key pinned. If main moved and `push` has to rebase, it
checks the flip again on the new main (with a copy of the checker saved before the rebase) and pushes nothing unless
that passes. Before committing it also checks that the files git staged are exactly the page list's files. A third
job, `report`, turns the run red when either job failed or some page's front matter couldn't be read (the readable
pages are published all the same). To check the deploy key without flipping anything (Actions > publish > Run
workflow, tick `verify-key`), a fourth job, `verify-key`, takes the same checkout and ssh hardening as `push` and only
runs `git ls-remote origin refs/heads/main` over ssh, printing main's SHA; build, push and report don't run then.
That proves the key authenticates over the pinned ssh path, not that it can write or bypass the ruleset (the key was
added with write access; the first real flip exercises both).
A draft's `updated` must equal its `published` (the schema requires `updated >= published`, and the flip changes
only `draft`, so a draft dated ahead needs the same future date in both). `.github/workflows/ci.yml` runs the tests
and a plain build on every pull request, so a live page linking to a draft fails there, not after the merge.
To link to a page that is still a draft, wrap the sentence in the markdown body as `{{live:/blog/some-page/}}See
[some page](/blog/some-page/).{{/live}}`: it shows once that page is built (live, or a draft in dev and previews) and
production removes it until the flip day (`src/data/live.ts`). Wrap whole sentences or list items, in the body only
(not in headings or front matter, which fail the build), so nothing is left dangling when a block is removed. The build fails on a target that is no page, a nested or
stray marker, or a block that spans paragraphs; a bare link to a draft fails the link check
(`packages/site_kit/tools/check-links.mjs`).

---

Not affiliated with Anthropic. Claude is a trademark of Anthropic.
Licensed under [PolyForm Perimeter 1.0.1](LICENSE).
