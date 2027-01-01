# Architecture & Product Decisions — Yayandi.com

Record changes here. Do not silently reverse accepted decisions.

## ADR-001 — Next.js App Router

- **Date:** 2026-12-21
- **Status:** Accepted
- **Context:** New executive personal website with static editorial content, article routes and modern metadata needs.
- **Decision:** Next.js 16 App Router with strict TypeScript and Tailwind CSS 4.
- **Rationale:** Both routers can be SEO-friendly. App Router is the current Next.js architecture, uses Server Components by default and provides the Metadata API.
- **Consequences:** Every public page is statically generated. Only four small Client Components exist (desktop nav highlight, mobile menu, Insights filter, copy-biography button). App Router is not claimed to rank better.

## ADR-002 — Vercel hosting

- **Date:** 2026-12-21
- **Status:** Accepted
- **Decision:** Deploy on Vercel from GitHub with the default Next.js preset and no environment variables.
- **Rationale:** Native Next.js support and automatic production/preview deployments.
- **Consequences:** Deployment, domain and DNS are owner actions and are **not verified** by this build (see DEVELOPER_HANDOFF).

## ADR-003 — Pages CMS + GitHub Markdown

- **Date:** 2026-12-21
- **Status:** Accepted
- **Context:** The project folder supplied for this build was not a Git repository and contained no `.pages.yml`, so there was no existing CMS configuration to preserve.
- **Decision:** Pages CMS is the editing interface; Markdown files in `content/posts/` are the source of truth. A new `.pages.yml` was written against the Pages CMS documentation as published on 2026-12-21.
- **Rationale:** A non-technical editor can publish without a database-backed CMS.
- **Consequences:** The site renders from committed files and does not depend on Pages CMS being available. The configuration is syntax-checked and covered by tests, but has **not been opened in the live CMS**; that check is an owner action.

## ADR-004 — Draft and publish semantics

- **Date:** 2026-12-21
- **Status:** Accepted
- **Decision:** An article is public only when its front matter contains `draft: false`. A missing or empty `draft` is treated as draft. Drafts are excluded from listings, static routes, related articles, the sitemap and RSS; their URLs return 404.
- **Rationale:** Every CMS save is a Git commit that can trigger a production deployment, so the renderer must do the filtering.
- **Consequences:** A published article with invalid metadata fails the build with a message naming the file and field. An invalid _draft_ is skipped with a warning, so unfinished work can never break the live site. The simple production-branch model is kept; no preview route was added. Publication dates are display dates only — a future-dated article with `draft: false` is public immediately.

## ADR-005 — Stable slugs and extensionless canonical URLs

- **Date:** 2026-12-21
- **Status:** Accepted (refines the earlier ".html where practical" note)
- **Context:** The editorial guide suggested `/insights/slug.html`. In Next.js that means a dynamic segment containing a dot, which is unusual for static output and easy to get subtly wrong with hosting rewrites.
- **Decision:** The canonical article URL is `/insights/<slug>` with no extension. `/insights/<slug>.html` and the old `/about.html`-style addresses permanently redirect (308) to the extensionless URL.
- **Rationale:** One indexable URL per page, standard Next.js behaviour, and any link written in the old style still works.
- **Consequences:** The slug is stored in front matter and never derived from the title. The CMS creates the file as `<slug>.md` and has rename switched off. To change a published slug, add a redirect in `next.config.ts`.

## ADR-006 — Personal brand visual system

- **Date:** 2026-12-21
- **Status:** Accepted
- **Decision:** Deep Ash `#252A2D`, Warm Ivory `#F6F4EF`, Forest Green `#2E6653`, Muted Gold `#B99A5B`, Near Black `#202326`, Grey `#6B7073`, White `#FFFFFF`, defined once in `app/globals.css`. Typography: Open Sans for all text (headings, body, interface and articles), as requested by the site owner on 2026-12-21, self-hosted as a variable font under the SIL Open Font License.
- **Rationale:** One highly legible family keeps the site consistent across devices; hierarchy comes from size, weight (600 for headings, 400 for text) and spacing rather than a second typeface. Sizes were reduced on 2026-12-21 at the owner's request: body text is 16 px and the largest heading tops out at 52 px. An earlier serif/grotesque pairing was replaced at the owner's request.
- **Consequences:** Roughly 60% light / 40% dark: header, home hero, recognition, contact panel, call-to-action and footer are Deep Ash; everything else alternates Ivory and White. Muted Gold is used for text only on dark backgrounds because it lacks contrast on Ivory. Derived shades exist only for hover states, hairlines and secondary text on dark.

