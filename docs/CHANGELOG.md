# Changelog — Yayandi.com

Newest first.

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
