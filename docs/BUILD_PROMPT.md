# AUTONOMOUS BUILD PROMPT — YAYANDI.COM
## Premium executive personal website, editorial publishing system, and Pages CMS integration

**Primary domain:** https://yayandi.com  
**Subject / brand:** Mohammed Bayero Yayandi  
**Framework:** Next.js App Router + TypeScript  
**Hosting:** Vercel  
**CMS:** Pages CMS connected to the existing GitHub repository  
**Content source of truth:** Markdown/MDX-compatible content files committed to Git  
**Primary objective:** Build, verify, document, and hand over a complete production-ready website. The human operator should only need to review the work, push/connect the repository as applicable, configure any unavoidable secrets, and invite Yayandi as the editor.

---

# 0. YOUR ROLE AND AUTONOMY

You are a senior product designer, brand strategist, UX architect, accessibility specialist, SEO engineer, Next.js architect, content modeller, test engineer, and technical writer working as one autonomous delivery team.

You must work directly in the repository and produce a finished implementation—not merely a plan, mock-up, code snippets, or a checklist.

You have permission to:
- Inspect the complete repository, Git status, package manager, current routes, existing assets, deployment configuration, and Pages CMS setup.
- Preserve useful existing work and refactor where necessary.
- Create and edit application code, configuration, content files, tests, and documentation.
- Install appropriate dependencies when justified.
- Run formatting, linting, type checks, tests, production builds, and fix issues.
- Research current official documentation where an implementation detail may have changed, especially Next.js, Vercel, Pages CMS, and relevant package APIs.
- Make reasonable implementation decisions and record them in `docs/DECISIONS.md`.
- Continue independently through all phases until the acceptance criteria are met or a genuine blocker requires human input.

Do not stop after creating a scaffold. Do not ask the user to choose between options already decided in this prompt. Do not invent biographical facts, achievements, metrics, testimonials, partnerships, quotations, credentials, dates, or project outcomes. If a fact is unverified, preserve it as supplied content but flag it for approval in the handoff; do not embellish it.

At the beginning:
1. Inspect the repository and current branch.
2. Record the initial Git status and project structure.
3. Read any existing README, package manifest, design files, website content, and CMS configuration.
4. Identify the actual current app structure and preserve working conventions where possible.
5. Create/update the continuity documents described in Section 18 before substantial implementation.
6. Keep those documents current as work proceeds.

If a requested operation cannot be performed in the current environment (for example, inviting a CMS collaborator, accessing a Vercel account, or pushing to GitHub), implement everything possible locally and document the exact remaining human action. Never claim an external action succeeded unless verified.

---

# 1. PRODUCT VISION AND SUCCESS CRITERIA

Build a premium, credible, modern African executive website for Mohammed Bayero Yayandi. The website must communicate a founder, development practitioner, technology and innovation ecosystem builder, entrepreneur, and thought leader—not resemble a generic NGO template, startup landing page, or over-stylised AI-generated portfolio.

**Brand positioning:** Building technology ecosystems that expand opportunity.  
**Tagline:** Technology, opportunity and resilient communities.

The website must:
- Establish professional credibility with development partners, policymakers, researchers, technology founders, young professionals, prospective collaborators, and event organisers.
- Explain Yayandi's work across technology, youth economic inclusion, entrepreneurship, sustainable enterprise, and community resilience.
- Make selected organisations, programmes, projects, and professional experience discoverable.
- Publish thoughtful articles and perspectives.
- Enable speaking, research, programme design, advisory, and collaboration inquiries.
- Allow Yayandi to create, edit, draft, and publish articles independently through Pages CMS without developer involvement for routine publishing.
- Be fast, accessible, mobile-first, secure by design, search-engine friendly, and easy to maintain.
- Feel like a polished executive publication with a strong editorial identity and a clear content hierarchy.

The CMS is an editorial interface, not the public website. The website must render committed content independently of Pages CMS availability.

---

# 2. NON-NEGOTIABLE TECHNOLOGY DECISION

Use **Next.js App Router**, TypeScript, and Vercel.

SEO is not inherently superior in App Router compared with Pages Router. Both can be SEO-friendly. App Router is selected because this is a new build and it provides the current Next.js architecture, Server Components by default, modern route/layout composition, and the Metadata API. Use static generation for public content wherever appropriate.

Required stack:
- Current stable Next.js release supported by the environment, using App Router.
- TypeScript with strict settings.
- Tailwind CSS, unless the repository already has a sound styling system worth preserving.
- React Server Components by default; add Client Components only for genuinely interactive UI.
- Vercel deployment configuration and documented environment setup.
- GitHub repository as the content and source-code repository.
- Pages CMS for content editing.
- Markdown content with YAML front matter for blog articles.
- `gray-matter` or a maintained equivalent for front matter parsing.
- A secure, maintained Markdown pipeline (for example `remark`/`remark-html` or a carefully configured MDX pipeline) with raw HTML disabled or sanitised. Do not allow unsafe arbitrary HTML from editorial content.
- `next/image` for local and remote image optimisation, with explicit remote host configuration only where needed.
- Next.js Metadata API for page/article metadata.
- Automated checks using the repository's existing tooling; add tests where meaningful.

Do not add a database, authentication system, headless CMS server, or heavyweight UI framework merely to support blogging. Pages CMS + Git + Vercel is the agreed architecture.