## ADR-007 — No database, custom auth, analytics or forms

- **Date:** 2026-12-21
- **Status:** Accepted, except that ADR-026 adds a database for article view counts
- **Decision:** No database, accounts, analytics, tracking, newsletter, cookie banner, third-party embeds or contact-form backend.
- **Consequences:** Contact is by `mailto:` and LinkedIn links. Fonts are self-hosted, so no visitor data goes to a font service. The short `/privacy` page from the earlier prototype was kept and updated; it must be revised if any integration is added.

## ADR-008 — Source-backed content and approval

- **Date:** 2026-12-21
- **Status:** Accepted
- **Decision:** All copy comes from Section 5 of `docs/BUILD_PROMPT.md` and lives in `lib/site.ts`. Nothing was added: no metrics, testimonials, logos, dates or quotations.
- **Consequences:** Short connecting phrases written for the layout (section headings, one-line home summaries of five initiatives, page introductions, the grouping of the Work page) are listed in DEVELOPER_HANDOFF for approval. Time-sensitive facts are flagged there too.

## ADR-009 — Reference image usage

- **Date:** 2026-12-21
- **Status:** Accepted
- **Decision:** The supplied portfolio image informed scale and confidence only: a dark, large-type opening and one hand-drawn line. Its teal/neon palette, testimonial block and project mock-ups were not used.
- **Consequences:** The hand-drawn line appears twice (home hero and the call-to-action), in Muted Gold, and draws itself once on load; it is static when reduced motion is requested.

## ADR-010 — Portrait-led hero

- **Date:** 2026-12-21
- **Status:** Accepted (updated the same day when the owner supplied a headshot)
- **Context:** The first build had no portrait and used a text-only hero. The owner then supplied Yayandi's headshot and a reference layout.
- **Decision:** `site.portrait` in `lib/site.ts` points to `public/images/portrait.jpg` (1717 × 2576, the full size of the file received, saved at JPEG quality 92 and served at quality 90). Only whole-image corrections were applied: a slight neutralising of the blue cast, a small exposure and contrast lift, and light sharpening. No retouching, relighting, background change or AI upscaling was done, so no feature of the subject is altered. On desktop the home hero is Deep Ash text at the left with the portrait filling the right behind a diagonal edge; on phones and tablets the portrait follows the text, full width. The About page shows the same photo beside the biography.
- **Consequences:** Setting `site.portrait` to `null` restores the text-only layout. The crop is controlled by `position`. Permission to publish the photo should be confirmed with Yayandi.

## ADR-011 — The three launch essays stay as drafts

- **Date:** 2026-12-21
- **Status:** Accepted
- **Context:** The earlier content guide contained three proposed first-person essays marked "approve wording and add actual publication dates before going live".
- **Decision:** They were converted to `content/posts/*.md` unchanged, with their existing slugs, `draft: true`, and a holding date of 2026-12-21.
- **Consequences:** Insights shows a genuine "being prepared" state until Yayandi approves each essay, sets its date and switches Draft off. The tags on these three files were added as suggestions and should be reviewed with the text.

## ADR-012 — Safe Markdown pipeline and local images only

- **Date:** 2026-12-21
- **Status:** Accepted
- **Decision:** `unified` + `remark-parse` + `remark-gfm` + `remark-rehype` (raw HTML dropped) + `rehype-sanitize` + `rehype-slug`. Cover and inline images must be files under `/uploads/` or `/images/`; remote, missing or path-traversal images are removed and a warning is logged.
- **Rationale:** Editorial content can never inject scripts, and the site never loads images from arbitrary hosts.
- **Consequences:** MDX components are not supported. Inline article images are plain `<img>` elements with real width/height and lazy loading (not `next/image`), so they should be compressed before upload. Cover images use `next/image`.

## ADR-013 — CMS delete and rename switched off

- **Date:** 2026-12-21
- **Status:** Accepted
- **Decision:** `operations: { rename: false, delete: false }` on the Blog Posts collection.
- **Rationale:** Protects published URLs from accidents. Pages CMS documents this as an interface restriction that applies to everyone, including managers.
- **Consequences:** To retire an article, switch Draft back on. To remove a file completely, a developer deletes it in GitHub. Per-collection roles are a Pages CMS Pro feature and are not relied on.

## ADR-014 — One sharing card for every page

