/**
 * Site-wide facts and launch copy.
 *
 * Everything in this file comes from the approved content guide (docs/BUILD_PROMPT.md, Section 5).
 * Do not add facts, dates, metrics or quotations here without Mohammed Bayero Yayandi's approval.
 * Items that must be confirmed before launch are listed in docs/DEVELOPER_HANDOFF.md.
 */

export const site = {
  url: "https://yayandi.com",
  name: "Mohammed Bayero Yayandi",
  shortName: "Yayandi",
  tagline: "Technology, opportunity and resilient communities",
  title: "Mohammed Bayero Yayandi — Founder, Entrepreneur & Technology Ecosystem Builder",
  description:
    "Mohammed Bayero Yayandi is a Nigerian entrepreneur, development practitioner, technology ecosystem builder, Founder and CEO of YandyTech Community and Founder and Chairman of Navis Green Ltd.",
  locale: "en_GB",
  language: "en-GB",
  emails: ["yayandi@yandytech.org", "yayandybayero@gmail.com"],
  linkedin: "https://www.linkedin.com/in/mohammed-bayero-yayandi/",
  /**
   * Portrait, supplied by the site owner on 2026-12-21 (public/images/portrait.jpg).
   * The file is the supplied photo at full size with light, whole-image tone correction only
   * (see docs/DECISIONS.md, ADR-010). Nothing about the subject was retouched.
   * To replace it: put the new file in public/images/, then update src, width and height here.
   * Used on the About page and on the social sharing card. `position` is the CSS object-position
   * that controls the crop inside its frame.
   * Set the whole value to `null` to return to the text-only layout.
   */
  portrait: {
    src: "/images/portrait.jpg",
    width: 1717,
    height: 2576,
    alt: "Mohammed Bayero Yayandi, smiling with arms folded",
    position: "50% 18%",
  } as null | {
    src: string;
    width: number;
    height: number;
    alt: string;
    position?: string;
  },
} as const;

/**
 * Photographs used on the site. Every file appears on exactly one page.
 * All were supplied by the site owner on 2026-12-21 and saved to public/images/ resized, cropped
 * and with camera/location metadata removed. Captions describe only what is visible in the photo
 * (banners, signs, name plates) and should be confirmed by Yayandi before launch.
 */
export type SitePhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  position?: string;
};

