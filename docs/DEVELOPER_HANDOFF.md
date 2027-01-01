# Developer Handoff — Yayandi.com

Status on 2026-12-21: the website is built and passes all local checks. Nothing has been pushed,
deployed, connected or invited — those steps need the account owner.

## 1. What was built

A multi-page personal website for Mohammed Bayero Yayandi:

| Page     | Address            | Contents                                                                                                                              |
| -------- | ------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Home     | `/`                | Opening statement, areas of work, five featured initiatives, latest insights, collaboration invitation                                |
| About    | `/about`           | Biography, experience timeline, recognition and fellowships, copy-ready biographies for organisers                                    |
| Work     | `/work`            | Ten selected initiatives in three groups: organisations founded, programmes and initiatives, partnerships through YandyTech Community |
| Speaking | `/speaking`        | Engagements with date, host, role and topic; facilitation, fellowships, invitation to speak                                           |
| Insights | `/insights`        | Published articles with category filter and search, or an honest empty state                                                          |
| Article  | `/insights/<slug>` | Article with contents list, tags, share links and related reading                                                                     |
| Contact  | `/contact`         | Two email addresses, LinkedIn, enquiry form, collaboration areas                                                                      |
| Privacy  | `/privacy`         | Short, accurate notice (linked from the footer only)                                                                                  |

Also: custom not-found page, `sitemap.xml`, `robots.txt`, `rss.xml`, generated social image,
structured data, security headers and redirects from `.html` addresses.

## 2. Stack

- Next.js 16.5 App Router, React 19, TypeScript 6 (strict), Tailwind CSS 4
- Markdown: `gray-matter`, `unified`, `remark-parse`, `remark-gfm`, `remark-rehype`, `rehype-sanitize`, `rehype-slug`, `rehype-stringify`; `image-size` for image dimensions
- Tests: Vitest · Lint: ESLint 9 with `eslint-config-next` · Format: Prettier
- Fonts: Manrope, Inter and Source Serif 4 through `next/font/google` (downloaded at build, served from this site)
- Package manager: npm (`package-lock.json` committed) · Node 20.9+ (22 recommended)
- Article view counts: Upstash Redis, through `app/api/views/[slug]` (ADR-026). Uses `KV_REST_API_URL` and `KV_REST_API_TOKEN`; without them the site works and shows no counts
- No authentication or visitor analytics

## 3. Repository structure

See the tree in `README.md`. Differences from the structure suggested in the build prompt:

- `content/site/*.json` holds the text and photos of every page, one file per page; `lib/content/site.ts` validates it. `lib/site.ts` holds only technical constants and the article categories.
- `lib/content/format.ts` holds browser-safe helpers, separate from the file-reading code.
- `app/privacy/`, `app/rss.xml/`, `app/manifest.ts` and `app/icon.svg` were added; `scripts/social-card/` holds the design source of the sharing card.
- `legacy/` holds the earlier prototype. It is excluded from linting, type checking and the build, and can be deleted once nobody needs it.

## 4. Local development

```bash
npm install        # once
npm run dev        # http://localhost:3000
npm run check      # lint + typecheck + tests + production build
npm start          # serve the production build
```

## 5. Content management

- **Pages:** `content/site/<page>.json`, one form each in `.pages.yml`. **Images:** `public/images/` · **Media kit PDF:** `public/downloads/`
- **Adding a page field:** add it to the JSON file, to the reader in `lib/content/site.ts` and to `.pages.yml`. A test fails if the last two differ, because a CMS save drops any field that `.pages.yml` does not list.
- **Invalid page content** fails the build with a message such as `Invalid page content — Home → hero → intro: this field is required`. The live site is unaffected.

- **Articles:** `content/posts/<slug>.md` · **Images:** `public/uploads/` (served at `/uploads/...`)
- **CMS collection:** `posts`, labelled "Blog Posts", defined in `.pages.yml`
- **Front matter:**

```yaml
---
title: "Article title" # required
slug: "stable-short-hyphenated-slug" # required; lowercase letters, numbers, hyphens
date: "2026-12-21" # required; YYYY-MM-DD
updated: "" # optional; shown only if later than date
excerpt: "One or two sentences." # required
cover: "/uploads/cover-image.webp" # optional; must be under /uploads/ or /images/
cover_alt: "Description of the image" # optional
category: "Technology & Innovation" # required
tags: # optional
  - "Responsible AI"
draft: true # public only when false
seo_title: "" # optional; falls back to title
seo_description: "" # optional; falls back to excerpt
author: "Mohammed Bayero Yayandi" # optional; this is the fallback
---
```