- **Date:** 2026-12-21
- **Status:** Accepted
- **Context:** A check of the built pages showed the generated sharing image was attached to the home page only; inner pages had Open Graph text but no image.
- **Decision:** A designed 1200 × 630 card (portrait, name, roles, one-line introduction) is stored at `public/images/social-card.jpg` and declared once as `defaultSocialImage` in `lib/seo/metadata.ts`. Every page sends it as both the Open Graph image and the X large-image card. An article with a featured image uses that image instead.
- **Rationale:** A plain file at a fixed address is the most dependable form for LinkedIn and WhatsApp, and it is under 300 KB.
- **Consequences:** The card does not update itself; regenerate it from `scripts/social-card/` when the name, roles or portrait change. Person and WebSite structured data now sit in the root layout, so they are on every page exactly once; the About page adds a ProfilePage that points to the same Person.

## ADR-015 — Photography: one use per image, captions from what is visible

- **Date:** 2026-12-21
- **Status:** Accepted
- **Context:** The owner supplied a folder of 53 photographs and asked for suitable ones to be placed on the pages, with no image repeated, and chose the park-bench photo for the home hero.
- **Decision:** Twelve images are used, each on one page only, all declared in `photos` (and `site.portrait`) in `lib/site.ts`. Web copies in `public/images/` are cropped, resized to at most 2000 px and re-encoded, which removes camera and location metadata; nothing else about them was changed. Captions state only what can be read in the photo itself (signs, banners, name plates). Photos with a photographer's watermark, with another person's name on a banner, or showing private settings were left out.
- **Consequences:** The original folder (`My Professional Head Shot/`, about 159 MB) is excluded from Git. Several photos show other people; Yayandi should confirm he is content to publish them. The formal headshot also appears on the social sharing card, which is not a page.

## ADR-016 — Footer separation, spacing and justification

- **Date:** 2026-12-21
- **Status:** Accepted
- **Context:** The owner found the pages too spaced out and the footer indistinguishable from the dark band above it, and asked for justified text.
- **Decision:** The collaboration band is Forest Green with a white button; the footer stays Deep Ash with a 3 px Muted Gold top rule. Section padding is 40 / 48 / 64 px (phone / tablet / desktop), down from 64 / 80 / 96. Paragraph text uses `text-align: justify` with hyphenation through the `.justified` class; headings, captions, lists of names and navigation stay left-aligned.
- **Consequences:** White on Forest Green is 6.7:1. Justified text in narrow columns on small phones can show uneven word spacing; hyphenation reduces this but does not remove it. "Suggested speaking topics" was removed from Contact at the owner's request, which departs from Section 5.9 of the build prompt.

## ADR-017 — Manrope, Inter and Source Serif 4

- **Date:** 2026-12-24
- **Status:** Accepted (replaces the typography part of ADR-006)
- **Decision:** Manrope for headings and figures, Inter for text and navigation, Source Serif 4 for articles and quotations, as Yayandi's audit asked. Loaded with `next/font/google`, which downloads them at build time and serves them from this site. Body text is 16 px or less.
- **Consequences:** Building needs internet access. Visitors still make no third-party font requests. The Open Sans files remain only for `scripts/social-card/`.

## ADR-018 — Impact figures must match a source

- **Date:** 2026-12-24
- **Status:** Accepted
- **Context:** The audit suggested "143,844 participants trained" and asked for it to be verified. The linked page, yandytech.org/jobberman, reports 75,023 trained (April–November 2026) and 68,533 mobilised, not trained, in 2025.
- **Decision:** 75,023 was published first. On 2026-12-24 the site owner confirmed 143,844 trained from 2025 to date, which is now shown. yandytech.org/jobberman should be updated to match. "18 northern states" has no public source, so it is stored with `confirmed: false` and is not shown.

## ADR-019 — Engagement details come from the photographs

- **Date:** 2026-12-24
- **Status:** Accepted
- **Decision:** Dates, hosts, roles and topics were read from event slides, banners and badges. Unknown details are left out. The "one use per image" rule (ADR-015) is kept.

## ADR-020 — Enquiry form without a backend

- **Date:** 2026-12-24
- **Status:** Accepted (updates ADR-007)
- **Decision:** The form prepares a `mailto:` message. Nothing is sent to or stored by the site, so no email service, spam protection or cookie notice is needed.
- **Consequences:** Visitors need an email app. Direct submission would need an email provider and a revised privacy page.

## ADR-021 — Whole site editable in Pages CMS

