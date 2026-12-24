import type { Post } from "@/lib/content/posts";
import { postPath } from "@/lib/content/format";
import { site } from "@/lib/site";
import { absoluteUrl } from "./metadata";

/**
 * JSON-LD builders. Every value here is visible on the site and comes from the approved
 * content guide. Do not add sameAs profiles, awards or organisations that are not confirmed.
 */

const PERSON_ID = `${site.url}/#person`;
const WEBSITE_ID = `${site.url}/#website`;

export function personSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    url: absoluteUrl("/"),
    description:
      "Nigerian entrepreneur, development practitioner and technology ecosystem builder, Founder and CEO of YandyTech Community and Founder and Chairman of Navis Green Ltd.",
    nationality: { "@type": "Country", name: "Nigeria" },
    jobTitle: ["Founder and Chief Executive Officer", "Founder and Chairman"],
    worksFor: [
      { "@type": "Organization", name: "YandyTech Community", url: "https://yandytech.org/" },
      { "@type": "Organization", name: "Navis Green Ltd", url: "https://navisgreen.com" },
    ],
    knowsAbout: [
      "Technology ecosystem building",
      "Workforce development",
      "Social entrepreneurship",
      "Sustainable development",
    ],
    sameAs: [site.linkedin],
    ...(site.portrait ? { image: absoluteUrl(site.portrait.src) } : {}),
  };
}

/** About page: a ProfilePage whose main subject is the Person. */
export function profilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${absoluteUrl("/about")}#profile`,
    url: absoluteUrl("/about"),
    name: `About ${site.name}`,
    inLanguage: site.language,
    isPartOf: { "@id": WEBSITE_ID },
    // The full Person record is in the site-wide graph (app/layout.tsx); this points to it.
    mainEntity: { "@id": PERSON_ID },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl("/"),
    name: site.name,
    description: site.description,
    inLanguage: site.language,
    publisher: { "@id": PERSON_ID },
  };
}

export function siteGraph() {
  return { "@context": "https://schema.org", "@graph": [personSchema(), websiteSchema()] };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function articleGraph(post: Post) {
  const url = absoluteUrl(postPath(post.slug));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.updated ?? post.date,
        inLanguage: site.language,
        articleSection: post.category,
        ...(post.tags.length ? { keywords: post.tags.join(", ") } : {}),
        mainEntityOfPage: url,
        url,
        author: {
          "@type": "Person",
          "@id": PERSON_ID,
          name: post.author,
          url: absoluteUrl("/about"),
        },
        publisher: { "@id": PERSON_ID },
        isPartOf: { "@id": WEBSITE_ID },
        ...(post.cover ? { image: [absoluteUrl(post.cover.src)] } : {}),
      },
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Insights", path: "/insights" },
        { name: post.title, path: postPath(post.slug) },
      ]),
    ],
  };
}
