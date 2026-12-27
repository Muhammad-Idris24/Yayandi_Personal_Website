import type { Metadata } from "next";
import { Fragment } from "react";
import { CallToAction } from "@/components/sections/CallToAction";
import { PageHeader } from "@/components/sections/PageHeader";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Figure } from "@/components/ui/Figure";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { groupByYear } from "@/lib/content/engagements";
import { pageMetadata } from "@/lib/seo/metadata";
import { about, speaking, type SitePhoto } from "@/lib/content/site";

export const metadata: Metadata = pageMetadata({
  ...speaking.seo,
  path: "/speaking",
});

type Engagement = (typeof speaking.engagements.items)[number];

const INVITE_HREF = "/contact?enquiry=speaking#enquiry";

function hasPhoto(item: Engagement): item is Engagement & { photo: SitePhoto } {
  return item.photo !== undefined;
}

/** Large cards that open a year. The rest of the year follows in compact rows. */
const CARDS_PER_YEAR = 3;

function EngagementTitle({ item }: { item: Engagement }) {
  return (
    <>
      <h4 className="display-sm">{item.event}</h4>
      <p className="mt-1 text-[0.9375rem] text-grey">
        {[item.date, item.location].filter(Boolean).join(" · ")}
      </p>
    </>
  );
}

function EngagementDetails({ item }: { item: Engagement }) {
  const details = [
    { term: "Role", value: item.role },
    { term: "Host", value: item.host },
    { term: "Topic", value: item.topic },
  ].filter((detail) => detail.value);
  return (
    <>
      <dl className="grid grid-cols-[2.75rem_1fr] gap-x-3 gap-y-1 text-[0.9375rem] leading-normal">
        {details.map((detail) => (
          <div key={detail.term} className="contents">
            <dt className="text-grey">{detail.term}</dt>
            <dd className="min-w-0">{detail.value}</dd>
          </div>
        ))}
      </dl>
      {item.photo?.caption ? (
        <p className="mt-2 text-[0.8125rem] text-grey">{item.photo.caption}</p>
      ) : null}
      {item.link ? (
        <p className="mt-1">
          <TextLink href={item.link.href} className="inline-flex min-h-11 items-center">
            {item.link.label}
          </TextLink>
        </p>
      ) : null}
    </>
  );
}

function EngagementCard({ item }: { item: Engagement & { photo: SitePhoto } }) {
  return (
    <li
      id={item.id}
      className="grid content-start gap-x-6 gap-y-4 sm:grid-cols-[2fr_3fr] md:grid-cols-1"
    >
      <Figure
        photo={{ ...item.photo, caption: undefined }}
        sizes="(min-width: 768px) 30vw, (min-width: 640px) 38vw, 92vw"
      />
      <div>
        <EngagementTitle item={item} />
        <div className="mt-3">
          <EngagementDetails item={item} />
        </div>
      </div>
    </li>
  );
}

/** On phones the details run under the thumbnail, so that the text keeps a readable width. */
function EngagementRow({ item }: { item: Engagement }) {
  if (!item.photo) {
    return (
      <li id={item.id} className="border-t border-line py-5">
        <EngagementTitle item={item} />
        <div className="mt-2">
          <EngagementDetails item={item} />
        </div>
      </li>
    );
  }
  return (
    <li
      id={item.id}
      className="grid grid-cols-[7rem_1fr] content-start gap-x-4 gap-y-3 border-t border-line py-5 sm:grid-cols-[10rem_1fr] sm:grid-rows-[auto_1fr] sm:gap-x-5 sm:gap-y-2"
    >
      <Figure
        photo={{ ...item.photo, caption: undefined }}
        sizes="(min-width: 640px) 10rem, 7rem"
        className="sm:row-span-2"
      />
      <div>
        <EngagementTitle item={item} />
      </div>
      <div className="col-span-2 sm:col-span-1 sm:col-start-2">
        <EngagementDetails item={item} />
      </div>
    </li>
  );
}

export default function SpeakingPage() {
  const { engagements, training, invitation } = speaking;
  const years = groupByYear(engagements.items);
  return (
    <>
      <PageHeader
        title={speaking.heading}
        action={
          <>
            <p className="max-w-[34rem] text-[#3d4245]">{invitation.text}</p>
            <Button href={INVITE_HREF} className="mt-4 w-full xs:w-auto">
              {invitation.button}
            </Button>
          </>
        }
      >
        {speaking.intro}
      </PageHeader>

      <section aria-labelledby="engagements-heading" className="bg-white">
        <Container className="py-8 sm:py-10 lg:py-14">
          <SectionHeading id="engagements-heading" title={engagements.heading} />
          <nav aria-label="Engagements by year" className="mt-3">
            <ul className="flex flex-wrap gap-x-6">
              {years
                .filter(({ year }) => year)
                .map(({ year }) => (
                  <li key={year}>
                    <a
                      href={`#engagements-${year}`}
                      className="inline-flex min-h-11 items-center text-forest underline underline-offset-4 hover:text-forest-deep"
                    >
                      {year}
                    </a>
                  </li>
                ))}
            </ul>
          </nav>
          <div className="mt-3 space-y-8 lg:space-y-12">
            {years.map(({ year, items }) => {
              const withPhoto = items.filter(hasPhoto);
              const cards =
                withPhoto.length >= CARDS_PER_YEAR ? withPhoto.slice(0, CARDS_PER_YEAR) : [];
              const rows = [
                ...withPhoto.slice(cards.length),
                ...items.filter((item) => !hasPhoto(item)),
              ];
              return (
                <section
                  key={year}
                  id={`engagements-${year || "other"}`}
                  aria-label={year || "Other engagements"}
                >
                  <h3 className="display-md border-t border-ink pt-4">{year || "Other"}</h3>
                  {cards.length > 0 ? (
                    <ul className="mt-4 grid gap-x-6 gap-y-8 md:grid-cols-3 lg:gap-x-8">
                      {cards.map((item) => (
                        <EngagementCard key={item.id} item={item} />
                      ))}
                    </ul>
                  ) : null}
                  {rows.length > 0 ? (
                    <ul
                      className={`grid gap-x-8 lg:grid-cols-2 lg:gap-x-12 ${cards.length > 0 ? "mt-8" : "mt-4"}`}
                    >
                      {rows.map((item) => (
                        <EngagementRow key={item.id} item={item} />
                      ))}
                    </ul>
                  ) : null}
                </section>
              );
            })}
          </div>
        </Container>
      </section>

      <section aria-labelledby="training-heading" className="border-t border-line bg-ivory">
        <Container className="py-8 sm:py-10 lg:py-14">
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
        href={INVITE_HREF}
        label={invitation.button}
      />
    </>
  );
}