- **Draft behaviour:** anything other than `draft: false` is hidden from lists, routes, sitemap and RSS, and its URL returns 404. An invalid draft is skipped with a build warning.
- **Published behaviour:** appears after the next deployment. Invalid metadata on a published article fails the build with a message naming the file and field — the previous version of the site stays live.
- **URL convention:** `/insights/<slug>`, no extension. `.html` variants redirect.
- **Categories:** defined in two places that must match — `categories` in `lib/site.ts` and the `category` field in `.pages.yml`. A test fails if they drift. Add "Community Resilience" to both when the first such article is ready.
- **Changing a published slug:** add a redirect in `next.config.ts` (there is a commented example), then change the slug.
- **Upload behaviour:** configured as safe filenames, images only, 2 MB limit. **Not yet verified in the live CMS.**

### Pages CMS setup

1. Sign in at https://app.pagescms.org with the GitHub account that owns the repository and open the repository.
2. Confirm **Blog Posts**, the seven pages and **Site Settings** appear in the sidebar, and that the three draft essays are listed. Open one page, change a word, save, and check the commit on GitHub changes only that word.
3. Open **Write a New Article** and check every field against `docs/EDITOR_GUIDE.md`.
4. Upload a test image; confirm it is committed to `public/uploads/` and the saved path starts with `/uploads/`.
5. Check two details that could not be tested without the live CMS: that **Updated Date** starts empty, and that the hidden **Author** field does not block saving. Neither affects the public site — the renderer ignores an Updated Date that is not later than the publication date and falls back to the site author — but if either is awkward for the editor, adjust that field in `.pages.yml`.
6. Invite Yayandi as a collaborator by email (Pages CMS → the project's collaborators page).

**Permissions:** collaborators can edit only what `.pages.yml` exposes — here, the articles, the page content, and the uploads, images and downloads folders. Finer per-collection roles are a paid (Pro) feature of hosted Pages CMS and are not needed for this setup. Delete and rename are switched off in the configuration; this applies to everyone using the CMS.

**Preview:** Pages CMS can work on a non-production branch, and Vercel builds a preview for each branch. That workflow was not set up or tested. If previews of unpublished articles become important, the simplest route is a `preview` branch selected in Pages CMS and merged into the production branch when ready.

## 6. Vercel deployment

1. Push the project to GitHub (default branch `main`).
2. In Vercel: **Add New → Project → Import** the repository.
3. Accept the detected settings: Framework Preset **Next.js**, Root Directory `./`, default build and output settings. No environment variables are needed for the first deployment.
4. Deploy. Check the build log shows the six pages plus one line per published article.
5. **Settings → Domains:** add `yayandi.com` and `www.yayandi.com`. Vercel shows the exact DNS records to create at the domain registrar; use the values it displays rather than values copied from elsewhere. Set `yayandi.com` as the primary domain so `www` redirects to it.
6. Wait for Vercel to show the domain as valid and the certificate as issued, then open https://yayandi.com.

**Article view counts:** install Upstash Redis from the Vercel Marketplace (https://vercel.com/integrations/upstash), create a database on the free plan, connect it to this project, then redeploy. The integration adds the two variables named in section 2. Views are stored under `views:production:<slug>`; changing an article's slug starts its count again.

Every push to `main` — including every save in Pages CMS — triggers a production deployment. Pushes to other branches create preview deployments. Vercel's preview addresses carry a `noindex` header by default.

Recommended in GitHub: protect `main` against force-pushes and deletion. Do not require pull requests on `main` unless the CMS is moved to a branch workflow, because Pages CMS commits directly to the branch it is working on.

## 7. Owner actions and launch approval checklist

Nothing below has been independently verified. Each item needs Yayandi's confirmation.

**From the 2026-12-24 audit**

- [ ] Update yandytech.org/jobberman to show the 143,844 total (2025 to date) that this site now uses; it lists 75,023 trained in 2026 and 68,533 mobilised in 2025.
- [ ] "18 northern states": confirm, then switch on **Show on the Website** for it in the CMS (Home Page → Impact Figures).
- [ ] "My journey and philosophy" wording on About.
- [ ] Engagement details on `/speaking`; exact dates for COY21 and the Community Fest; the two events matched by date and place in ADR-023.
- [ ] Set up a mailbox for hello@yayandi.com (the domain has no working mail service), then add it first in Site Settings → Email Addresses in the CMS.
- [ ] Results and lessons learned for further case studies; lessons for Jobberman.
- [ ] Links for awards; a full CV; testimonials.
- [ ] After changing biographies, roles or experience, rebuild the media kit (`scripts/media-kit/build.mjs`).

- [ ] The white-and-gold version of the logo used on dark backgrounds (ADR-022).

**Facts and wording**

- [ ] First-person copy on Home and About approved.
- [ ] **Education (time-sensitive):** "currently pursuing a Bachelor of Science in Computer Science at Ahmadu Bello University, Zaria, through its Distance Learning Centre", and the HND from Kaduna Polytechnic. Appears on About and in the short biography.
- [ ] Every role, organisation and date in the experience timeline — especially "Independent Consultant, IREGS World (2026)" and the two roles marked "Current role".
- [ ] Recognition wording and years; that the three fellowships are correctly named. No dates were added where none were supplied.
- [ ] Both email addresses and the LinkedIn URL. Confirm he is content for the Gmail address to be public.
- [ ] All ten project links open the intended pages (Muryanmu now points to https://muryanmu.org/, as confirmed by the owner on 2026-12-21).

**Wording written for the layout** (not in the content guide; short and factual, but please approve)

- [ ] Work page grouping and headings: "Organisations I founded", "Programmes and initiatives", "Partnerships through YandyTech Community", and their one-line introductions. In particular, confirm SolutionLab and YE-CAN sit correctly under "Programmes and initiatives … connected to my work".
- [ ] One-line summaries of the five featured initiatives on the home page (condensed from the Work descriptions).
- [ ] Page introductions on About, Work and Privacy; the "Start a conversation" button; the Insights empty-state message; the not-found page.
- [ ] Structured data describes him as Nigerian, with both job titles and both organisations.

**Articles**

- [ ] Each of the three essays read and approved, real publication date set, suggested tags reviewed, Draft switched off.

**Images**

- [ ] The portrait now on the home page, About page and sharing card (`public/images/portrait.jpg`) is approved by Yayandi, with the right to publish it.
- [ ] The wording on the sharing card: "Development practitioner & ecosystem builder", both roles, and "Building technology ecosystems that expand opportunity across Nigeria and beyond."
- [ ] The twelve photographs now on the site (listed in `content/site/`) are approved for publication, including those that show other people.
- [ ] The photo captions are correct: "Speaking at the Just Transition Pavilion, COP31, Antalya", "Contributing to a roundtable discussion", "At COP31 in Antalya, Türkiye", "On stage at the YandyTech Community Fest", "At the Civic Tech Lab convening in Nairobi, Kenya", "At COY21, the 21st Conference of Children and Youth on Climate Change". They were written from the signs and banners visible in each photo.
- [ ] No organisation logos are used.
- [ ] Optional: a redacted public CV, if one is to be offered. None is linked at present.

**Accounts**

- [ ] Project pushed to GitHub and imported into Vercel; first deployment checked.
- [ ] Pages CMS shows Blog Posts, the pages and Site Settings; upload tested.
- [ ] `yayandi.com` connected and DNS verified.
- [ ] Yayandi invited to Pages CMS with his preferred email; sign-in and one test save completed.

**Future additions need a fresh review:** testimonials, impact figures, case studies, analytics, a contact form or a newsletter. The privacy page must be updated in the same change as any of the last three.

## 8. QA evidence

Recorded in `docs/BUILD_STATE.md`: command results, the manual checks performed, and a plain list
of what was not verified. `docs/QA_CHECKLIST.md` is the repeatable version.

## 9. Known limitations

- The sharing card is a fixed image; regenerate it from `scripts/social-card/` if the name, roles or portrait change.
- Drafts cannot be previewed on a public address.
- Per-collection editor permissions are not available without Pages CMS Pro.
- The CMS rich-text editor's handling of image descriptions was not tested; cover images have their own description field.
- Inline article images are served as uploaded, so they should be compressed first.
- Markdown only: no MDX components, embeds or raw HTML.
- Lighthouse scores have not been measured.

## 10. Troubleshooting

| Symptom                                                         | Likely cause and fix                                                                                                                                                  |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Vercel build fails with `Invalid article "x.md" — field "date"` | A published article has invalid front matter. Fix that field in the CMS or GitHub; the message names it. The live site is unaffected until a build succeeds.          |
| Vercel build fails with `Invalid page content — …`              | A page form has an empty required field, a bad link or a missing photo. The message names the page and field. Fix it in the CMS or revert the last commit.            |
| Build log says `Skipping draft with a problem`                  | Informational. A draft is incomplete; it stays hidden.                                                                                                                |
| Published article does not appear                               | Check `draft: false` (exactly), that the deployment finished, and that the slug is unique.                                                                            |
| Build log says a cover or inline image "was not found"          | The path does not match a file in `public/uploads/`. Re-upload through the CMS. The article still renders without it.                                                 |
| "Module not found: Can't resolve 'fs'" during build             | A Client Component imported from `lib/content/posts.ts` or `lib/content/site.ts`. Import shared helpers from `lib/content/format.ts`, and pass page content as props. |
| Unstyled page while testing locally                             | `npm run build` was run while `npm start` was still serving the old build. Stop the server, rebuild, start again.                                                     |
| Category test fails                                             | `lib/site.ts` and `.pages.yml` list different categories. Make them match.                                                                                            |

## 11. Final acceptance

- [x] Production build passes (local).
- [x] All public routes work (local).
- [x] Drafts are not publicly exposed (tested: list, route, sitemap, RSS).
- [x] SEO metadata, sitemap and robots checked (local).
- [x] Phone, tablet and desktop layouts reviewed in headless Chrome.
- [x] Keyboard navigation, focus, contrast and reduced motion checked.
- [ ] Real-device and screen-reader checks.
- [ ] Pages CMS editing tested in the live CMS.
- [ ] Vercel production deployment verified.
- [ ] Domain and DNS verified.
- [ ] Content approved by Yayandi.
