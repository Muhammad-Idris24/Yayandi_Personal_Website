import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { PhotoStrip } from "@/components/sections/PhotoStrip";
import { WorkCard } from "@/components/sections/WorkCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo/metadata";
import { initiativeGroups, initiatives, photos, type Initiative } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description:
    "Selected organisations, programmes and partnerships in Mohammed Bayero Yayandi's work, including YandyTech Community, Navis Green Ltd, DWELab, the YandyTech Innovation Fund and SolutionLab.",
  path: "/work",
});

function byGroup(group: Initiative["group"]) {
  return initiatives.filter((item) => item.group === group);
}

export default function WorkPage() {
  return (
    <>
      <PageHeader title="Selected work">
        Organisations, programmes and partnerships across technology, economic inclusion and
        community resilience.
      </PageHeader>

      <section aria-labelledby="founded-heading" className="bg-ivory">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="founded-heading" title={initiativeGroups.founded.heading}>
            {initiativeGroups.founded.intro}
          </SectionHeading>
          <div className="mt-6 grid gap-8 md:mt-8 lg:grid-cols-2 lg:gap-10">
            {byGroup("founded").map((item) => (
              <WorkCard key={item.id} item={item} prominent />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="initiatives-heading" className="bg-white">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="initiatives-heading" title={initiativeGroups.initiative.heading}>
            {initiativeGroups.initiative.intro}
          </SectionHeading>
          <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-8 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-10">
            {byGroup("initiative").map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="partnerships-heading" className="border-t border-line bg-ivory">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="partnerships-heading" title={initiativeGroups.partnership.heading}>
            {initiativeGroups.partnership.intro}
          </SectionHeading>
          <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-8 lg:gap-x-12">
            {byGroup("partnership").map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <PhotoStrip
        id="events-heading"
        title="From events and convenings"
        photos={photos.workEngagements}
        tone="white"
      />

      <CallToAction />
    </>
  );
}
