import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Journey } from "@/components/sections/Journey";
import { PageHeader } from "@/components/sections/PageHeader";
import { RecognitionList } from "@/components/sections/RecognitionList";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CopyButton } from "@/components/ui/CopyButton";
import { Figure } from "@/components/ui/Figure";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo/metadata";
import { profilePageSchema } from "@/lib/seo/structured-data";
import {
  aboutParagraphs,
  biographies,
  education,
  experience,
  mediaKit,
  photos,
  site,
} from "@/lib/site";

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
        <Container className="grid gap-8 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className={portrait ? "lg:col-span-7" : "lg:col-span-8 lg:col-start-3"}>
            <p className="justified text-base font-medium">{opening}</p>
            <div className="mt-5 space-y-4 text-base leading-[1.75] text-[#2c3033]">
              {rest.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="justified">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          {portrait ? (
            <Figure
              photo={portrait}
              aspect="aspect-[4/5]"
              sizes="(min-width: 1024px) 36vw, 92vw"
              quality={90}
              priority
              className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
            />
          ) : null}
        </Container>
      </section>

      <Journey />

      <section aria-labelledby="experience-heading" className="border-t border-line bg-ivory">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="experience-heading" title="Leadership journey and milestones" />
          <div className="mt-6 md:mt-8">
            <ExperienceTimeline items={experience} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="education-heading" className="border-t border-line bg-white">
        <Container className="grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <SectionHeading
            id="education-heading"
            title="Education and professional development"
            className="lg:col-span-5"
          >
            {education.text}
          </SectionHeading>
          <ul className="border-t border-ink lg:col-span-7">
            {education.items.map((item) => (
              <li key={item.title} className="border-b border-line py-5">
                <p className="text-[0.9375rem] text-grey">{item.status}</p>
                <h3 className="display-sm mt-1">{item.title}</h3>
                <p className="mt-1 text-[#3d4245]">{item.institution}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="recognition-heading" className="on-dark bg-ash text-white">
        <Container className="grid gap-8 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-8">
            <SectionHeading id="recognition-heading" title="Selected recognition" />
            <div className="mt-6 md:mt-8">
              <RecognitionList />
            </div>
          </div>
          <Figure
            photo={photos.award}
            aspect="aspect-[4/5]"
            sizes="(min-width: 1024px) 28vw, 70vw"
            className="mx-auto w-full max-w-xs lg:col-span-4 lg:max-w-none"
          />
        </Container>
      </section>

      <section aria-labelledby="bio-heading" className="bg-white">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="bio-heading" title="Biography for event organisers">
            Ready-to-use text for programmes, introductions and speaker pages.
          </SectionHeading>
          <div className="mt-6 grid gap-8 md:mt-8 md:grid-cols-12 md:gap-8 lg:gap-12">
            <Figure
              photo={photos.press}
              aspect="aspect-[4/5]"
              sizes="(min-width: 768px) 24vw, 60vw"
              className="mx-auto w-full max-w-[16rem] md:col-span-3 md:max-w-none"
            />
            <div className="flex flex-col border-t border-ink/80 pt-5 md:col-span-5">
              <h3 className="font-sans text-base font-medium text-forest">Short biography</h3>
              <p className="justified mt-3 text-[#2c3033]">{biographies.short}</p>
              <div className="mt-auto pt-5">
                <CopyButton text={biographies.short} label="Copy short biography" />
              </div>
            </div>
            <div className="flex flex-col border-t border-ink/80 pt-5 md:col-span-4">
              <h3 className="font-sans text-base font-medium text-forest">One-line biography</h3>
              <p className="justified mt-3 text-[#2c3033]">{biographies.oneLine}</p>
              <div className="mt-auto pt-5">
                <CopyButton text={biographies.oneLine} label="Copy one-line biography" />
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-line pt-6">
            <h3 className="display-sm">Media kit</h3>
            <p className="mt-2 max-w-[40rem] text-[#3d4245]">
              Biographies, roles, experience and recognition in one document, with a headshot for
              programmes and press.
            </p>
            <div className="mt-4 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <Button href={mediaKit.pdf} download>
                Download media kit (PDF)
              </Button>
              <Button href={mediaKit.headshot} variant="outline-dark" download>
                Download headshot (JPG)
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <CallToAction />
    </>
  );
}
