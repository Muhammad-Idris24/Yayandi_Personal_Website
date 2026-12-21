import type { Metadata } from "next";
import { AreasOfWork } from "@/components/sections/AreasOfWork";
import { CallToAction } from "@/components/sections/CallToAction";
import { FeaturedInitiatives } from "@/components/sections/FeaturedInitiatives";
import { Hero } from "@/components/sections/Hero";
import { InsightsPreview } from "@/components/sections/InsightsPreview";
import { getPublishedPosts } from "@/lib/content/posts";
import { pageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const posts = getPublishedPosts();
  return (
    <>
      <Hero />
      <AreasOfWork />
      <FeaturedInitiatives />
      <InsightsPreview posts={posts} />
      <CallToAction />
    </>
  );
}