- **Date:** 2026-12-24
- **Status:** Accepted (extends ADR-003; `photos`, `site.portrait` and `impactFigures` in earlier entries now live in `content/site/`)
- **Context:** The owner asked for the CMS to edit the whole site, not only the articles.
- **Decision:** The text and photos of each page are one JSON file in `content/site/`, with one form each in `.pages.yml`. `lib/content/site.ts` validates them at build time. Page addresses, design, form labels and small fixed labels stay in code. Saving a page publishes it; there is no draft step.
- **Rationale:** One file per page keeps the forms short and the history readable. A failed check stops the deployment, so Vercel keeps serving the previous version.
- **Consequences:** Facts can now be changed without a developer, so the approval rule (ADR-008) depends on the editor. A CMS save writes only the fields in `.pages.yml`; a test compares the forms with the validators so that none is missed. Client components cannot import `lib/content/site.ts` and receive their text as props.

## ADR-022 — Logo use

- **Date:** 2026-12-27
- **Status:** Accepted
- **Context:** The owner supplied the logo as PNG files. Its deep green (`#17402F`) is hard to see on Deep Ash, the colour of the header and footer.
- **Decision:** The symbol was traced to `public/brand/logo-mark.svg` (under 0.1% difference from the supplied file). On dark backgrounds the site uses `logo-mark-reversed.svg`, with the green shapes in white and the gold unchanged. Icons use the original colours on white. The navigation bar and footer show the symbol alone; the name stays in the copyright line.
- **Consequences:** The white version is not in the supplied pack and needs Yayandi's approval. If the logo changes, replace both SVG files and run `node scripts/logo/build.mjs`, then rebuild the sharing card and media kit. The logo is not editable in the CMS.

## ADR-023 — Engagements from published sources, grouped by year

- **Date:** 2026-12-27
- **Status:** Accepted (extends ADR-015 and ADR-019)
- **Context:** The owner supplied 74 more photographs and asked for engagements found online to be added too, so that different years are represented.
- **Decision:** Details come from signs in the photographs, their capture dates, or a published source: the YandyTech newsletter (yandytech.substack.com), Yayandi's 2023 review on Medium, NGYouthSDGs, UNOY, Wits University and civictech.africa, and PM News. Roles are stated conservatively: "Participant" where nothing shows a speaking role. The page groups entries by the year in their date; entries without a photograph follow the others in each year. Photographs with an organisation's or photographer's mark are now allowed with a credit in the caption.
- **Consequences:** Two events are matched by date and place, not by name on a sign: the WCA #Youth4Peace Forum (Accra) and COY20 (Belém). Yayandi should confirm them. Photographs whose event could not be identified (15 July and 17 August 2024, 14 February 2026) are not used.

## ADR-024 — Article text is larger and left-aligned

- **Date:** 2026-12-29
- **Status:** Accepted; the left alignment is replaced by ADR-025 (changes ADR-016 and ADR-017 for articles only)
- **Context:** The owner found the first published article uncomfortable to read on a laptop and asked for a standard blog layout, naming the font size.
- **Decision:** Article text is 18 px on phones and 20 px on laptops in a 42rem column, about 65 characters a line, and left-aligned, because justified text left uneven gaps between words. Other pages keep the 16 px limit and justified paragraphs.
- **Consequences:** The author's headshot appears beside articles as well as on About, an exception to the "one use per image" rule (ADR-015).

## ADR-025 — Article text is justified

- **Date:** 2026-12-31
- **Status:** Accepted (replaces the left alignment in ADR-024; its sizes and column width stay)
- **Context:** The owner asked for justified text on the Insights pages, especially on phones.
- **Decision:** Article paragraphs, lists and summaries are justified with automatic hyphenation, like the rest of the site. Headings, tables and code stay left-aligned.
- **Consequences:** Long words may break with a hyphen at the end of a line. In a browser without an English hyphenation dictionary, some lines on phones have wide gaps between words.

## ADR-026 — Public view count on articles

- **Date:** 2027-01-01
- **Status:** Accepted (changes ADR-007)
- **Context:** The owner wants to know how many people visit each article, and chose a public count over a private dashboard.
- **Decision:** Each article shows its views beside the reading time. The total is kept in Upstash Redis, one number per article. Each browser is counted once per article, remembered in its local storage; known bots and requests from other websites are not counted. Preview and local visits have separate counts. No cookies, and nothing about the reader is stored.
- **Consequences:** The count is approximate: one person on two devices counts twice, and a determined person could inflate it. Counting starts when the database is connected; earlier visits are not included. If the database is unavailable, the article shows no count. The Privacy page describes this and must stay in step.