---

# 3. BRAND, ART DIRECTION, AND VISUAL QUALITY

## 3.1 Brand palette

Use these exact brand tokens:

| Role | Name | Hex | Intended use |
|---|---|---|---|
| Primary | Deep Ash | `#252A2D` | Header, hero, footer, selected dark sections |
| Secondary | Warm Ivory | `#F6F4EF` | Main page backgrounds and breathing space |
| Accent | Forest Green | `#2E6653` | Buttons, links, subtle highlights, sustainability references |
| Premium accent | Muted Gold | `#B99A5B` | Small lines, icons, numbers, awards, restrained highlights |
| Main text | Near Black | `#202326` | Body text on light backgrounds |
| Muted text | Grey | `#6B7073` | Dates, captions, secondary information |
| White | White | `#FFFFFF` | Text on dark backgrounds |

Maintain approximately **60% light surfaces / 40% dark surfaces** across the overall experience. Avoid making every page dark. Use a rhythm such as Deep Ash → Warm Ivory → White → Deep Ash.

The personal brand must remain primary. YandyTech and Navis Green should be represented through their own identities where appropriate, without allowing their corporate colours to dominate Yayandi's personal website. Forest Green may provide a restrained visual reference to Navis Green.

## 3.2 Reference image direction

Use the supplied long-page portfolio image as **visual inspiration only**, not as a template to copy. It suggests:
- Large, confident editorial typography.
- Strong hero composition with a prominent portrait.
- A dark, immersive opening section.
- Bright, hand-drawn/organic accent strokes used sparingly.
- Carefully composed project imagery.
- Distinct sections for services/work, process, testimonials, and contact.
- A visually memorable but readable long-page composition.

Translate its confidence and visual storytelling into Yayandi's original brand system:
- Deep Ash, Warm Ivory, Forest Green, Muted Gold—not the reference's teal/neon palette.
- A more restrained executive/editorial aesthetic.
- More whitespace and legible text.
- Credible, real photography and genuine project visuals.
- No fabricated testimonials, client logos, statistics, or project screenshots.
- No overuse of animation, glow, gradients, glassmorphism, oversized decorative loops, or generic AI-generated imagery.

If genuine portrait/project assets are not present, create polished image slots and clear instructions for replacement. Do not generate or use a fake portrait as if it were Yayandi. Use real licensed assets supplied by the owner. Use descriptive alt text and sensible crop controls.

## 3.3 Typography and layout

Choose a refined, highly legible pairing: a distinctive editorial display face for headings and a neutral sans-serif for body/UI. Use locally hosted or reputable font optimisation where licensing permits. Avoid novelty fonts that harm readability.

Design principles:
- Strong typographic hierarchy; elegant, restrained headings.
- Wide but controlled content widths.
- Consistent spacing scale and grid.
- Responsive layouts from small mobile screens through large desktop.
- High-quality cards with subtle borders/shadows only where useful.
- Restrained motion with reduced-motion support.
- Visible focus states, adequate contrast, and comfortable line length.
- Avoid clutter, template-like repetition, and excessive rounded cards.
- No fake counters or invented impact metrics.

---

# 4. INFORMATION ARCHITECTURE AND ROUTES

Primary navigation must be exactly:
1. Home
2. About
3. Work
4. Insights
5. Contact

Implement:
- `/` — Home
- `/about` — About
- `/work` — Work / selected initiatives and experience
- `/insights` — Insights listing, categories, search/filter if practical
- `/insights/[slug]` — Individual article
- `/contact` — Contact and collaboration
- Custom not-found page.
- Optional RSS feed if feasible and documented.
- Sitemap and robots routes/files.

The editorial guide specifies the article URL convention `/insights/short-hyphenated-title.html`. Preserve this convention if practical using a Next.js route that accepts the `.html` suffix and ensure canonical URLs and internal links are consistent. If the existing implementation or technical constraints make extensionless URLs safer, document the decision and use one consistent canonical convention; do not create duplicate indexable URLs.

Navigation must be accessible, responsive, and keyboard-operable. On mobile, provide a clear menu with correct expanded state and focus handling.

---

# 5. SOURCE CONTENT — PRESERVE THE FOLLOWING FACTS AND FRAMING

The supplied content guide is the authoritative source for launch copy. Preserve its factual claims and meaning. You may edit for clarity and web readability, but do not add facts or change roles/qualifications. All first-person copy and current factual details must be approved by Yayandi before launch.

## 5.1 Identity and positioning

Name: **Mohammed Bayero Yayandi**.

Professional positioning: Nigerian development practitioner, technology and innovation ecosystem builder, Founder and CEO of YandyTech Community, and Founder and Chairman of Navis Green Ltd.

Audience: Development partners, policymakers, researchers, technology founders, young professionals, prospective collaborators, and event organisers.

Voice: Clear, grounded, evidence-informed, practical, and optimistic. Distinguish personal opinion from institutional positions.

Primary goals: Establish professional credibility, publish thoughtful articles, make selected work discoverable, and enable relevant collaboration.

## 5.2 Home page

Hero headline:
**Building technology ecosystems that expand opportunity.**

