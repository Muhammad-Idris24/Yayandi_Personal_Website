import type { Post } from "@/lib/content/posts";
import { postPath } from "@/lib/content/format";
import { about, home, settings } from "@/lib/content/site";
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
    name: settings.name,
    url: absoluteUrl("/"),
    description: settings.searchProfile.description,
    nationality: { "@type": "Country", name: "Nigeria" },
    jobTitle: settings.searchProfile.roles.map((role) => role.title),
    worksFor: settings.searchProfile.roles.map((role) => ({
      "@type": "Organization",
      name: role.organisation,
      url: role.url,
    })),
    knowsAbout: settings.searchProfile.expertise,
    sameAs: [settings.linkedin],
    image: absoluteUrl(about.portrait.src),
    // A person cannot have a `logo` in schema.org, but their brand can.
    brand: {
      "@type": "Brand",
      name: settings.name,
      logo: absoluteUrl("/brand/icon-512.png"),
    },
  };
}

/** About page: a ProfilePage whose main subject is the Person. */
export function profilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${absoluteUrl("/about")}#profile`,
    url: absoluteUrl("/about"),
    name: `About ${settings.name}`,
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
    name: settings.name,
    description: home.seo.description,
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
