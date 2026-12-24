import type { Metadata } from "next";
import { Fragment } from "react";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { Figure } from "@/components/ui/Figure";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { pageMetadata } from "@/lib/seo/metadata";
import { about, speaking } from "@/lib/content/site";

export const metadata: Metadata = pageMetadata({
  ...speaking.seo,
  path: "/speaking",
});

export default function SpeakingPage() {
  const { engagements, training, invitation } = speaking;
  return (
    <>
      <PageHeader title={speaking.heading}>{speaking.intro}</PageHeader>

      <section aria-labelledby="engagements-heading" className="bg-white">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="engagements-heading" title={engagements.heading} />
          <ol className="mt-6 border-t border-ink md:mt-8">
            {engagements.items.map((item) => {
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
          <SectionHeading id="training-heading" title={training.heading} />
          <div className="mt-6 grid gap-8 md:mt-8 md:grid-cols-2 md:gap-10 lg:gap-12">
            {training.facilitation.length > 0 ? (
              <div className="border-t border-ink/80 pt-5">
                <h3 className="font-sans text-base font-medium text-forest">
                  {training.facilitationHeading}
                </h3>
                {training.facilitation.map((item) => (
                  <Fragment key={`${item.role}-${item.organisation}`}>
                    <p className="display-sm mt-3">{item.role}</p>
                    <p className="mt-1">
                      {item.organisation}, {item.period}
                    </p>
                    <p className="mt-2 text-[#3d4245]">{item.text}</p>
                  </Fragment>
                ))}
              </div>
            ) : null}
            <div className="border-t border-ink/80 pt-5">
              <h3 className="font-sans text-base font-medium text-forest">
                {training.fellowshipsHeading}
              </h3>
              <ul className="mt-3 space-y-2">
                {about.recognition.fellowships.map((item) => (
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
        heading={invitation.heading}
        text={invitation.text}
        href="/contact?enquiry=speaking#enquiry"
        label={invitation.button}
      />
    </>
  );
}
