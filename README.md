# yayandi.com

Personal website of **Mohammed Bayero Yayandi** — a multi-page executive site (Home, About, Work,
Speaking & Engagements, Insights, Contact) whose pages and articles he edits himself through Pages CMS.

- **Framework:** Next.js 16 (App Router), React 19, TypeScript (strict), Tailwind CSS 4
- **Hosting:** Vercel (static pages; Upstash Redis, connected in Vercel, holds article view counts)
- **Content:** articles in `content/posts/` (Markdown) and page content in `content/site/` (JSON), edited with [Pages CMS](https://pagescms.org) and stored in Git
- **Domain:** https://yayandi.com

## Requirements

Node.js 20.9 or newer (22 recommended; see `.nvmrc`) and npm.

## Commands

| Command             | What it does                                     |
| ------------------- | ------------------------------------------------ |
| `npm install`       | Install dependencies                             |
| `npm run dev`       | Local development at http://localhost:3000       |
| `npm run lint`      | ESLint                                           |
| `npm run typecheck` | TypeScript check                                 |
| `npm test`          | Content, CMS-config and site-data tests (Vitest) |
| `npm run build`     | Production build                                 |
| `npm start`         | Serve the production build locally               |
| `npm run check`     | Lint + typecheck + tests + build, in that order  |
| `npm run format`    | Format code with Prettier                        |

## Where things live

```text
app/                  Pages and routes (layout, home, about, work, insights, contact, privacy,
                      sitemap, robots, RSS feed, social image, not-found)
components/           layout/ (header, footer, navigation) · sections/ · insights/ · ui/
lib/site.ts           Technical constants and article categories
lib/content/          Page content validation (site.ts, schema.ts), article loading, validation, draft filtering, safe Markdown rendering
lib/seo/              Metadata helpers, JSON-LD structured data, RSS
content/site/         Text and photos of every page (JSON) — edited through Pages CMS
content/posts/        Articles (Markdown + YAML front matter) — edited through Pages CMS
public/uploads/       Article images uploaded through Pages CMS
public/images/        Site photos and the sharing card — edited through Pages CMS
public/brand/         Logo and app icons (built by scripts/logo/build.mjs)
scripts/social-card/  Design source and instructions for the sharing card
.pages.yml            Pages CMS configuration
tests/                Automated tests and clearly marked test fixtures
docs/                 Decisions, build state, handoff, editor guide, QA checklist
legacy/               The earlier static-site prototype and content guide, kept for reference only
```

## Articles and publishing

Each article is one file in `content/posts/`, named after its slug. An article is public **only**
when its front matter says `draft: false`. Drafts (and files with no `draft` field) are left out of
every page, the sitemap and the RSS feed, and their addresses return "not found".

Article addresses are `https://yayandi.com/insights/<slug>`. Old `.html` addresses redirect there.

The day-to-day workflow for the editor is in [`docs/EDITOR_GUIDE.md`](docs/EDITOR_GUIDE.md).

## Changing site copy

Edit the page in Pages CMS, or its file in `content/site/`. If the portrait, name or roles change,
also regenerate the sharing card (see `scripts/social-card/README.md`) and the media kit
(`scripts/media-kit/build.mjs`).

## Deployment

Import the GitHub repository into Vercel; the defaults for Next.js work without changes. Full
steps, the domain/DNS checklist and the launch approval list are in
[`docs/DEVELOPER_HANDOFF.md`](docs/DEVELOPER_HANDOFF.md).

## More documentation

- [`docs/DEVELOPER_HANDOFF.md`](docs/DEVELOPER_HANDOFF.md) — setup, owner actions, launch approvals, troubleshooting
- [`docs/EDITOR_GUIDE.md`](docs/EDITOR_GUIDE.md) — publishing guide for Yayandi
- [`docs/DECISIONS.md`](docs/DECISIONS.md) — architecture and product decisions
- [`docs/BUILD_STATE.md`](docs/BUILD_STATE.md) — current status and next actions
- [`docs/QA_CHECKLIST.md`](docs/QA_CHECKLIST.md) — repeatable verification checklist
- [`docs/CHANGELOG.md`](docs/CHANGELOG.md) — change history
- [`docs/BUILD_PROMPT.md`](docs/BUILD_PROMPT.md) — the original build specification