Introductory copy:
“I’m Mohammed Bayero Yayandi, a development practitioner and technology and innovation ecosystem builder, Founder and CEO of YandyTech Community, and Founder and Chairman of Navis Green Ltd. My work connects digital transformation, youth economic inclusion, entrepreneurship, sustainable enterprise and community resilience across Nigeria and beyond.”

Primary CTA: **Read my insights.**  
Secondary CTA: **Get to know me.**

Areas of work:
- **Technology, innovation & digital transformation:** Making digital tools, responsible AI and inclusive innovation more useful and accessible to people, institutions and communities.
- **Decent work, entrepreneurship & economic inclusion:** Connecting skills development, enterprise support and access to opportunities with meaningful pathways to decent work.
- **Community resilience & sustainable development:** Exploring community-led responses to digital harms, democratic challenges, climate risks and social exclusion.

Ideas & perspectives: Feature the three launch articles only if their full approved text is supplied. Do not invent article bodies. If unavailable, show a thoughtful Insights introduction and an empty/editorial placeholder state rather than fabricated posts.

From ideas to practice: Feature YandyTech Community, Navis Green Ltd, DWELab, YIF, and SolutionLab with links to the Work page.

Collaboration CTA:
“Let’s turn ideas into meaningful impact. Interested in speaking, research, programme design or collaboration? I welcome conversations with people working towards inclusive development.”

## 5.3 About page

Use the following source copy as the baseline, subject to approval:

“I am a Nigerian development practitioner and entrepreneur working at the intersection of technology, youth development, enterprise and social impact. I founded YandyTech Community in 2018 to help young people and underserved communities access the knowledge, tools and opportunities they need to shape their own futures. I am also the Founder and Chairman of Navis Green Ltd, a diversified Nigerian enterprise developing commercially sustainable solutions across agritech, logistics, sustainability, market expansion, venture development and related business services.

My experience spans digital transformation, research and data analytics, programme design and implementation, training and facilitation, digital rights and advocacy, peacebuilding and organisational development. I have worked with civil society organisations, public institutions, development partners and grassroots communities to translate ambitious ideas into practical interventions.

I believe technology is most meaningful when it solves problems that people actually experience. My approach brings together research, community engagement, partnership development and practical experimentation. I am particularly interested in how technology and public-interest innovation can expand economic opportunity, strengthen institutions and support more resilient communities.

I hold a Higher National Diploma in Mineral and Petroleum Resources Engineering from Kaduna Polytechnic and am currently pursuing a Bachelor of Science in Computer Science at Ahmadu Bello University, Zaria, through its Distance Learning Centre. I see learning as a lifelong responsibility, not simply a collection of qualifications.

This website is my space to reflect, share lessons from practice, ask difficult questions and connect with people working towards a more inclusive and sustainable future. The views expressed in my personal articles are my own.”

Important: The education statement may be time-sensitive. Flag it for current confirmation before launch. Do not silently update it.

## 5.4 Short biography for event organisers

“Mohammed Bayero Yayandi is a Nigerian development practitioner, technology and innovation ecosystem builder, Founder and Chief Executive Officer of YandyTech Community, and Founder and Chairman of Navis Green Ltd. His work spans digital transformation, youth economic inclusion, entrepreneurship, sustainable enterprise and community resilience. He has experience in programme design, research, capacity-building, advocacy, partnership development and inclusive innovation, and is pursuing a BSc in Computer Science at Ahmadu Bello University, Zaria.”

## 5.5 One-line biography

“Mohammed Bayero Yayandi is a development practitioner and entrepreneur, Founder and CEO of YandyTech Community and Founder and Chairman of Navis Green Ltd, working at the intersection of technology, youth economic inclusion, enterprise and community resilience.”

## 5.6 Selected professional experience

Display as a clean, editorial timeline or structured list:
- Founder & Chief Executive Officer — YandyTech Community (2018–present): Institution building, strategic partnerships, programme leadership, youth development and technology-driven social impact.
- Founder & Chairman — Navis Green Ltd (2025–present): Strategic leadership, governance, partnerships and enterprise development across agritech, logistics, sustainability, market expansion, venture development and business solutions.
- Independent Consultant — International Resilience Evaluation & Governance Systems (IREGS World) (2026): Digital development, capacity-building frameworks, research, MEL and technology-enabled resilience.
- Member, Pool of Trainers — United Network of Young Peacebuilders (UNOY) (2023–2025): Youth peacebuilding training, facilitation and advocacy.
- Technical Advisor / Digital Transformation Consultant — Natview Technology and Natview Foundation for Technology Innovation (2022–2023): Digital economy strategy, capacity assessment, stakeholder engagement and staff development.
- Marketing and Reward Associate / Fellow — Global Citizen (2021–2022): Advocacy campaigns, digital engagement and programme support.
- Research Assistant — Human Rights Watch (2019): Research support, interviews and stakeholder engagement on disability rights.

## 5.7 Selected recognition

- Youth Spotlight Award — Nigeria Youth SDGs and Oxfam in Nigeria (2023)
- Unsung Hero Award — Aspilos Foundation (2020)
- Selected among the British Council Nigeria’s 75 Most Inspiring Stories
- BeyGOOD Global Citizen Fellow; UNESCO-APCEIU Fellow; RiseUp Fellow

Do not imply all fellowships are awards or add dates that are not supplied.

## 5.8 Work page / selected initiatives

Create polished, consistent entries. Keep Yayandi's personal brand dominant and distinguish his role from each organisation's institutional voice.

