import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { PageHeader } from "@/components/sections/PageHeader";
import { RecognitionList } from "@/components/sections/RecognitionList";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { OptimisedImage } from "@/components/ui/OptimisedImage";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo/metadata";
import { profilePageSchema } from "@/lib/seo/structured-data";
import { aboutParagraphs, biographies, experience, site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "About Mohammed Bayero Yayandi: a Nigerian development practitioner and entrepreneur working at the intersection of technology, youth development, enterprise and social impact.",
  path: "/about",
  type: "profile",
});

export default function AboutPage() {
  const [opening, ...rest] = aboutParagraphs;
  const portrait = site.portrait;
  return (
    <>
      <JsonLd data={profilePageSchema()} />
      <PageHeader title="About">
        Development practitioner, entrepreneur, and founder of YandyTech Community and Navis Green
        Ltd.
      </PageHeader>

      <section aria-label="Biography" className="bg-white">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className={portrait ? "lg:col-span-7" : "lg:col-span-8 lg:col-start-3"}>
            <p className="text-[clamp(1.125rem,1.05rem+0.35vw,1.3125rem)] leading-[1.55] tracking-[-0.012em]">
              {opening}
            </p>
            <div className="mt-8 space-y-6 text-base leading-[1.8] text-[#2c3033]">
              {rest.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </div>
          {portrait ? (
            <figure className="lg:col-span-5">
              <div className="aspect-[4/5] overflow-hidden rounded-[3px] bg-line lg:sticky lg:top-8">
                <OptimisedImage
                  src={portrait.src}
                  alt={portrait.alt}
                  width={portrait.width}
                  height={portrait.height}
                  sizes="(min-width: 1024px) 36vw, 92vw"
                  position={portrait.position}
                  quality={90}
                  className="h-full w-full object-cover"
                />
              </div>
            </figure>
          ) : null}
        </Container>
      </section>

      <section aria-labelledby="experience-heading" className="border-t border-line bg-ivory">
        <Container className="py-16 sm:py-20 lg:py-24">
          <SectionHeading id="experience-heading" title="Selected professional experience" />
          <div className="mt-10 md:mt-14">
            <ExperienceTimeline items={experience} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="recognition-heading" className="on-dark bg-ash text-white">
        <Container className="py-16 sm:py-20 lg:py-24">
          <SectionHeading id="recognition-heading" title="Selected recognition" />
          <div className="mt-10 md:mt-14">
            <RecognitionList />
          </div>
        </Container>
      </section>

      <section aria-labelledby="bio-heading" className="bg-white">
        <Container className="py-16 sm:py-20 lg:py-24">
          <SectionHeading id="bio-heading" title="Biography for event organisers">
            Ready-to-use text for programmes, introductions and speaker pages.
          </SectionHeading>
          <div className="mt-10 grid gap-10 md:mt-14 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col border-t border-ink/80 pt-6">
              <h3 className="font-sans text-base font-medium text-forest">Short biography</h3>
              <p className="mt-4 text-[#2c3033]">{biographies.short}</p>
              <div className="mt-auto pt-6">
                <CopyButton text={biographies.short} label="Copy short biography" />
              </div>
            </div>
            <div className="flex flex-col border-t border-ink/80 pt-6">
              <h3 className="font-sans text-base font-medium text-forest">One-line biography</h3>
              <p className="mt-4 text-[#2c3033]">{biographies.oneLine}</p>
              <div className="mt-auto pt-6">
                <CopyButton text={biographies.oneLine} label="Copy one-line biography" />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
