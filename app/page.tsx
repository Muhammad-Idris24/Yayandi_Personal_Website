import type { Metadata } from "next";
import { Affiliations } from "@/components/sections/Affiliations";
import { AreasOfWork } from "@/components/sections/AreasOfWork";
import { CallToAction } from "@/components/sections/CallToAction";
import { FeaturedInitiatives } from "@/components/sections/FeaturedInitiatives";
import { Hero } from "@/components/sections/Hero";
import { ImpactFigures } from "@/components/sections/ImpactFigures";
import { PhotoStrip } from "@/components/sections/PhotoStrip";
import { InsightsPreview } from "@/components/sections/InsightsPreview";
import { getPublishedPosts } from "@/lib/content/posts";
import { pageMetadata } from "@/lib/seo/metadata";
import { home } from "@/lib/content/site";

export const metadata: Metadata = pageMetadata({
  ...home.seo,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const posts = getPublishedPosts();
  return (
    <>
      <Hero />
      <ImpactFigures />
      <AreasOfWork />
      <FeaturedInitiatives />
      <PhotoStrip
        id="engagements-heading"
        title={home.engagements.heading}
        photos={home.engagements.photos}
        link={{ label: home.engagements.linkLabel, href: "/speaking" }}
      />
      <Affiliations />
      <InsightsPreview posts={posts} />
      <CallToAction />
    </>
  );
}