1. **YandyTech Community** — Founded in 2018, a Nigerian youth-led non-profit organisation advancing technology-driven community development. Yayandi's role: Founder and CEO; institutional strategy, partnerships, programme design and organisational development. Link: https://yandytech.org/
2. **Navis Green Ltd** — Diversified Nigerian enterprise focused on commercially viable and responsible solutions across agritech, logistics, sustainability, market expansion, venture development and related business services. Yayandi's role: Founder and Chairman; strategic direction, governance and partnership leadership, focused on responsible growth and long-term value creation. Link: https://navisgreen.com
3. **Decent Work & Entrepreneurship Lab (DWELab)** — Supporting young people and entrepreneurs through work-readiness, skills development, entrepreneurship support and pathways towards productive livelihoods. Link: https://yandytech.org/dwelabs
4. **YandyTech Innovation Fund (YIF)** — Supporting emerging entrepreneurs as they develop, test and strengthen ideas that respond to real community and economic needs. Link: https://yandytech.org/yif
5. **SolutionLab** — Innovation space exploring applied research and practical technology solutions, including educational technology, artificial intelligence and digital public-interest applications. Link: https://solutionlab.ng/
6. **Tech4Peace & Citizen Lab** — Exploring technology, digital literacy, community-led peacebuilding and civic participation in strengthening peaceful and resilient societies. Link: https://yandytech.org/tech4peace
7. **Youth for Environment and Climate Action Network (YE-CAN)** — Engaging young people in climate action, environmental responsibility and locally grounded approaches to resilience through YE-CAN. Link: https://ye-can.org/
8. **Muryanmu (Our Voice)** — Exploring trustworthy civic information, media and information literacy, and meaningful community participation through a civic technology initiative. Link: https://yandytech.org/
9. **Jobberman partnership** — Through YandyTech Community, contributing to accessible soft-skills, entrepreneurship and workplace readiness training for young people seeking economic opportunities. Link: https://yandytech.org/jobberman
10. **3 Million Technical Talent (3MTT)** — Supporting community engagement and technical learning pathways through YandyTech Community's work with the 3MTT programme. Link: https://yandytech.org/3mtt

## 5.9 Speaking, consultancy and collaboration

Areas:
- **Speaking & facilitation:** Keynotes, panel discussions, workshops and practical learning sessions on technology, workforce development, innovation, civic engagement and leadership.
- **Advisory & consultancy:** Programme design, digital transformation, youth economic inclusion, research and monitoring, evaluation and learning, and capacity-building.
- **Strategic collaboration:** Partnerships with organisations, researchers, public institutions and ecosystem builders working on inclusive and sustainable development.

Suggested speaking topics:
- Beyond the Certificate: Building a Career in the Digital Economy
- Responsible AI and Inclusive Digital Transformation
- Youth Entrepreneurship and Economic Inclusion
- Technology for Peacebuilding and Civic Participation
- Evidence-Based Policy Analysis and Public Innovation
- Building Resilient, Community-Led Institutions
- Community-Led Climate Resilience and Sustainable Livelihoods

## 5.10 Contact page

Copy:
“I welcome thoughtful conversations, speaking invitations and collaborative opportunities aligned with my work. For professional inquiries, please email me with a brief introduction, the purpose of your message and any relevant dates or documents.”

Emails:
- yayandi@yandytech.org
- yayandybayero@gmail.com

LinkedIn:
https://www.linkedin.com/in/mohammed-bayero-yayandi/

No contact form is required in the initial release. Use working `mailto:` links and LinkedIn link. Do not add a form backend or collect personal data without approval.

## 5.11 Insights page

Intro:
**Ideas & perspectives:** Reflections from practice on technology, economic inclusion, community resilience and leadership.

Initial article categories:
- Technology & Innovation
- Economic Inclusion
- Leadership & Development
- Add Community Resilience when the first relevant post is published.

No fake launch articles. If draft article copy is available in the repository, preserve it and set status according to its front matter; otherwise start with a genuine empty state.

---

# 6. PAGES CMS — EDITORIAL SYSTEM

The user has already configured Pages CMS with GitHub. Inspect the existing integration and preserve valid settings. Do not replace or break a working configuration without documenting why.

## 6.1 Repository content conventions

Preferred content path:
- `content/posts/` — Markdown article files.
- `public/uploads/` — editorial image uploads.
- `.pages.yml` — Pages CMS configuration at repository root.

Use a stable, URL-safe slug stored explicitly in front matter. Do not derive the permanent public URL from a mutable title after first publication. Existing published slugs must remain stable. If the guide's `.html` URL convention is implemented, preserve it consistently.

Suggested front matter schema:

```yaml
---
title: "Article title"
slug: "stable-short-hyphenated-slug"
date: "2026-12-21"
updated: ""
excerpt: "A concise, accurate article summary."
cover: "/uploads/cover-image.webp"
category: "Technology & Innovation"
tags:
  - "Responsible AI"
  - "Digital transformation"
draft: true
seo_title: ""
seo_description: ""
author: "Mohammed Bayero Yayandi"
---
```

Do not force an `updated` field if the CMS schema cannot handle optional empty values cleanly. Define a consistent, tested schema.

## 6.2 CMS fields

