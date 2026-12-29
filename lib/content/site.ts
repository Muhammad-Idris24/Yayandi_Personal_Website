import aboutJson from "@/content/site/about.json";
import contactJson from "@/content/site/contact.json";
import homeJson from "@/content/site/home.json";
import insightsJson from "@/content/site/insights.json";
import privacyJson from "@/content/site/privacy.json";
import settingsJson from "@/content/site/settings.json";
import speakingJson from "@/content/site/speaking.json";
import workJson from "@/content/site/work.json";
import {
  email,
  flag,
  href,
  id,
  imagePath,
  list,
  object,
  optional,
  pdfPath,
  photo,
  text,
  webUrl,
  withIds,
  type Infer,
} from "./schema";

/**
 * The text and photographs of every page, edited in Pages CMS and stored in content/site/*.json.
 *
 * Server only: client components must receive what they need as props.
 * To add a field: add it here, to the JSON file and to .pages.yml (a test checks that they match).
 */

const seo = object({ title: text, description: text });
const link = object({ label: text, href });
const titleAndText = object({ title: text, text });

const initiative = object({
  id,
  name: text,
  description: text,
  role: optional(text),
  url: webUrl,
  featured: flag,
  homeSummary: optional(text),
});
const initiativeGroup = object({ heading: text, intro: text, items: list(initiative) });

const caseStudy = object({
  id,
  title: text,
  themes: list(text),
  figure: object({ value: text, label: text }),
  intro: text,
  challenge: text,
  contribution: text,
  results: list(text),
  /** Shown only when supplied. Must come from Yayandi: do not draft lessons on his behalf. */
  lessons: optional(text),
  source: text,
  link: optional(link),
});

const experience = object({
  role: text,
  organisation: text,
  period: text,
  current: flag,
  text,
});

export const schemas = {
  settings: object({
    name: text,
    shortName: text,
    tagline: text,
    emails: list(email),
    linkedin: webUrl,
    menu: object({
      home: text,
      about: text,
      work: text,
      speaking: text,
      insights: text,
      contact: text,
    }),
    footer: object({ siteHeading: text, contactHeading: text, note: text }),
    callToAction: object({ heading: text, text, button: text }),
    notFound: object({ heading: text, text }),
    shareImage: object({ src: imagePath, alt: text }),
    searchProfile: object({
      description: text,
      roles: list(object({ title: text, organisation: text, url: webUrl })),
      expertise: list(text),
    }),
  }),
  home: object({
    seo,
    hero: object({
      roles: list(text),
      headline: list(text),
      intro: text,
      primaryButton: link,
      secondaryButton: link,
      photo,
    }),
    impact: object({
      heading: text,
      /** Only entries with `confirmed` on are shown (docs/DECISIONS.md, ADR-018). */
      figures: list(object({ value: text, label: text, confirmed: flag }), { min: 0 }),
    }),
    areas: object({ heading: text, items: list(titleAndText) }),
    practice: object({ heading: text, intro: text, linkLabel: text }),
    engagements: object({ heading: text, linkLabel: text, photos: list(photo) }),
    affiliations: object({
      heading: text,
      intro: text,
      items: list(object({ name: text, relationship: text })),
    }),
  }),
  about: object({
    seo,
    heading: text,
    intro: text,
    paragraphs: list(text),
    portrait: photo,
    journey: object({
      heading: text,
      steps: list(object({ period: text, title: text, text })),
      belief: text,
      philosophy: text,
      identities: list(titleAndText),
    }),
    experience: object({ heading: text, items: list(experience) }),
    education: object({
      heading: text,
      text,
      items: list(object({ status: text, title: text, institution: text })),
    }),
    recognition: object({
      heading: text,
      awardsHeading: text,
      awards: list(object({ title: text, by: text, year: optional(text) })),
      fellowshipsHeading: text,
      fellowships: list(text),
      photo,
    }),
    biographies: object({ heading: text, intro: text, short: text, oneLine: text, photo }),
    mediaKit: object({ heading: text, text, pdf: pdfPath, headshot: imagePath }),
  }),
  work: object({
    seo,
    heading: text,
    intro: text,
    founded: initiativeGroup,
    caseStudies: list(caseStudy, { min: 0 }),
    initiatives: initiativeGroup,
    partnerships: initiativeGroup,
  }),
  speaking: object({
    seo,
    heading: text,
    intro: text,
    engagements: object({
      heading: text,
      items: list(
        object({
          id,
          event: text,
          date: text,
          location: optional(text),
          host: optional(text),
          role: text,
          topic: optional(text),
          photo: optional(photo),
          link: optional(link),
        }),
      ),
    }),
    training: object({
      heading: text,
      facilitationHeading: text,
      facilitation: list(object({ role: text, organisation: text, period: text, text }), {
        min: 0,
      }),
      fellowshipsHeading: text,
    }),
    invitation: object({ heading: text, text, button: text }),
  }),
  insights: object({
    seo,
    heading: text,
    intro: text,
    photo: optional(photo),
    readAllLabel: text,
    empty: object({ heading: text, text }),
  }),
  contact: object({
    seo,
    heading: text,
    intro: text,
    photo,
    reach: object({ heading: text, text }),
    enquiry: object({ heading: text, text, types: list(object({ id, label: text })) }),
    collaboration: object({ heading: text, items: list(titleAndText) }),
  }),
  privacy: object({
    seo,
    heading: text,
    intro: text,
    sections: list(object({ heading: text, text })),
  }),
};

export type Initiative = Infer<typeof initiative>;
export type CaseStudy = Infer<typeof caseStudy>;
export type Experience = Infer<typeof experience>;
export type { SitePhoto } from "./schema";

export const settings = schemas.settings.read(settingsJson, "Site settings");
export const home = schemas.home.read(homeJson, "Home");
export const about = schemas.about.read(aboutJson, "About");
export const insights = schemas.insights.read(insightsJson, "Insights");
export const privacy = schemas.privacy.read(privacyJson, "Privacy");

const workContent = schemas.work.read(workJson, "My Work");
const workIds = new Set<string>();
const workGroup = (group: typeof workContent.founded) => ({
  ...group,
  items: withIds(group.items, (item) => item.name, workIds),
});
export const work = {
  ...workContent,
  founded: workGroup(workContent.founded),
  initiatives: workGroup(workContent.initiatives),
  partnerships: workGroup(workContent.partnerships),
  caseStudies: withIds(workContent.caseStudies, (item) => item.title, workIds),
};
export const allInitiatives: Initiative[] = [
  ...work.founded.items,
  ...work.initiatives.items,
  ...work.partnerships.items,
];

const speakingContent = schemas.speaking.read(speakingJson, "Speaking & Engagements");
export const speaking = {
  ...speakingContent,
  engagements: {
    ...speakingContent.engagements,
    items: withIds(speakingContent.engagements.items, (item) => item.event),
  },
};

const contactContent = schemas.contact.read(contactJson, "Contact");
export const contact = {
  ...contactContent,
  enquiry: {
    ...contactContent.enquiry,
    types: withIds(contactContent.enquiry.types, (item) => item.label),
  },
};

/** The page addresses are fixed; only the labels are edited in the CMS. */
export const navigation = [
  { label: settings.menu.home, href: "/" },
  { label: settings.menu.about, href: "/about" },
  { label: settings.menu.work, href: "/work" },
  { label: settings.menu.speaking, href: "/speaking" },
  { label: settings.menu.insights, href: "/insights" },
  { label: settings.menu.contact, href: "/contact" },
];

export type NavigationItem = (typeof navigation)[number];
