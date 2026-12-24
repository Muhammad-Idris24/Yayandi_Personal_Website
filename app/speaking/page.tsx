import type { Metadata } from "next";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Figure } from "@/components/ui/Figure";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { pageMetadata } from "@/lib/seo/metadata";
import { collaborationAreas, engagements, experience, fellowships } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Speaking & Engagements",
  description:
    "Conferences, panels, workshops and international fellowships of Mohammed Bayero Yayandi, including COP31, COY21 and the Civic Tech Lab. Invite him to speak at your event.",
  path: "/speaking",
});

export default function SpeakingPage() {
  const speaking = collaborationAreas[0];
  const trainer = experience.find((item) => item.role === "Member, Pool of Trainers");
  return (
    <>
      <PageHeader title="Speaking & engagements">{speaking.text}</PageHeader>

      <section aria-labelledby="engagements-heading" className="bg-white">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="engagements-heading" title="Selected engagements" />
          <ol className="mt-6 border-t border-ink md:mt-8">
            {engagements.map((item) => {
              const details = [
                { term: "Date", value: item.date },
                { term: "Location", value: item.location },
                { term: "Host", value: item.host },
                { term: "Role", value: item.role },
                { term: "Topic", value: item.topic },
              ].filter((detail) => detail.value);
              return (
                <li
                  key={item.id}
                  id={item.id}
                  className="grid gap-5 border-b border-line py-7 md:grid-cols-12 md:gap-8 lg:gap-12"
                >
                  <Figure
                    photo={item.photo}
                    sizes="(min-width: 768px) 32vw, 92vw"
                    className="md:col-span-4"
                  />
                  <div className="md:col-span-8">
                    <h3 className="display-sm">{item.event}</h3>
                    <dl className="mt-3 grid grid-cols-[5.5rem_1fr] gap-x-4 gap-y-1.5">
                      {details.map((detail) => (
                        <div key={detail.term} className="contents">
                          <dt className="text-grey">{detail.term}</dt>
                          <dd>{detail.value}</dd>
                        </div>
                      ))}
                    </dl>
                    {item.link ? (
                      <p className="mt-4">
                        <TextLink href={item.link.href}>{item.link.label}</TextLink>
                      </p>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="training-heading" className="border-t border-line bg-ivory">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="training-heading" title="Facilitation and fellowships" />
          <div className="mt-6 grid gap-8 md:mt-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            {trainer ? (
              <div className="border-t border-ink/80 pt-5">
                <h3 className="font-sans text-base font-medium text-forest">Facilitation</h3>
                <p className="display-sm mt-3">{trainer.role}</p>
                <p className="mt-1">
                  {trainer.organisation}, {trainer.period}
                </p>
                <p className="mt-2 text-[#3d4245]">{trainer.text}</p>
              </div>
            ) : null}
            <div className="border-t border-ink/80 pt-5">
              <h3 className="font-sans text-base font-medium text-forest">Fellowships</h3>
              <ul className="mt-3 space-y-2">
                {fellowships.map((item) => (
                  <li key={item} className="display-sm">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <CallToAction
        heading="Invite me to speak"
        text="Tell me about your event, the audience, the date and the topic you have in mind."
        href="/contact?enquiry=speaking#enquiry"
        label="Invite me to speak"
      />
    </>
  );
}