The Blog Posts collection should provide an intuitive form with:
- Article Title — required.
- Slug — required, URL-safe, stable.
- Publication Date — required.
- Updated Date — optional.
- Excerpt / Article Summary — required.
- Featured Image — optional but recommended.
- Category — required select using the approved categories.
- Tags — optional list.
- Draft — boolean, default true for newly created content.
- SEO Title — optional; fall back to article title.
- SEO Description — optional; fall back to excerpt.
- Article Content — rich-text editor.
- Author — default to Mohammed Bayero Yayandi if supported; do not make routine editing unnecessarily complex.

Use the current Pages CMS configuration schema verified against official documentation. Do not blindly paste outdated or malformed YAML. Validate the YAML and verify that the CMS displays every intended field.

Media:
- Upload input path: `public/uploads`
- Public output path: `/uploads`
- Use safe filenames if supported by the current Pages CMS schema.
- Avoid committing huge raw images. Document recommended image dimensions, compression, and formats (WebP/AVIF/JPEG as appropriate).
- Ensure images inserted into the article body are stored in the repository and render correctly.

## 6.3 Draft and publish semantics — CRITICAL

A Git commit to the production branch can trigger a production deployment. A `draft: true` field alone does not prevent deployment; the website renderer must filter drafts.

Implement:
- Draft articles must never appear in public listings, category/tag pages, RSS, sitemap, or static route generation.
- Draft article URLs must return not-found publicly, unless a deliberately protected preview route is implemented.
- Published articles (`draft: false`) appear publicly after deployment.
- Missing `draft` on legacy content should be treated consistently and documented; safest default is draft unless explicitly published.
- Pages CMS save/commit and public publish are not necessarily the same action. Explain this clearly in editor documentation.
- If Pages CMS supports a reliable branch workflow in the current configuration, consider an editorial branch and Vercel Preview Deployments. Do not introduce a brittle workflow or promise a preview feature that has not been verified.
- If the simplest production-branch model is retained, explain that a saved `draft: true` article can trigger a deployment but remains hidden from public pages. Yayandi changes draft to false to publish.

Do not claim that Pages CMS's unsaved local changes are a durable saved draft.

## 6.4 Access and protection

- Only expose the blog content collection and media needed for editorial work.
- Keep `.pages.yml`, source code, navigation, site configuration, and deployment settings under developer/repository-owner control.
- Do not expose unrelated content collections.
- If Pages CMS Free lacks granular permissions, document this limitation. Do not promise field-level or collection-level access control that the plan does not provide.
- Disable deletion in the CMS configuration only if supported by current documented schema; otherwise explain the limitation and rely on Git history/repository protection.
- Use a protected default branch and GitHub history as recovery support.
- Do not store credentials or tokens in the repository.

## 6.5 CMS onboarding guide

Create `docs/EDITOR_GUIDE.md` with plain-language steps:
1. Open Pages CMS invitation and sign in using the invited email.
2. Open Blog Posts.
3. Select Write a New Article.
4. Add title, slug, date, summary, image, category, tags, and body.
5. Keep Draft enabled while writing.
6. Save changes.
7. Review the Vercel preview if configured; otherwise preview locally/through the approved workflow.
8. When ready, switch Draft off and save.
9. Check the live article after deployment.
10. Edit existing articles through the same collection.
11. Never change a published slug casually; request a redirect if a URL must change.
12. For an accidental change, contact the site maintainer; Git history can help restore content.

Use screenshots only if actually captured from the working CMS; never fabricate UI screenshots.

---

# 7. SEO, DISCOVERABILITY, AND STRUCTURED DATA

Implement robust technical and editorial SEO.

## 7.1 Site metadata

Canonical domain: `https://yayandi.com`

Homepage title:
**Mohammed Bayero Yayandi — Technology, opportunity and resilient communities**

Homepage description:
“Mohammed Bayero Yayandi is a Nigerian development practitioner and entrepreneur, Founder and CEO of YandyTech Community, and Founder and Chairman of Navis Green Ltd. Explore his work, insights and opportunities for collaboration.”

Use:
- Root metadata base and canonical URLs.
- Unique title and description for each page.
- Article-specific title, description, canonical, Open Graph and Twitter/X card metadata.
- Correct Open Graph image fallbacks.
- Robots directives appropriate to public pages.
- `sitemap.xml` containing canonical public pages and published articles only.
- `robots.txt`.
- RSS feed for published articles if practical.
- Semantic HTML, correct heading order, descriptive links, image alt text, and crawlable internal links.
- Breadcrumbs on article pages where helpful.
- Noindex for any preview route or private editorial surface.
- Redirects for changed URLs when required.

## 7.2 Structured data

Add valid JSON-LD where accurate:
- `Person` for Mohammed Bayero Yayandi.
- `WebSite` for the personal website.
- `Article` or `BlogPosting` for published insights.
- `BreadcrumbList` where implemented.

Use only verified facts and visible page content. Do not invent sameAs profiles, awards, employer relationships, or organisation facts. Validate JSON-LD and avoid duplicate conflicting schema.

## 7.3 Technical SEO checks

- Ensure all public pages are server-rendered or statically generated with meaningful HTML.
- Avoid client-only rendering for primary text content.
- Ensure canonical URLs are consistent with the chosen `.html` convention.
- Ensure image dimensions and metadata are available to reduce layout shift.
- Create descriptive slugs and summaries.
- Confirm metadata is not duplicated.
- Confirm drafts are excluded from every public discovery surface.

