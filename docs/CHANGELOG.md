# Changelog — Yayandi.com

Newest first.

## 2027-01-01 — Article view counts

**Added**

- Articles: a public view count beside the reading time (ADR-026). It appears once the Upstash database is connected in Vercel.
- Privacy: an "Article views" section. The page no longer says the site has no analytics.

## 2026-12-31 — Justified articles

**Changed**

- Insights: article text and summaries are justified on all screen sizes, with hyphenation (ADR-025).

## 2026-12-29 — Reading experience for Insights

**Changed**

- Articles: larger text (20 px on laptops, 18 px on phones), left-aligned instead of justified, with clearer section headings (ADR-024).
- Articles: the title, summary, author and date stand beside a square or portrait cover; a landscape cover runs underneath. The photo is no longer cropped to a wide strip.
- Insights and Home: the newest article is shown large; the others follow as cards. The header photo on Insights is now optional in the CMS and has been removed.

**Added**

- Articles: a contents list that follows the reader and marks the current section (a tap-to-open list on phones), and a short note about the author.
- An article whose headings start at "Heading 3" is raised one level, so its sections appear in the contents list.

## 2026-12-27 — More engagements and an email field

**Added**

- Speaking: 27 engagements from 2023 to 2026, 16 with photographs from the owner's second folder and the rest from published sources (ADR-023).
- Contact: a required "Your email" field in the enquiry form. The address is added to the end of the prepared email.

**Changed**

- Speaking: engagements are grouped by year, with links to each year. A year opens with up to three large cards; the rest follow in compact rows.
- Speaking: the invitation to speak is now at the top of the page as well as the bottom.
- Speaking: a photo is now optional in the CMS.
- Footer and section links have a larger tap area on phones.

## 2026-12-27 — Yayandi's logo

**Added**

- The logo symbol in the header, footer, sharing card and media kit PDF.
- Browser-tab, iPhone and Android icons made from the logo, replacing the placeholder "Y" icon.
- The logo in the structured data search engines read.

**Removed**

- The name in the navigation bar and beside the footer logo, now that the logo is there, and its "Name on Small Phones" field in the CMS. Screen readers still hear the name.

## 2026-12-24 — Jobberman results

**Changed**

- My Work: the 70% women and 5% people with disabilities result no longer says "in 2026", as instructed by the owner. yandytech.org/jobberman reports those shares for 2026 only.

**Removed**

- My Work: the "68,533 people mobilised" result.

## 2026-12-24 — Enquiry form button

**Changed**

- The button on the Contact form now says "Send" (was "Open in my email app"). It still opens the visitor's email app.

## 2026-12-24 — The whole site can be edited in Pages CMS

**Added**

- Pages CMS forms for Home, About, My Work, Speaking & Engagements, Insights, Contact, Privacy and Site Settings. Articles work as before.
- Media folders in the CMS for site photos and the media kit PDF.
- Checks that stop a deployment, and keep the previous version online, when page content is incomplete or a photo is missing.

**Changed**

- Page text and photos moved from `lib/site.ts` to `content/site/*.json`. The pages themselves look and read the same.
- The media kit script takes the roles under the name from the current roles in About. The published PDF was not rebuilt.

## 2026-12-24 — Shorter hero and footer

**Changed**

- Jobberman figure on Home and My Work: 143,844 trained, 2025 to date (was 75,023, April–November 2026), as instructed by the owner.
- The footer is more compact: site links sit in two columns, with less spacing.

**Removed**

- Name line and the two founder roles from the home hero.
- RSS link from the footer. The feed itself still works at `/rss.xml`.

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
