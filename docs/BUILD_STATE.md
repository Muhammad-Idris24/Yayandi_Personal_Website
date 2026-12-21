# Build State — Yayandi.com

## Project

- **Site:** https://yayandi.com — personal website of Mohammed Bayero Yayandi
- **Goal:** Premium multi-page executive site with an article section edited through Pages CMS
- **Stack:** Next.js 16.5 (App Router) · React 19 · TypeScript 6 (strict) · Tailwind CSS 4 · Vitest
- **Hosting target:** Vercel · **CMS:** Pages CMS + GitHub
- **Current phase:** Phases 0–6 complete locally. Waiting on owner actions (GitHub, Vercel, Pages CMS, content approval).
- **Last updated:** 2026-12-21

## Repository baseline (Phase 0, 2026-12-21)

- **Location inspected:** the `Yayandi_Personal_Website` folder on the owner's desktop.
- **Git:** the folder was **not a Git repository** — no `.git`, no branch, no remote.
- **Found:** a build kit (`README.md`, `docs/` templates and the build prompt), an earlier Python static-site prototype (`build.py`, `content.json`, `site/`), and an earlier content guide (`Website_Content.md`).
- **Not found:** any Next.js app, `package.json`, `.pages.yml`, Vercel configuration, portrait or project images.
- **Consequence:** there was no existing Pages CMS configuration to preserve, so one was written from the current documentation. If the GitHub repository already connected to Pages CMS has its own `.pages.yml`, compare the two before overwriting (see "Exact next actions").
- **Preserved:** the prototype and old content guide were moved to `legacy/`. The prototype's three essay drafts, their slugs, and its privacy notice were carried into the new site.

## Completed phases

- [x] Phase 0 — Repository discovery
- [x] Phase 1 — Architecture and design system
- [x] Phase 2 — Content model and Pages CMS configuration
- [x] Phase 3 — Public site
- [x] Phase 4 — SEO and technical foundations
- [x] Phase 5 — QA and hardening (local)
- [x] Phase 6 — Documentation and handoff

## Commands and results (run 2026-12-21, Linux, Node 22.23, npm 10.9)

| Command                  | Result | Notes                                          |
| ------------------------ | ------ | ---------------------------------------------- |
| `npm install`            | Passed | 0 vulnerabilities reported by `npm audit`      |
| `npm run lint`           | Passed | No errors or warnings                          |
| `npm run typecheck`      | Passed | Strict mode, `noUncheckedIndexedAccess`        |
| `npm test`               | Passed | 27 tests in 2 files                            |
| `npm run build`          | Passed | No warnings; every route prerendered as static |
| `npx prettier --check .` | Passed |                                                |

The commands were run in a Linux build environment, not on the owner's Windows computer. Run
`npm install` and `npm run check` once on the machine that will push to GitHub.

## Verified by hand against the production build (`npm start`)

- All six pages return 200 with a unique title, description and canonical URL, and exactly one `<h1>`.
- With the three essays as drafts: `/insights` shows the empty state; `/insights/beyond-the-certificate` returns 404; `sitemap.xml` lists six pages and no articles; `rss.xml` has no items; the draft titles appear nowhere in the HTML.
- With the three essays temporarily published (then reverted): list, category filter, search, "no results" state, article page, table of contents, tags, share links, related reading, cover image and a missing-cover case all rendered correctly.
- `/about.html` and `/insights/<slug>.html` answer 308 to the extensionless URL. An unknown article and a path-traversal attempt both return the custom 404 with `noindex`.
- Security headers present. The social image route returns a 1200 × 630 PNG.
- **Layouts:** full-page screenshots of every page at 320, 375, 820, 1440 and 1920 px wide in headless Chrome. No horizontal overflow at any size and no console errors.
- **Mobile menu:** opens with correct `aria-expanded`, moves focus to the first link, Escape closes it and returns focus to the button, choosing a link closes it.
- **Keyboard:** tab order starts at "Skip to main content" and follows the visual order.
- **Contrast (calculated):** body text 14.4:1; grey secondary text 4.6:1 on Ivory and 5.0:1 on White; Forest Green links 6.1:1 on Ivory; white on Forest Green buttons 6.7:1; Muted Gold on Deep Ash 5.4:1. All meet WCAG AA. Muted Gold on Ivory is 2.4:1, so gold is used for text only on dark backgrounds.

## Update, 2026-12-21 evening

- Portrait hero, reduced type sizes, sharing card, sitewide structured data and the Muryanmu link were added (see CHANGELOG).
- `npm run check` passed again afterwards. Every page was re-screenshotted at 320, 375, 820, 1440 and 1920 px with no overflow.
- Checked in the built HTML of all six pages: `og:title`, `og:description`, `og:url`, `og:image` (with width, height and alt), `twitter:card=summary_large_image`, `twitter:image`, one canonical link, a meta description, and exactly one Person record.
- **Not verified:** how the card actually renders in LinkedIn, WhatsApp and X. That needs the live domain; use LinkedIn Post Inspector after deployment.

## Update, 2026-12-21 night

- Photographs placed on all main pages, spacing tightened, text justified, footer separated, speaking topics removed from Contact (see CHANGELOG and ADR-015/016).
- `npm run check` passed afterwards; all pages re-screenshotted at phone, tablet and desktop widths with no overflow.
- The owner has initialised Git and pushed to GitHub (`Muhammad-Idris24/Yayandi_Personal_Website`); these changes are uncommitted in the working folder.

## Not verified

- Deployment on Vercel, the custom domain and DNS.
- `.pages.yml` in the live Pages CMS interface (fields, defaults, upload path, hidden Author field, empty Updated Date default).
- Real phones and Safari; checks were in headless desktop Chrome at phone and tablet sizes.
- Screen-reader testing.
- Lighthouse / Core Web Vitals — not measured.
- JSON-LD in an external validator (it was reviewed by hand only).
- Whether the ten external project links and the LinkedIn URL currently work.

## Known issues / limitations

- A portrait is in place; no logos or project imagery were supplied.
- All three essays are drafts, so Insights currently shows its "being prepared" state.
- Drafts have no public preview link.
- Inline article images are not run through the image optimiser (cover images are).
- The copyright year is set when the site is built, so it updates on the first deployment of each year.

## Decisions awaiting human confirmation

See the launch approval checklist in `docs/DEVELOPER_HANDOFF.md` (section 7).

## Exact next actions, in order

1. On the owner's computer: `npm install`, then `npm run check`.
2. Put this project into the GitHub repository that Pages CMS is connected to. If that repository already has a `.pages.yml`, compare it with this one first and keep any media or settings choices already in use.
3. Import the repository into Vercel and confirm the first deployment (handoff, section 6).
4. Open Pages CMS, confirm Blog Posts and its fields appear, and run the CMS section of `docs/QA_CHECKLIST.md`.
5. Yayandi reviews the site copy and the three essays (handoff, section 7).
6. Confirm with Yayandi that the portrait may be published.
7. Connect `yayandi.com` in Vercel and verify DNS.
8. Invite Yayandi to Pages CMS and walk through `docs/EDITOR_GUIDE.md` together once.
9. Run Lighthouse on the live site and record the scores here.

## For the next agent or developer

Read `README.md`, this file, `docs/DECISIONS.md`, `docs/CHANGELOG.md` and
`docs/DEVELOPER_HANDOFF.md`, check `git status`, then continue from "Exact next actions". Do not
restart or overwrite completed work.