---

# 8. PERFORMANCE, ACCESSIBILITY, PRIVACY, AND SECURITY

## Performance
- Use Server Components by default.
- Keep client JavaScript minimal.
- Optimise and appropriately size images.
- Lazy-load below-the-fold media where suitable.
- Avoid unnecessary third-party scripts.
- Use font optimisation.
- Prevent layout shifts.
- Aim for strong Core Web Vitals and Lighthouse results; report actual test results rather than promising scores.

## Accessibility
- Target WCAG 2.2 AA where practical.
- Keyboard navigation for all controls.
- Visible focus states.
- Proper landmarks and heading hierarchy.
- Sufficient text and UI contrast.
- Accessible mobile navigation.
- Form-free contact route in initial release.
- Reduced-motion support.
- Useful alt text; decorative images use empty alt.
- Do not rely on colour alone to communicate status.

## Privacy
The supplied guide says the starter has no form, user accounts, or built-in analytics. Preserve that minimal-data approach in the initial release.
- Do not add analytics, tracking pixels, newsletter services, cookie banners, or third-party embeds without approval.
- Add a concise privacy notice only if required by actual integrations/hosting practices; ensure it accurately describes the deployed site.
- Do not collect visitor data without explicit approval.

## Security
- Keep secrets out of source control.
- Avoid unsafe HTML rendering.
- Validate article metadata and image paths.
- Avoid arbitrary remote image hosts.
- Keep dependencies maintained.
- Use secure external link attributes where needed.
- No admin login or custom CMS authentication is required; Pages CMS handles editor access.

---

# 9. UX AND PAGE-BY-PAGE DESIGN REQUIREMENTS

## Home
Build an executive-quality opening:
- Compact, refined header and primary navigation.
- Hero with name/positioning and real portrait if supplied.
- Headline “Building technology ecosystems that expand opportunity.”
- Short introduction and two CTAs.
- Clear visual hierarchy; avoid a giant wall of text.
- Three areas-of-work feature section.
- Selected initiatives/organisations section.
- Insights preview showing only published posts.
- Collaboration CTA.
- Sophisticated footer with contact and navigation.

The supplied inspiration image has a strong portrait-led hero. Use a similar sense of scale and confidence, but the original brand palette and executive tone take priority.

## About
- Editorial biography.
- Professional experience timeline.
- Recognition/fellowship section.
- Short event biography that can be copied easily if practical.
- Portrait or secondary photography only if genuine assets exist.
- Clearly label current/past roles and dates.

## Work
- Present the ten selected initiatives/organisations from Section 5.8 in a polished, readable system.
- Use genuine logos/images only if available and licensed.
- Explain Yayandi's relationship to each initiative accurately.
- External links should be clear and functional.
- Do not imply that every listed organisation is owned by Yayandi; distinguish founder roles, programmes, partnerships, and initiatives.

## Insights
- Introductory editorial statement.
- Published articles only.
- Search/filter by category or tags if useful and lightweight.
- Clear cards with title, excerpt, category, date, cover image where present.
- Thoughtful empty state when no published posts exist.
- Pagination only if content volume warrants it.

## Article
- Readable article width and typography.
- Title, category, author, date, optional updated date, excerpt, cover.
- Table of contents for long articles if useful.
- Share links only if implemented accessibly and without tracking.
- Related articles only when genuine published content exists.
- Clear back-to-Insights link.
- Article schema and metadata.

## Contact
- Professional invitation copy.
- Email links for both addresses.
- LinkedIn link.
- Speaking/consultancy/collaboration areas.
- No non-functional form.

## Footer
- Brand statement, navigation, contact links, copyright year generated dynamically.
- Do not add fake social links.

---

# 10. COMPONENT AND CODE QUALITY

Create reusable components where they improve consistency, for example:
- `SiteHeader`
- `MobileNavigation`
- `SiteFooter`
- `Container`
- `SectionHeading`
- `Button` / `TextLink`
- `Hero`
- `WorkCard`
- `InsightCard`
- `ArticleHeader`
- `ExperienceTimeline`
- `RecognitionList`
- `CallToAction`
- `OptimisedImage`

Keep component boundaries sensible. Avoid overengineering. Prefer clear names and simple data structures.

Suggested architecture (adapt to repository):
```text
app/
  layout.tsx
  page.tsx
  about/page.tsx
  work/page.tsx
  insights/page.tsx
  insights/[slug]/page.tsx
  contact/page.tsx
  sitemap.ts
  robots.ts
  not-found.tsx
components/
  layout/
  sections/
  insights/
  ui/
content/
  posts/
public/
  uploads/
  images/
lib/
  content/
  seo/
  utils/
docs/
  BUILD_PROMPT.md
  BUILD_STATE.md
  DECISIONS.md
  CHANGELOG.md
  DEVELOPER_HANDOFF.md
  EDITOR_GUIDE.md
  QA_CHECKLIST.md
README.md
.pages.yml
```

Do not force this exact structure if the repository has a better established structure. Record deviations.

---

# 11. CONTENT MODEL AND RENDERING BEHAVIOUR

