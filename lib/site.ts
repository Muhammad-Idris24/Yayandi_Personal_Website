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
  title: "Mohammed Bayero Yayandi — Technology, opportunity and resilient communities",
  description:
    "Mohammed Bayero Yayandi is a Nigerian development practitioner and entrepreneur, Founder and CEO of YandyTech Community, and Founder and Chairman of Navis Green Ltd. Explore his work, insights and opportunities for collaboration.",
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
    src: "/images/hero-bench.jpg",
    width: 1895,
    height: 1706,
    alt: "Mohammed Bayero Yayandi working on a laptop on a park bench",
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
  /** Work page, "From events and convenings". */
  workEngagements: [
    {
      src: "/images/yandytech-community-fest.jpg",
      width: 2000,
      height: 1500,
      alt: "Mohammed Bayero Yayandi seated on an outdoor stage in conversation with a host",
      caption: "On stage at the YandyTech Community Fest.",
    },
    {
      src: "/images/civic-tech-lab-nairobi.jpg",
      width: 2000,
      height: 1500,
      alt: "Mohammed Bayero Yayandi standing beside a Civic Tech Lab banner",
      caption: "At the Civic Tech Lab convening in Nairobi, Kenya.",
    },
    {
      src: "/images/coy21-stage.jpg",
      width: 2000,
      height: 1500,
      alt: "Mohammed Bayero Yayandi in front of a COY21 conference backdrop",
      caption: "At COY21, the 21st Conference of Children and Youth on Climate Change.",
    },
  ],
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
} satisfies Record<string, SitePhoto | SitePhoto[]>;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
] as const;

export const home = {
  headline: "Building technology ecosystems that expand opportunity.",
  intro:
    "I’m Mohammed Bayero Yayandi, a development practitioner and technology and innovation ecosystem builder, Founder and CEO of YandyTech Community, and Founder and Chairman of Navis Green Ltd. My work connects digital transformation, youth economic inclusion, entrepreneurship, sustainable enterprise and community resilience across Nigeria and beyond.",
  primaryCta: { label: "Read my insights", href: "/insights" },
  secondaryCta: { label: "Get to know me", href: "/about" },
  collaboration: {
    heading: "Let’s turn ideas into meaningful impact.",
    text: "Interested in speaking, research, programme design or collaboration? I welcome conversations with people working towards inclusive development.",
  },
};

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
  "I believe technology is most meaningful when it solves problems that people actually experience. My approach brings together research, community engagement, partnership development and practical experimentation. I am particularly interested in how technology and public-interest innovation can expand economic opportunity, strengthen institutions and support more resilient communities.",
  // TIME-SENSITIVE: education status must be confirmed by Yayandi before launch.
  "I hold a Higher National Diploma in Mineral and Petroleum Resources Engineering from Kaduna Polytechnic and am currently pursuing a Bachelor of Science in Computer Science at Ahmadu Bello University, Zaria, through its Distance Learning Centre. I see learning as a lifelong responsibility, not simply a collection of qualifications.",
  "This website is my space to reflect, share lessons from practice, ask difficult questions and connect with people working towards a more inclusive and sustainable future. The views expressed in my personal articles are my own.",
] as const;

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
