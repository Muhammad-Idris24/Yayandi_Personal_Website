import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { CaseStudyPanel } from "@/components/sections/CaseStudyPanel";
import { PageHeader } from "@/components/sections/PageHeader";
import { WorkCard } from "@/components/sections/WorkCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo/metadata";
import { work } from "@/lib/content/site";

export const metadata: Metadata = pageMetadata({
  ...work.seo,
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHeader title={work.heading}>{work.intro}</PageHeader>

      <section aria-labelledby="founded-heading" className="bg-ivory">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="founded-heading" title={work.founded.heading}>
            {work.founded.intro}
          </SectionHeading>
          <div className="mt-6 grid gap-8 md:mt-8 lg:grid-cols-2 lg:gap-10">
            {work.founded.items.map((item) => (
              <WorkCard key={item.id} item={item} prominent />
            ))}
          </div>
        </Container>
      </section>

      {work.caseStudies.map((study) => (
        <CaseStudyPanel key={study.id} study={study} />
      ))}

      <section aria-labelledby="initiatives-heading" className="bg-white">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="initiatives-heading" title={work.initiatives.heading}>
            {work.initiatives.intro}
          </SectionHeading>
          <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-8 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-10">
            {work.initiatives.items.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="partnerships-heading" className="border-t border-line bg-ivory">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="partnerships-heading" title={work.partnerships.heading}>
            {work.partnerships.intro}
          </SectionHeading>
          <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 md:mt-8 lg:gap-x-12">
            {work.partnerships.items.map((item) => (
              <WorkCard key={item.id} item={item} />
            ))}
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