export const photos = {
  /** Home page hero. */
  hero: {
    src: "/images/hero-bench-laptop.jpg",
    width: 1665,
    height: 1350,
    alt: "Mohammed Bayero Yayandi on a park bench, holding a laptop and looking to one side",
    position: "52% 50%",
  },
  /** Home page, "Engagements". */
  homeEngagements: [
    {
      src: "/images/cop31-panel.jpg",
      width: 2000,
      height: 1511,
      alt: "Mohammed Bayero Yayandi speaking on a panel, gesturing as other panellists listen",
      caption: "Speaking at the Just Transition Pavilion, COP31, Antalya.",
    },
    {
      src: "/images/roundtable.jpg",
      width: 2000,
      height: 1500,
      alt: "Mohammed Bayero Yayandi speaking into a microphone at a table with other participants",
      caption: "Contributing to a roundtable discussion.",
    },
    {
      src: "/images/cop31-antalya.jpg",
      width: 2000,
      height: 1500,
      alt: "Mohammed Bayero Yayandi standing beside a large COP31 Türkiye Antalya sign",
      caption: "At COP31 in Antalya, Türkiye.",
    },
  ],
  /** About page, recognition section. */
  award: {
    src: "/images/youth-spotlight-award.jpg",
    width: 1601,
    height: 2000,
    alt: "The Youth Spotlight Award, a glass plaque in a presentation box",
  },
  /** About page, biography for event organisers. */
  press: {
    src: "/images/press-headshot.jpg",
    width: 1601,
    height: 2000,
    alt: "Headshot of Mohammed Bayero Yayandi outdoors, wearing glasses and a patterned cap",
  },
  /** Speaking & Engagements page, one per entry in `engagements`. */
  speaking: {
    cop31: {
      src: "/images/cop31-nigeria-pavilion.jpg",
      width: 2000,
      height: 1500,
      alt: "Mohammed Bayero Yayandi in front of the Nigeria pavilion at COP31",
      caption: "At the Nigeria pavilion, COP31.",
    },
    csoDialogue: {
      src: "/images/cso-un-dialogue.jpg",
      width: 2000,
      height: 1500,
      alt: "Mohammed Bayero Yayandi seated in a conference hall behind a #CSODialogueUN sign",
    },
    festival: {
      src: "/images/yandytech-community-fest.jpg",
      width: 2000,
      height: 1500,
      alt: "Mohammed Bayero Yayandi seated on an outdoor stage in conversation with a host",
    },
    civicTechLab: {
      src: "/images/civic-tech-lab-nairobi.jpg",
      width: 2000,
      height: 1500,
      alt: "Mohammed Bayero Yayandi standing beside a Civic Tech Lab banner",
    },
    coy21: {
      src: "/images/coy21-stage.jpg",
      width: 2000,
      height: 1500,
      alt: "Mohammed Bayero Yayandi in front of a COY21 conference backdrop",
    },
  },
  /** Insights page header. */
  insights: {
    src: "/images/cso-dialogue-desk.jpg",
    width: 2000,
    height: 1500,
    alt: "Mohammed Bayero Yayandi at a conference desk with a laptop",
  },
  /** Contact page header. */
  contact: {
    src: "/images/at-desk.jpg",
    width: 2000,
    height: 2000,
    alt: "Mohammed Bayero Yayandi smiling at his desk",
    position: "50% 30%",
  },
} satisfies Record<string, SitePhoto | SitePhoto[] | Record<string, SitePhoto>>;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "My Work", href: "/work" },
  { label: "Speaking & Engagements", href: "/speaking" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const home = {
  name: "M. B. Yayandi",
  roles: ["Founder", "Entrepreneur", "Development Practitioner"],
  headline: ["Building ecosystems.", "Expanding opportunities.", "Transforming communities."],
  intro:
    "I’m Mohammed Bayero Yayandi. I work at the intersection of technology, workforce development, entrepreneurship and sustainable development to build institutions, empower people and advance inclusive economic opportunities.",
  positions: ["Founder & CEO, YandyTech Community", "Founder & Chairman, Navis Green Ltd"],
  primaryCta: { label: "Explore my work", href: "/work" },
  secondaryCta: { label: "Get to know me", href: "/about" },
  collaboration: {
    heading: "Let’s turn ideas into meaningful impact.",
    text: "Interested in speaking, research, programme design or collaboration? I welcome conversations with people working towards inclusive development.",
  },
};

/**
 * "Leadership in action" figures on the home page. Only entries with `confirmed: true` are shown.
 * Each figure must match a public source or be confirmed by Yayandi before it is switched on.
 */
export const impactFigures: { value: string; label: string; confirmed: boolean }[] = [
  { value: "2018", label: "Building YandyTech Community since", confirmed: true },
  {
    // Source: https://yandytech.org/jobberman (YandyTech M&E), checked 2026-12-24.
    // The site audit quoted 143,844, which that page does not support: it reports 75,023 trained in
    // 2026 and, separately, 68,533 mobilised (not trained) in 2025.
    value: "75,023",
    label: "Participants trained through the Jobberman partnership, April–November 2026",
    confirmed: true,
  },
  { value: "02", label: "Organisations founded", confirmed: true },
  {
    // From the site audit. No public source found: set to true once Yayandi confirms it.
    value: "18",
    label: "Northern states with informal education partnerships through YandyTech",
    confirmed: false,
  },
];

/** Each relationship is described exactly; none of these institutions is presented as a partner. */
export const affiliations = [
  { name: "Global Citizen", relationship: "Marketing and Reward Associate / Fellow, 2021–2022" },
  {
    name: "United Network of Young Peacebuilders",
    relationship: "Member, Pool of Trainers, 2023–2025",
  },
  { name: "UNESCO-APCEIU", relationship: "Fellow" },
  { name: "Human Rights Watch", relationship: "Research Assistant, 2019" },
  {
    name: "British Council",
    relationship: "Selected among the 75 Most Inspiring Stories, British Council Nigeria",
  },
  {
    name: "Oxfam in Nigeria",
    relationship: "Youth Spotlight Award, with Nigeria Youth SDGs, 2023",
  },
] as const;

export const areasOfWork = [
  {
    title: "Technology, innovation & digital transformation",
    text: "Making digital tools, responsible AI and inclusive innovation more useful and accessible to people, institutions and communities.",
  },
  {
    title: "Decent work, entrepreneurship & economic inclusion",
    text: "Connecting skills development, enterprise support and access to opportunities with meaningful pathways to decent work.",
  },
  {
    title: "Community resilience & sustainable development",
    text: "Exploring community-led responses to digital harms, democratic challenges, climate risks and social exclusion.",
  },
] as const;

export const aboutParagraphs = [
  "I am a Nigerian development practitioner and entrepreneur working at the intersection of technology, youth development, enterprise and social impact. I founded YandyTech Community in 2018 to help young people and underserved communities access the knowledge, tools and opportunities they need to shape their own futures. I am also the Founder and Chairman of Navis Green Ltd, a diversified Nigerian enterprise developing commercially sustainable solutions across agritech, logistics, sustainability, market expansion, venture development and related business services.",
  "My experience spans digital transformation, research and data analytics, programme design and implementation, training and facilitation, digital rights and advocacy, peacebuilding and organisational development. I have worked with civil society organisations, public institutions, development partners and grassroots communities to translate ambitious ideas into practical interventions.",
  "This website is my space to reflect, share lessons from practice, ask difficult questions and connect with people working towards a more inclusive and sustainable future. The views expressed in my personal articles are my own.",
] as const;

/**
 * About page, "My journey and philosophy". Assembled from facts already on the site.
 * First-person wording: to be approved, and ideally personalised, by Yayandi.
 */
export const journey = {
  steps: [
    {
      period: "2018",
      title: "Why I founded YandyTech Community",
      text: "The starting point was access. I founded YandyTech Community to help young people and underserved communities reach the knowledge, tools and opportunities they need to shape their own futures.",
    },
    {
      period: "2019–2025",
      title: "Becoming an ecosystem builder",
      text: "Alongside YandyTech, I supported disability rights research at Human Rights Watch, advocacy campaigns at Global Citizen, digital economy strategy at Natview and youth peacebuilding training with UNOY. That work brought me together with civil society, public institutions, development partners and grassroots communities.",
    },
    {
      period: "2025",
      title: "Why I founded Navis Green",
      text: "I founded Navis Green Ltd to develop commercially sustainable solutions across agritech, logistics, sustainability, market expansion and venture development, with a focus on responsible growth and long-term value.",
    },
  ],
  belief:
    "I believe technology is most meaningful when it solves problems that people actually experience.",
  philosophy:
    "My approach brings together research, community engagement, partnership development and practical experimentation. I am particularly interested in how technology and public-interest innovation can expand economic opportunity, strengthen institutions and support more resilient communities.",
  identities: [
    { title: "The Institution Builder", text: "YandyTech Community and Navis Green Ltd." },
    {
      title: "The Ecosystem Builder",
      text: "Technology, entrepreneurship, workforce development and innovation.",
    },
    {
      title: "The Development Practitioner",
      text: "Economic inclusion, community resilience and sustainable development.",
    },
    {
      title: "The Thought Leader",
      text: "Research, public policy, writing, speaking and global engagements.",
    },
  ],
} as const;

export const education = {
  // TIME-SENSITIVE: education status must be confirmed by Yayandi before launch.
  items: [
    {
      status: "In progress",
      title: "Bachelor of Science in Computer Science",
      institution: "Ahmadu Bello University, Zaria (Distance Learning Centre)",
    },
    {
      status: "Completed",
      title: "Higher National Diploma in Mineral and Petroleum Resources Engineering",
      institution: "Kaduna Polytechnic",
    },
  ],
  text: "I see learning as a lifelong responsibility, not simply a collection of qualifications.",
} as const;

/** Files offered to event organisers. The PDF is generated from scripts/media-kit/. */
export const mediaKit = {
  pdf: "/downloads/mohammed-bayero-yayandi-media-kit.pdf",
  headshot: "/images/press-headshot.jpg",
} as const;

export const biographies = {
  short:
    "Mohammed Bayero Yayandi is a Nigerian development practitioner, technology and innovation ecosystem builder, Founder and Chief Executive Officer of YandyTech Community, and Founder and Chairman of Navis Green Ltd. His work spans digital transformation, youth economic inclusion, entrepreneurship, sustainable enterprise and community resilience. He has experience in programme design, research, capacity-building, advocacy, partnership development and inclusive innovation, and is pursuing a BSc in Computer Science at Ahmadu Bello University, Zaria.",
  oneLine:
    "Mohammed Bayero Yayandi is a development practitioner and entrepreneur, Founder and CEO of YandyTech Community and Founder and Chairman of Navis Green Ltd, working at the intersection of technology, youth economic inclusion, enterprise and community resilience.",
};

export type Experience = {
  role: string;
  organisation: string;
  period: string;
  current: boolean;
  text: string;
};

export const experience: Experience[] = [
  {
    role: "Founder & Chief Executive Officer",
    organisation: "YandyTech Community",
    period: "2018–present",
    current: true,
    text: "Institution building, strategic partnerships, programme leadership, youth development and technology-driven social impact.",
  },
  {
    role: "Founder & Chairman",
    organisation: "Navis Green Ltd",
    period: "2025–present",
    current: true,
    text: "Strategic leadership, governance, partnerships and enterprise development across agritech, logistics, sustainability, market expansion, venture development and business solutions.",
  },
  {
    role: "Independent Consultant",
    organisation: "International Resilience Evaluation & Governance Systems (IREGS World)",
    period: "2026",
    current: false,
    text: "Digital development, capacity-building frameworks, research, MEL and technology-enabled resilience.",
  },
  {
    role: "Member, Pool of Trainers",
    organisation: "United Network of Young Peacebuilders (UNOY)",
    period: "2023–2025",
    current: false,
    text: "Youth peacebuilding training, facilitation and advocacy.",
  },
  {
    role: "Technical Advisor / Digital Transformation Consultant",
    organisation: "Natview Technology and Natview Foundation for Technology Innovation",
    period: "2022–2023",
    current: false,
    text: "Digital economy strategy, capacity assessment, stakeholder engagement and staff development.",
  },
  {
    role: "Marketing and Reward Associate / Fellow",
    organisation: "Global Citizen",
    period: "2021–2022",
    current: false,
    text: "Advocacy campaigns, digital engagement and programme support.",
  },
  {
    role: "Research Assistant",
    organisation: "Human Rights Watch",
    period: "2019",
    current: false,
    text: "Research support, interviews and stakeholder engagement on disability rights.",
  },
];

/** Awards and selections. Dates appear only where the content guide supplies them. */
export const recognition = [
  { title: "Youth Spotlight Award", by: "Nigeria Youth SDGs and Oxfam in Nigeria", year: "2023" },
  { title: "Unsung Hero Award", by: "Aspilos Foundation", year: "2020" },
  {
    title: "Selected among the 75 Most Inspiring Stories",
    by: "British Council Nigeria",
    year: null,
  },
] as const;

/** Fellowships are listed separately so they are not presented as awards. */
export const fellowships = [
  "BeyGOOD Global Citizen Fellow",
  "UNESCO-APCEIU Fellow",
  "RiseUp Fellow",
] as const;

export type Initiative = {
  id: string;
  name: string;
  group: "founded" | "initiative" | "partnership";
  description: string;
  role?: string;
  url: string;
  featured?: boolean;
  homeSummary?: string;
};

export const initiativeGroups: Record<Initiative["group"], { heading: string; intro: string }> = {
  founded: {
    heading: "Organisations I founded",
    intro: "The two institutions I founded and continue to lead.",
  },
  initiative: {
    heading: "Programmes and initiatives",
    intro:
      "Selected programmes, labs and networks connected to my work. Each speaks in its own institutional voice on its own website.",
  },
  partnership: {
    heading: "Partnerships through YandyTech Community",
    intro: "Work delivered by YandyTech Community alongside wider programmes and partners.",
  },
};

export const initiatives: Initiative[] = [
  {
    id: "yandytech-community",
    name: "YandyTech Community",
    group: "founded",
    description:
      "Founded in 2018, YandyTech Community is a Nigerian youth-led non-profit organisation advancing technology-driven community development.",
    role: "Founder and CEO. I lead institutional strategy, partnerships, programme design and organisational development.",
    url: "https://yandytech.org/",
    featured: true,
    homeSummary:
      "A Nigerian youth-led non-profit advancing technology-driven community development.",
  },
  {
    id: "navis-green",
    name: "Navis Green Ltd",
    group: "founded",
    description:
      "A diversified Nigerian enterprise focused on commercially viable and responsible solutions across agritech, logistics, sustainability, market expansion, venture development and related business services.",
    role: "Founder and Chairman. I provide strategic direction, governance and partnership leadership, focused on responsible growth and long-term value creation.",
    url: "https://navisgreen.com",
    featured: true,
    homeSummary:
      "A diversified Nigerian enterprise building commercially viable and responsible solutions.",
  },
  {
    id: "dwelab",
    name: "Decent Work & Entrepreneurship Lab (DWELab)",
    group: "initiative",
    description:
      "Supporting young people and entrepreneurs through work-readiness, skills development, entrepreneurship support and pathways towards productive livelihoods.",
    url: "https://yandytech.org/dwelabs",
    featured: true,
    homeSummary:
      "Work-readiness, skills and entrepreneurship support towards productive livelihoods.",
  },
  {
    id: "yif",
    name: "YandyTech Innovation Fund (YIF)",
    group: "initiative",
    description:
      "Supporting emerging entrepreneurs as they develop, test and strengthen ideas that respond to real community and economic needs.",
    url: "https://yandytech.org/yif",
    featured: true,
    homeSummary: "Backing emerging entrepreneurs as they develop, test and strengthen ideas.",
  },
  {
    id: "solutionlab",
    name: "SolutionLab",
    group: "initiative",
    description:
      "An innovation space exploring applied research and practical technology solutions, including educational technology, artificial intelligence and digital public-interest applications.",
    url: "https://solutionlab.ng/",
    featured: true,
    homeSummary: "An innovation space for applied research and practical technology solutions.",
  },
  {
    id: "tech4peace",
    name: "Tech4Peace & Citizen Lab",
    group: "initiative",
    description:
      "Exploring the role of technology, digital literacy, community-led peacebuilding and civic participation in strengthening peaceful and resilient societies.",
    url: "https://yandytech.org/tech4peace",
  },
  {
    id: "ye-can",
    name: "Youth for Environment and Climate Action Network (YE-CAN)",
    group: "initiative",
    description:
      "Engaging young people in climate action, environmental responsibility and locally grounded approaches to resilience through YE-CAN.",
    url: "https://ye-can.org/",
  },
  {
    id: "muryanmu",
    name: "Muryanmu (Our Voice)",
    group: "initiative",
    description:
      "Exploring trustworthy civic information, media and information literacy, and meaningful community participation through a civic technology initiative.",
    url: "https://muryanmu.org/",
  },
  {
    id: "jobberman",
    name: "Jobberman partnership",
    group: "partnership",
    description:
      "Through YandyTech Community, contributing to accessible soft-skills, entrepreneurship and workplace readiness training for young people seeking economic opportunities.",
    url: "https://yandytech.org/jobberman",
  },
  {
    id: "3mtt",
    name: "3 Million Technical Talent (3MTT)",
    group: "partnership",
    description:
      "Supporting community engagement and technical learning pathways through YandyTech Community’s work with the 3MTT programme.",
    url: "https://yandytech.org/3mtt",
  },
];

export type CaseStudy = {
  id: string;
  title: string;
  themes: string[];
  figure: { value: string; label: string };
  intro: string;
  challenge: string;
  contribution: string;
  results: string[];
  /** Shown only when supplied. Must come from Yayandi: do not draft lessons on his behalf. */
  lessons?: string;
  source: string;
  link: { label: string; href: string };
};

/** Work page case studies. Add one per major initiative as its results and lessons are confirmed. */
export const caseStudies: CaseStudy[] = [
  {
    id: "jobberman-case-study",
    title: "Expanding economic opportunities for young Nigerians",
    themes: ["Workforce development", "Employability", "Economic inclusion"],
    figure: {
      value: "75,023",
      label: "Participants trained through YandyTech’s Jobberman partnership, April–November 2026",
    },
    intro:
      "Through YandyTech Community’s partnership with Jobberman, our work has supported young people in developing workplace readiness, entrepreneurship and soft skills for economic participation.",
    challenge:
      "Young people seeking economic opportunities need accessible training in soft skills, entrepreneurship and workplace readiness.",
    contribution: "Institutional leadership, strategic partnerships and programme oversight.",
    results: [
      "75,023 people trained between April and November 2026.",
      "70% of those trained were women and 5% were people with disabilities.",
      "68,533 people mobilised between May and December 2025.",
    ],
    source: "Programme results reported by YandyTech Community’s monitoring and evaluation team.",
    link: { label: "Explore the programme", href: "https://yandytech.org/jobberman" },
  },
];

export type Engagement = {
  id: string;
  event: string;
  date: string;
  location?: string;
  host?: string;
  role: string;
  topic?: string;
  photo: SitePhoto;
  link?: { label: string; href: string };
};

/**
 * Speaking & Engagements page, newest first. Every detail was read from the event's own slide,
 * banner or badge in the owner's photographs. Leave a field out if it is not known.
 */
export const engagements: Engagement[] = [
  {
    id: "cso-un-dialogue-2026",
    event: "CSO–UN Dialogue on Peacebuilding",
    date: "14–15 December 2026",
    role: "Participant, representing YandyTech Community",
    topic: "Peacebuilding",
    photo: photos.speaking.csoDialogue,
  },
  {
    id: "cop31-just-transition",
    event: "COP31, Just Transition Pavilion",
    date: "14 November 2026",
    location: "Antalya, Türkiye",
    host: "African Women and Youth Climate Centre (AFRYWOCC)",
    role: "Panel speaker, as Founder and Chairman of Navis Green Ltd",
    topic:
      "Just Transition and the Future of Work for Young People: Skills, Inclusion, and Decent Work",
    photo: photos.speaking.cop31,
  },
  {
    id: "coy21",
    event: "COY21, the 21st Conference of Children and Youth on Climate Change",
    date: "2026",
    location: "Türkiye",
    host: "YOUNGO",
    role: "Delegate",
    topic: "Youth and climate change",
    photo: photos.speaking.coy21,
  },
  {
    id: "civic-tech-lab-2026",
    event: "Civic Tech Lab: In-Person Convening & Co-Creation Workshop",
    date: "4–7 August 2026",
    location: "Nairobi, Kenya",
    host: "Digital Democracy Initiative",
    role: "Participant",
    topic: "Co-creating civic technology for inclusive participation",
    photo: photos.speaking.civicTechLab,
  },
  {
    id: "yandytech-community-fest-2026",
    event: "YandyTech Community Fest 2026",
    date: "2026",
    host: "YandyTech Community",
    role: "On-stage conversation, as Founder and CEO",
    photo: photos.speaking.festival,
    link: { label: "About the festival", href: "https://yandytech.org/festival/" },
  },
];

/** Enquiry form categories. `id` is used in links such as /contact?enquiry=speaking#enquiry. */
export const enquiryTypes = [
  { id: "speaking", label: "Speaking" },
  { id: "consultancy", label: "Consultancy" },
  { id: "partnerships", label: "Strategic partnerships" },
  { id: "media", label: "Media interview" },
  { id: "general", label: "General enquiry" },
] as const;

export const collaborationAreas = [
  {
    title: "Speaking & facilitation",
    text: "Keynotes, panel discussions, workshops and practical learning sessions on technology, workforce development, innovation, civic engagement and leadership.",
  },
  {
    title: "Advisory & consultancy",
    text: "Programme design, digital transformation, youth economic inclusion, research and monitoring, evaluation and learning, and capacity-building.",
  },
  {
    title: "Strategic collaboration",
    text: "Partnerships with organisations, researchers, public institutions and ecosystem builders working on inclusive and sustainable development.",
  },
] as const;

export const contactCopy = [
  "I welcome thoughtful conversations, speaking invitations and collaborative opportunities aligned with my work.",
  "For professional inquiries, please email me with a brief introduction, the purpose of your message and any relevant dates or documents.",
] as const;

export const insightsIntro = {
  heading: "Ideas & perspectives",
  text: "Reflections from practice on technology, economic inclusion, community resilience and leadership.",
};

/**
 * Approved article categories. Keep in sync with the `category` select in .pages.yml.
 * Add "Community Resilience" to both places when the first relevant article is published.
 */
export const categories = [
  "Technology & Innovation",
  "Economic Inclusion",
  "Leadership & Development",
] as const;

export function hostnameOf(url: string): string {
  return new URL(url).hostname.replace(/^www\./, "");
}
