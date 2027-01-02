# STATE — martinapps-site (martinapps.dev)

**Last updated:** 2026-12-11
**Branch:** `main`. Static site (plain HTML) served by GitHub Pages from `main`, custom domain via `CNAME`.
The repo is PUBLIC and Pages serves every non-underscore directory, so anything under `ai/` would be
fetchable at martinapps.dev/ai/STATE.md. Keep this file free of anything not meant to be public.

## Shipped

- Alabama look 2026-12-30 (live since 2026-12-31): `assets/alabama.css` loads last on every page and sets the
  Pictures, second pass (2026-12-31): the Builder walks in from outside the picture, does one thing, walks out and, since 2027-01-02, stays gone for that page view (`assets/scenes.js`; the same for the About picture and the one with the bin in the home footer; arms by joint angle, feet on the slope). Quiet CSS motion (`a-` classes, `assets/alabama.css`) runs only once `assets/depth.js` has added the pause button; `?eyes=1` holds still and `builder.draw(t)` seeks. Support's hammer is capped at 13 px on wide screens (at 1440 it crept for 10 s).
  Third pass (2026-12-31): each of the 12 pages has its own picture (new: wilderness, garden, coast, library; a test pins no reuse). Birds cross, leave the frame and return.
  Fourth pass (2026-12-31, live): `assets/sky.js` flies the gulls (3D, real perspective, in from the left, banking, away into the sun), twinkles the stars and moves the water, from physics; it replaced the CSS bird, star and water loops. The birds drawn in `_scenes/scenes.mjs` (`data-gulls`) are the still picture. `sky.at(seconds)` freezes a moment for checking.
  Fifth pass (2026-12-31, live): one wind for each whole picture, also in `assets/sky.js`. Parts marked `data-wind="kind"` in
  `_scenes/scenes.mjs` answer the same gust in their own time (grass, flowers, pines, smoke, wind pump, boat, lantern, water, gulls); it replaced their CSS loops.
  Hammer grip (2027-01-01, branch `wk/hammer-grip`): he holds the hammer in a closed fist and carries it low, in every scene and the logo. Shared code: `hammer`, `hold`, `carry` in `assets/builder-lite.js` (canonical in `brand`).
  Link preview cards: `assets/cards/NAME.jpg`, made from the pages by `node _scenes/cards.mjs` (needs `../brand` for its tools). Re-run it when a heading or a picture changes.
  colours, Fraunces + DM Sans and the picture band; words, links, forms and addresses are unchanged. Pictures are drawn in
  `_scenes/scenes.mjs` and written into 12 pages by `node _scenes/build.mjs` (`--check` in `_test/scenes.test.mjs`); never edit the SVG in a page.
  `assets/scenes.js` is what the Builder does in each picture (once, under 5 s); on home and support he waits for the header logo build to end.
  Never on BoardBound or Burn Wizard pages (tested). `assets/depth.js`: picture layers lean toward the mouse, text never moves, off for touch and reduced motion.
  The colours, typefaces and green M mark are canonical in the brand repo (`tokens/martin-apps-site.css`, `marks/martin-apps-m.svg`); its drift check reads `assets/alabama.css`.

- Document pages 2026-12-11 (`deaf259`..`fb12e7e`): every app's support, privacy, terms and account-deletion page and the 404 now use the current header/footer and `assets/doc.css` (document card, app tab row as pills, print styles). Their text was moved by `_test/migrate-doc-pages.py`, which refuses any page whose main text, title, description or canonical changes; nothing uses `assets/site.css` any more. New document pages: copy one of these, not an old page. Same day: Homestead Field Guide product page (`/homestead-field-guide/`, copy from its listing and terms only), structured data (app + breadcrumbs per listed product page, WebSite name on home), home app list as rows with Support/Privacy links. Shortless stays unlisted on purpose (has a page, no row). Reviewed by Sol (pmartin1913); its fixes are in `585a71f`.

- Research page 2026-12-08 (`e3db776`): built like Engineering. LLC groups Animal health and AI tools (cards open the
  message form with their topic); a separate "Founder's research" group (UAB brain tumor MRI study, OPG review, DNP project)
  is labeled as outside the LLC and is NOT clickable on purpose. Never present the UAB study as LLC research. Worker 456f3187.