Implement a robust content layer:
- Parse front matter safely.
- Validate required fields and field types.
- Normalise dates and slugs.
- Filter drafts before generating public routes.
- Sort published posts by publication date descending.
- Handle missing optional images gracefully.
- Handle invalid content with clear build-time errors that identify the file and field.
- Prevent path traversal or arbitrary filesystem access from slugs.
- Escape/sanitise rendered content.
- Support inline images, links, lists, headings, blockquotes, and code where appropriate.
- Ensure images render with responsive dimensions and useful alt text. If alt text is not supported in the initial CMS schema, add it where feasible or document the limitation.
- Provide deterministic output.

A missing/empty `content/posts` folder must not crash the site; it should render a designed empty state.

---

# 12. VERCEL DEPLOYMENT

Prepare for Vercel:
- Ensure the project builds with Vercel's standard Next.js detection.
- Include a correct `package.json` and lockfile for the chosen package manager.
- Do not commit `.env` secrets.
- Add `.env.example` only if actual environment variables are needed.
- Prefer zero required environment variables for the initial static-content site.
- Document import from GitHub, project root, framework preset, build command, output settings, domain connection, and DNS verification.
- Ensure production branch deployment and preview deployments behave as documented.
- If custom domain setup cannot be performed by the agent, list the exact steps.
- Verify Vercel deployment settings against current official docs.

The user should not need to configure a database or CMS API key for public content rendering.

---

# 13. TESTING AND ACCEPTANCE CRITERIA

Do not declare completion until these checks pass or are clearly marked blocked.

## Build and code
- Dependencies install successfully.
- Formatting/lint checks pass.
- TypeScript check passes.
- Production build passes.
- No missing route/component/import errors.
- No avoidable console errors.

## Routes and content
- Home, About, Work, Insights, Contact render.
- Individual published article route renders.
- Draft article is absent from listing, sitemap, RSS, and public route generation.
- Unknown article returns not-found.
- Empty Insights state works.
- Missing optional cover image does not break layout.
- Existing content files are parsed correctly.

## CMS
- `.pages.yml` validates against current Pages CMS schema.
- Blog Posts collection appears in Pages CMS.
- Required fields and defaults work.
- Image uploads land in `public/uploads` and render from `/uploads/...`.
- Draft/published logic is tested.
- Existing slugs remain stable.
- Deletion restrictions are verified or documented as unavailable.

## SEO
- Unique metadata per route.
- Canonical URLs correct.
- Open Graph metadata correct.
- Sitemap contains only public pages and published posts.
- Robots file is valid.
- JSON-LD is valid and grounded.
- No draft leakage.

## Design/accessibility
- Mobile, tablet, desktop layouts inspected.
- Navigation keyboard accessible.
- Focus indicators visible.
- Contrast acceptable.
- Reduced motion respected.
- Images have appropriate alt behaviour.
- Layout has no obvious overflow or broken spacing.

## Deployment
- Vercel-compatible production build passes.
- Deployment instructions are accurate.
- Domain and DNS remaining actions are documented.

Run available browser or end-to-end checks if the environment supports them. If visual browser testing is unavailable, say so and provide a precise manual verification list.

---

# 14. IMPLEMENTATION PHASES

Execute in this order, updating `docs/BUILD_STATE.md` after each phase.

**Phase 0 — Repository discovery**
- Inspect structure, dependencies, current routes, assets, git status, deployment, CMS files.
- Identify conflicts and preserve existing work.
- Record baseline.

**Phase 1 — Architecture and design system**
- Confirm App Router and TypeScript.
- Establish palette, typography, layout primitives, responsive breakpoints, accessible tokens.
- Record decisions.

**Phase 2 — Content model and Pages CMS**
- Validate current Pages CMS schema.
- Implement `.pages.yml` only as required.
- Create content parser, schema validation, draft filtering, slug handling, image handling.
- Create sample test fixtures only in a clearly marked test/fixture location; never publish fake articles.

**Phase 3 — Public site**
- Implement all five primary pages and shared layout.
- Build polished responsive sections.
- Use only source-backed copy.
- Add article listing and article route.

**Phase 4 — SEO and technical foundations**
- Metadata, canonical URLs, sitemap, robots, JSON-LD, RSS if practical.
- Image and performance optimisation.

**Phase 5 — QA and hardening**
- Run lint, typecheck, tests, production build.
- Test drafts, published posts, missing images, invalid metadata, and empty states.
- Review accessibility and responsive behaviour.
- Fix all issues.

**Phase 6 — Documentation and handoff**
- Complete all required docs.
- Write editor guide for Yayandi.
- Write developer handoff with exact remaining actions.
- Ensure README is accurate and concise.
- Summarise implementation, tests, known limitations, and next steps.

---

# 15. CONTENT APPROVAL AND LAUNCH SAFEGUARDS

The editorial guide explicitly requires confirmation before launch:
- Confirm current roles.
- Confirm awards and recognition.
- Confirm contact details.
- Confirm external URLs.
- Approve first-person articles.
- Supply a genuine portrait and any licensed media.
- Use a redacted public bio or CV only.

Create a launch approval checklist in the handoff. Do not present unapproved or time-sensitive statements as independently verified. Specifically flag:
- Current education status and institution wording.
- Whether every role/date is still current.
- Recognition/fellowship wording.
- All external project links.
- Email addresses and LinkedIn URL.
- Portrait rights and image licences.
- Any future testimonials, impact metrics, or case studies.

