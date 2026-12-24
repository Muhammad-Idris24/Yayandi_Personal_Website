# QA Checklist — Yayandi.com

Run this before every significant release. Tick only what you have actually checked.
The results of the first build are recorded in `docs/BUILD_STATE.md`.

## 1. Automated checks

Run `npm run check` (lint → type check → tests → production build). All four must pass.

- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm test`
- [ ] `npm run build` — no errors or warnings; drafts do not appear under `/insights/[slug]` in the route list

## 2. Public routes (run `npm start`, then visit each)

- [ ] `/` · `/about` · `/work` · `/insights` · `/contact` · `/privacy`
- [ ] `/insights/<a published slug>` renders
- [ ] `/insights/<a draft slug>` returns the not-found page
- [ ] `/anything-else` returns the custom not-found page
- [ ] `/about.html` and `/insights/<slug>.html` redirect to the extensionless address
- [ ] `/sitemap.xml`, `/robots.txt`, `/rss.xml` load

## 3. Content and CMS

- [ ] `.pages.yml` opens in Pages CMS without a configuration warning
- [ ] **Blog Posts** appears; every field in `docs/EDITOR_GUIDE.md` is shown
- [ ] Home Page, About, My Work, Speaking & Engagements, Insights Page, Contact, Privacy and Site Settings open with their current text and photos
- [ ] Saving a page after changing one word changes only that word in the commit on GitHub
- [ ] A new engagement saved without optional fields appears correctly on `/speaking`
- [ ] A new article starts with Draft on
- [ ] The Slug field rejects capitals and spaces
- [ ] An uploaded image lands in `public/uploads/` and its path starts with `/uploads/`
- [ ] A saved draft does not appear on the site, in `/sitemap.xml` or in `/rss.xml`
- [ ] Switching Draft off publishes the article after the deployment finishes
- [ ] Delete and rename are not offered in the CMS
- [ ] An article with no Featured Image looks right in the list and on its own page

## 4. SEO

- [ ] Each page has its own `<title>` and description (view source)
- [ ] Each page has one canonical link on `https://yayandi.com`
- [ ] A shared link shows the social image, title and description
- [ ] `/sitemap.xml` lists only public pages and published articles
- [ ] Structured data passes https://validator.schema.org for the home page and one article
- [ ] No preview or staging address is indexable

## 5. Layout on real devices

Check each page at these widths (browser developer tools → device toolbar), then on at least one
real phone:

- [ ] 320 px (small phone) · 375–430 px (phone) · 768–820 px (tablet) · 1024 px (small laptop) · 1440 px (desktop) · 1920 px (large desktop)
- [ ] No sideways scrolling at any width
- [ ] Phone in landscape: content clears the notch
- [ ] Text remains readable when the browser is zoomed to 200%
- [ ] Safari on iPhone, Chrome on Android, and one desktop browser

## 6. Accessibility

- [ ] Tab through each page: the first stop is "Skip to main content"; focus is always visible
- [ ] Mobile menu: opens with Enter/Space, Escape closes it and returns focus to the button
- [ ] One `<h1>` per page; headings do not skip levels
- [ ] Images have a description, or an empty one if decorative
- [ ] With "reduce motion" switched on in the operating system, the gold line does not animate
- [ ] Screen reader spot check (VoiceOver or NVDA) of the home page and one article

## 7. Performance

- [ ] Lighthouse (mobile) run on the deployed site for `/` and one article; record the scores in `docs/BUILD_STATE.md`
- [ ] The portrait and any cover images are compressed (see the editor guide for sizes)

## 8. Launch approval

See the launch approval checklist in `docs/DEVELOPER_HANDOFF.md`. Do not launch until every item
there is confirmed by Yayandi.