- Message form 2026-12-08 (`e6d7c96`): the form is on /contact/ and /support/, script `assets/msg-form.js`. "What is it about?"
  is grouped (apps, engineering projects, other). A link opens it with a topic picked: `/contact/?about=<option value>#message`
  (Engineering cards and Contact's buttons do this). The topics must also be in `_contact-worker/worker.mjs` `APPS` (anything
  else is emailed as General); `node --test _contact-worker/worker.test.mjs` checks every option on both pages is there. After
  changing the list, redeploy the worker: `cd _contact-worker && npx wrangler@4 deploy` (deployed 2026-12-08, version 875d66b6).

- Professional pass 2026-12-08 (`ac89970`), from three independent design reviews (Sol, Sonnet, Gemini Flash) and
  Perry's choices: header Apps, Engineering, Research, About, Support + teal Contact button + search box (desktop nav
  from 991 px; Menu below); new /contact/ (app help, collaboration and research, general); home leads with the company
  and the founder, with an Apps/Engineering/Research strip; flatter cards (12-16 px corners, light shadows), left-aligned
  heroes, one type scale; education-only note above the store badges on BoardBound and Burn Wizard. Builder: app-page scenes removed (the home footer road was removed, then put back the same day at
  Perry's request); kept the home logo build, the About photo scene, the Engineering waterwheel (in that
  page's footer), back-to-top and holiday dress. The footer-scene asset files remain in `assets/`, unused.
  **The home headline must keep a bowl letter where the hammer can drop into it** (the toss in `assets/builder.js`
  targets the headline's FIRST letter unless `data-hammer` names another): it starts with "Useful" for that reason.
  A headline starting "Software" gave the toss no bowl (2026-12-08); `data-hammer="24"` ("u" in "built") landed
  cleanly but as a flat sideways throw on desktop. Probe and filmstrip scripts for judging a toss: seek the page's
  animations and screenshot, and read `window.__hammerPlan.tier` with `?hammerdebug` (0 best, 3 = no clean run).
  **Rebuild the search index from committed files only** (a clean `git archive HEAD` copy): local untracked `_*.html`
  previews otherwise land in the live site index and sitemap (happened once, 46f8031, fixed 25c222e).

- Homepage `index.html`, redesigned 2026-07-07 (`dd8b7ca`), with app cards and a footer liability clause.
- BoardBound: product page, support, terms, privacy, account deletion (`boardbound/`).
- Wilderness: support page and privacy policy (`wilderness/`). The v1.8.0 privacy wording went live on
  2026-09-29 (`0e140b2`, merged after v1.8.0 reached the App Store).
- Shortless: support page and privacy policy (`shortless/`, `ea00ae2`, 2026-09-30) for the iOS app's
  resubmission.
- LICENSE conformed to Martin Apps LLC (`0b35f04`); copy corrections for unsubstantiated claims
  (`519ba47`, `a5e4394`, `393dc56`) and an FDA-position privacy fix (`72acf2a`).

- Tellfolk: support page and privacy policy (`tellfolk/`). First added as `storycue/` (`cfaa378`,
  2026-10-16), renamed to Tellfolk in `2e1cc77` (2026-10-19); the old `storycue/` pages remain as
  redirects (meta refresh and canonical) to `/tellfolk/`.
- Retold: support page and privacy policy (`retold/`, `7b38619`, 2026-10-19).

- Site refresh 2026-10-12 (`4b5f07b`): one shared stylesheet (`assets/site.css`) for every page, shared
  header/footer and per-product sub-nav, official store badges and app icons, BoardBound marked live,
  Wilderness Google Play link, OG/canonical tags, 404 page. Compliance page text and URLs unchanged.
  New pages should link `/assets/site.css` and copy the header/footer markup from an existing page.
- Logo build animation 2026-10-12: the staircase fills in and resolves into the mark. Plays once in the
  home masthead (`.mark-build`), loops on the 404 page (`.mark-build.loop`). CSS `d` keyframes in
  `assets/site.css`; reduced-motion visitors and Safari (no CSS `d`) see the static mark. Source of truth
  for the geometry is `Brand/martin-apps-mark-build.svg` in the LLC records repo.

- Professional pass 2026-10-12 (from the Gemini web-design benchmark; verdict lives in the LLC repo at
  `Brand/research/WEB_DESIGN_VERDICT_2026-10-12.md`): self-hosted Newsreader + Atkinson Hyperlegible Next
  (`assets/fonts/`, OFL, latin subset, preloaded on every page); per-app OG cards (`assets/og-*.png`);
  `MobileApplication` JSON-LD for all five apps; 24px minimum on standalone text links; phone screenshot
  strips (`assets/shots/`) for BoardBound and Scrollometer.
- Screenshots: since the 2026-10-29 redesign every product page shows three (`assets/shots/`). The 2026-10-12
  note that Wilderness, Shortless and Burn Wizard show none is out of date (corrected 2026-11-22). BoardBound's rationale screens are excluded on purpose:
  the app labels rationales "EXPERT-VERIFIED", which contradicts this site's "not reviewed by a licensed
  clinician" disclosure.

- Redesign 2026-10-29 (branch `site-redesign`): warm multi-page site. New pages /apps/, /about/, /support/,
  /privacy/, /burn-wizard/, /scrollometer/, /wilderness/, /shortless/; /boardbound/ and the home page replaced.
  Old /#burn-wizard, /#scrollometer (and the other home anchors) forward to the new pages by a small script.
  Styles: `assets/base.css` + `theme-a.css` + `extra.css`. Support, privacy and terms pages are unchanged and
  still use `assets/site.css`. No Engineering section yet.
  Correction 2026-11-22: these pages are edited here, by hand. The 2026-10-29 note that they are generated from a
  private source folder no longer holds (about 60 direct edits since). Only the home page's header logo animation and
  `assets/builder.css` come from a generator, in the private brand repo; change those there.

- Site search 2026-11-22: a Search link in every header opens a search dialog (plain link to /search/ without
  JavaScript, which lists every page). Results come from `assets/search-index.json`, a section-by-section index of
  every content page, searched in the visitor's browser by `assets/search-core.js` with MiniSearch 7.2.0 (MIT,
  vendored in `assets/vendor/`). Nothing is sent anywhere and nothing typed is kept. The 404 page searches the words
  of the bad address. Every heading and FAQ question inside a page now has an id, so a result opens at its answer.
  - **After editing any page, run `node _search/build-index.mjs`.** `site-check` fails when the index or the
    /search/ page list is stale, or when a page with a header has no Search link (`node _search/add-header-link.mjs`).
  - Accuracy is measured, not assumed: `node _search/score.mjs` runs the frozen query set (`_search/queries.json`,
    must stay at 68/75 or better with the right page first) plus the development and blind acceptance sets.
    Fix a miss by improving the search, never by editing an expected answer without saying why.
  - `node --test _search/search.test.mjs` (unit tests) and `node _search/harness.mjs [--live]` (drives the real
    dialog in headless Chrome: keyboard, phone widths, dark mode, no JavaScript, no outside requests).
  - `node _search/why.mjs "query"` shows how the top pages were scored.

- Holiday dress 2026-11-26 (live, `f45bc38`): on eight days the Builders get small touches, by the visitor's own clock, no
  network or tracking. Windows: Valentine's Feb 13-14; St. Patrick's Mar 17; Easter Good Friday-Easter Monday; July 4th
  Jul 3-5; Halloween Oct 25-31; Thanksgiving 4th Thursday-Sunday (checked before Christmas, since in 2030 it runs to Dec 1);
  Christmas Dec 1-26; New Year's Dec 31-Jan 2. Preview any day with `?holiday=<thanksgiving|christmas|newyear|halloween|july4|
  valentines|stpatricks|easter>`; `?holiday=none` forces plain. All of it is `assets/holiday.js` (pure `pickHoliday(date)`;
  hats on every Builder by finding the hat path and wrapping `BuilderLite.create`; footer props drawn as overlays, no scene
  file edited). It loads right after `builder-lite.js` on every page with a Builder. Test: `node --test _test/holiday.test.mjs`
  (every boundary, 2026-2030). Reduced motion: props show, nothing moves.

- Visit counting 2026-12-25: Cloudflare Web Analytics (free, no cookies). Its script sits just before `</body>` on every
  content page and the 404 page, not on the `/go/` or `storycue/` redirects. **A new page needs the same line** or its visits
  are not counted (copy it from any page). The privacy page describes it. Numbers: Cloudflare dashboard, Web analytics.
  The self-tests block the script, so checks (including `--live`) never count as visits.

## Self-test (any model can run it)

- `node _test/site-check.mjs` serves this folder and opens every page in headless Chrome at phone (390 px) and
  desktop (1280 px) width. It fails on page errors, failed same-site requests, sideways scroll (naming the element),
  broken images, a missing title, viewport, h1 or img alt, and dead internal links or #fragments. A missing meta
  description is a note, not a failure. `--live` checks martinapps.dev after a push; `--shots DIR` saves screenshots;
  `--self-test` proves it on a fault-planted mini site in `_test/fixtures/`. Exit 0 clear, 1 failures, 2 could not run.
- It lives in `_test/` because GitHub Pages does not publish underscore folders. `_config.yml` also excludes `ai/`
  and `_test/` from the website (2026-11-21; before that these notes were readable at martinapps.dev/ai/STATE.md).
- Store links and store state are Store Watch's job (dev-ops `scripts/store-watch.mjs`, every morning).
- Accessibility (2026-11-22): site-check also runs axe-core 4.10.2 (vendored in `_test/vendor/`, MPL-2.0) on every page
  at both widths, WCAG 2.1 A/AA rules, light mode; a run takes about 3 minutes. A one-off audit the same day also ran
  dark mode and axe's best-practice rules. It found links told apart by color alone on the older support and privacy
  pages (now underlined in running text, `assets/site.css`) and no `<main>` on the Retold and Tellfolk pages (added).
  After those fixes, nothing is left. Page weight is 200-470 KB a page; the biggest single file is the Newsreader font (129 KB, cached after
  the first page).
- Findability (2026-11-22): `sitemap.xml` is written by `node _search/build-index.mjs` from the same page list as the
  search index (noindex and redirect pages left out, each at its canonical address), and `robots.txt` points to it.
  site-check fails when the sitemap is stale. Submitting it in Google Search Console is a separate step, not done here.
- First run 2026-11-21: 26 pages, all clear locally and live; the 12 support, privacy and terms pages and the 404
  page then got a one-sentence meta description, so the run has no notes either.

## Next

- Keep each app's privacy/support pages in step with the shipped binary: when an app version changes
  its data handling, this repo changes in the same release.
- Credentials wording sweep after Alabama licensure posts (tracked in dev-ops worklist, not here).
- Engineering page LIVE 2026-12-05 (`f2b1f65`, Perry's go): `/engineering/` names the hands-on projects by topic only
  (no methods, nothing offered for sale), grouped farm and garden / land and energy / around the home, plus a "Take part"
  invitation to support@martinapps.dev. Keep any new wording at that level. Linked from every redesigned page's header,
  phone menu and footer. Header scene: `engineering` in `assets/app-scenes.js` (the Builder knocks a waterwheel loose; the
  wheel keeps turning, with a pause button). The earlier case-study draft (site-search write-up) was dropped from the page.
- Tellfolk and Retold have support/privacy pages and /support/ rows, but no product page or app card. Add them when
  each one clears App Review (`assets/soon-tile.js` is the unused "coming soon" art if a row is wanted earlier).
- Legal pages gap check (2026-11-22) ran against a stand-in checklist: the reel transcript the IDEAS entry names is not
  on the laptop (probably on perrypc). Open items: Burn Wizard's and Scrollometer's privacy policies live off this
  domain (netlify, github.io); no terms page except BoardBound's; no accessibility statement. BoardBound's age wording
  now matches its terms (18+, Perry 2026-11-23). Burn Wizard is "children and adults" everywhere (Perry 2026-11-23).

## Harness

- **Command:** `node _test/harness.mjs` (Node 24, Chrome or Edge installed, no `npm install`). Flags: `--full` (all pages, about 3 minutes),
  `--with-worker` (fake-mail contact Worker, loopback, sends nothing), `--ref <git-ref>` (default `origin/main`), `--negative`.
- **What it does:** `git archive` of the ref into a new run folder, then on that copy only: `_search/harness.mjs` (search dialog in headless
  Chrome, includes "restore purchases -> BoardBound support FAQ"), `_test/site-check.mjs` on `/boardbound/support.html` at phone and desktop
  width, `node --test` on the four test files, `_search/score.mjs`. Servers use a free port. Children get an allowlisted environment and
  their TEMP set to the run folder.
- **Output:** `<os tmp>/martinapps-site-harness/<run-id>/result.json` (commit, per-scenario outcome, quoted passed line, score), PNGs in
  `shots/`, one log per step. Exit 0 pass, 1 a check failed, 2 could not tell. result.json is written on every exit path.
- **Reports truthfully:** a red check is exit 1. At 82f8ff6 the stale-index test in `_search/search.test.mjs` fails (its hand edit no longer
  changes the About page), so the harness exits 1 until that test is fixed in its own change.
- **Timeout:** `MARTINAPPS_HARNESS_TIMEOUT_MS` (default 300000 per step, 900000 for `--full`). On expiry the child tree and any browser using the
  run's profile folder are killed, exit 2, reason "timeout".
- **Negative run:** `--negative` plants wrong expected answers in the copy's `_search/queries.json`; expect exit 1 (score below the bar).
- **Does not cover:** `--live`, Worker deploy, Cloudflare, the deployed site, anything in `ai/`. It never opens or edits the live checkout.