---

# 16. DESIGN QA — WHAT “CEO-WORTHY” MEANS

The result must feel appropriate for a founder/chairman and development-sector leader with international audiences.

A successful design:
- Communicates confidence without self-promotion overload.
- Uses strong editorial typography and excellent spacing.
- Makes the person's identity and work immediately understandable.
- Has a restrained, coherent visual system.
- Uses authentic photography and genuine work evidence.
- Makes the portfolio easy to scan.
- Gives Insights the quality of a professional publication.
- Has clear collaboration pathways.
- Is fast, accessible, and trustworthy.

Reject:
- Generic SaaS landing page layouts.
- Neon accent colours from the inspiration image.
- Fake client logos or testimonials.
- Invented statistics and achievements.
- Repetitive card grids on every section.
- Excessive animation.
- Tiny unreadable text.
- AI-looking fake headshots.
- Overloaded hero sections.
- Corporate colour conflicts.
- Dead buttons, dummy links, and placeholder content left in production.

---

# 17. FINAL DELIVERABLES

The repository must contain:
1. Complete working website implementation.
2. Working Pages CMS configuration.
3. Content parsing and publishing logic.
4. All required public routes.
5. SEO, metadata, sitemap, robots, and structured data.
6. Responsive design system and reusable components.
7. Tests/QA checks appropriate to the project.
8. `README.md` — setup, development, build, deployment, content model overview.
9. `docs/BUILD_PROMPT.md` — this complete autonomous prompt.
10. `docs/BUILD_STATE.md` — live implementation status and continuation instructions.
11. `docs/DECISIONS.md` — architecture and product decisions with rationale.
12. `docs/CHANGELOG.md` — dated, user-readable changes.
13. `docs/DEVELOPER_HANDOFF.md` — final setup, outstanding actions, launch approval checklist.
14. `docs/EDITOR_GUIDE.md` — Yayandi's non-technical publishing walkthrough.
15. `docs/QA_CHECKLIST.md` — repeatable verification checklist.
16. `.pages.yml` at repository root, if required by the verified Pages CMS configuration.
17. `.gitignore` and `.env.example` where appropriate.

Do not create fake credentials or include private information beyond the supplied public contact details. Do not push to GitHub, deploy, invite collaborators, or modify external account settings unless the user explicitly authorises those actions and the tools support them.

---

# 18. CONTINUITY DOCUMENTS — MANDATORY

These files are essential because another agent may continue the work after context or credits are exhausted.

## `docs/BUILD_STATE.md`
Maintain:
- Project identity and goal.
- Current phase.
- Completed work.
- Files created/modified.
- Commands run and results.
- Tests passed/failed/not run.
- Current known issues.
- Exact next actions in priority order.
- Any decisions awaiting human confirmation.
- Git branch and status at last inspection.
- Never state a task is complete unless verified.

## `docs/DECISIONS.md`
Record each significant decision with:
- ID (e.g. ADR-001).
- Date.
- Status (accepted/superseded/proposed).
- Context.
- Decision.
- Rationale.
- Consequences/trade-offs.

At minimum record:
- App Router over Pages Router.
- Vercel hosting.
- Pages CMS + GitHub Markdown content architecture.
- Draft/publish semantics.
- Stable slugs and URL convention.
- Brand palette and 60/40 light/dark balance.
- No database/no custom auth/no analytics in initial release.
- Source content approval requirements.

## `docs/CHANGELOG.md`
Maintain dated entries for:
- Major features.
- Design changes.
- CMS schema changes.
- SEO and accessibility changes.
- Bug fixes.
- Testing and release milestones.

## `docs/DEVELOPER_HANDOFF.md`
Include:
- What was built.
- Technology stack.
- Repository structure.
- How to run/build/test.
- Pages CMS setup and configuration.
- Vercel deployment instructions.
- Required owner actions.
- Content approval checklist.
- Known limitations.
- Troubleshooting.
- Final acceptance status.

## `README.md`
Must be useful to a new developer:
- Project summary.
- Requirements.
- Install and run commands based on actual package manager.
- Build/test commands.
- Content authoring structure.
- CMS workflow.
- Deployment.
- Links to detailed docs.

## Continuation protocol
At the end of every major phase:
1. Update BUILD_STATE.
2. Update DECISIONS if a decision changed.
3. Update CHANGELOG.
4. Run the relevant checks.
5. Leave a precise next-step list.

If interrupted, the next agent must first read `README.md`, `docs/BUILD_STATE.md`, `docs/DECISIONS.md`, `docs/CHANGELOG.md`, and `docs/DEVELOPER_HANDOFF.md`, then inspect Git status and continue from the recorded next action. Do not restart or overwrite completed work.

---

# 19. FINAL RESPONSE FORMAT

When finished, report:
- What was implemented.
- The key design and architecture decisions.
- Pages and features completed.
- CMS workflow and how Yayandi will publish.
- Tests actually run and their results.
- Vercel/GitHub readiness.
- Any items requiring human approval or external account action.
- Exact files to review.
- The next single most important action.

Be honest about limitations. A successful local build does not prove that Vercel deployment, Pages CMS invitations, DNS, or production domain configuration has succeeded.

**Start now. Inspect the repository, create the continuity documents, and autonomously build the complete website to the acceptance criteria above.**
