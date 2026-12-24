# Changelog — Yayandi.com

Newest first.

## 2026-12-24 — New hero photograph

**Changed**

- The home hero uses a different photograph from the same park-bench set, chosen by the owner.

## 2026-12-24 — Changes from Yayandi's site audit

**Added**

- Speaking & Engagements page (`/speaking`), with five engagements and an "Invite me to speak" link that opens the enquiry form with Speaking selected.
- Home: "Leadership in action" figures and "Selected professional affiliations and engagements".
- About: "My journey and philosophy", "Education and professional development", and a downloadable media kit (PDF) and headshot.
- Work: Jobberman impact case study (challenge, contribution, results).
- Contact: enquiry form with five categories. It opens the visitor's own email app.
- `www.yayandi.com` now redirects to `yayandi.com`.

**Changed**

- Home headline, introduction, page title and description; the main button is now "Explore my work".
- Typography: Manrope, Inter and Source Serif 4 replace Open Sans. Body text is 16 px at most.
- Menu: "Work" is now "My Work". The full menu appears from 1024 px instead of 768 px, to fit six items.
- The three event photographs on Work moved to Speaking & Engagements.

## 2026-12-21 — Photography, tighter layout, footer separation

**Added**

- Twelve photographs from the owner's photo folder, each used on exactly one page: the park-bench photo in the home hero; three engagement photos on Home; the formal headshot, the Youth Spotlight Award plaque and a second headshot on About; three event photos on Work; one each in the Insights and Contact page headers.

**Changed**

- The collaboration band above the footer is now Forest Green, and the footer has a Muted Gold top rule, so the footer reads as a separate block on every page.
- Spacing between and inside sections reduced by roughly a third across the site.
- Running text (biography, descriptions, article body) is justified, with automatic hyphenation.
- The home hero now uses the park-bench photo; the formal headshot moved to the About page.

**Removed**

- "Suggested speaking topics" from the Contact page, at the owner's request.

## 2026-12-21 — Portrait, sharing card and type sizes

**Added**

- Yayandi's headshot in the home hero (diagonal-edge panel on desktop, full-width below the text on phones and tablets) and on the About page.
- A 1200 × 630 social sharing card with portrait, name, roles and a short introduction, used by every page for LinkedIn, WhatsApp, Facebook and X.
- ProfilePage structured data on About; Person and WebSite structured data on every page.

**Changed**

- Heading and text sizes reduced across the site (body 16 px; largest heading 52 px, previously 84 px).
- Muryanmu now links to https://muryanmu.org/.

**Changed (later the same day)**

- The navigation bar now stays at the top of the screen while scrolling, on all screen sizes.

**Fixed**

- Inner pages were missing the sharing image; only the home page had one.

## 2026-12-21 — First complete build

**Added**

- Multi-page Next.js 16 site: Home, About, Work, Insights, individual article pages, Contact, Privacy and a custom not-found page.
- Brand design system (palette, self-hosted Open Sans used for all text, fluid type scale, layout primitives) and reusable components.
- Responsive layouts checked from 320 px phones to 1920 px desktops, with safe-area support for notched phones.
- Accessible navigation: skip link, keyboard-operable mobile menu with correct expanded state, visible focus styles, reduced-motion support.
- Article system: Markdown with front matter, validation with clear errors, draft filtering, safe rendering, table of contents, related reading, category filter and search.
- Pages CMS configuration (`.pages.yml`) for the Blog Posts collection and image uploads.
- SEO: per-page titles, descriptions and canonical URLs, Open Graph/Twitter cards, generated social image, sitemap, robots file, RSS feed, JSON-LD (Person, WebSite, BlogPosting, BreadcrumbList).
- Security headers and permanent redirects from old `.html` addresses.
- 27 automated tests covering draft rules, validation, Markdown safety, CMS configuration and site data.
- Full documentation set in `docs/`.

**Changed**

- Site copy updated to the current content guide: Navis Green Ltd added throughout, second email address added, seventh speaking topic added.
- The earlier Python static-site prototype and content guide moved to `legacy/` for reference.
- The three proposed launch essays converted to Markdown and kept as drafts pending approval.

**Verified (local)**

- Lint, type check, tests and production build pass. Details in `docs/BUILD_STATE.md`.

**Not verified / outstanding**

- Vercel deployment, custom domain and DNS.
- `.pages.yml` in the live Pages CMS interface, image upload, and the editor invitation.
- Lighthouse/Core Web Vitals scores (not measured).
- Content approvals listed in `docs/DEVELOPER_HANDOFF.md`.
