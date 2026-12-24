import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquiryForm, EnquiryFormFromUrl } from "@/components/contact/EnquiryForm";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ExternalIcon } from "@/components/ui/TextLink";
import { pageMetadata } from "@/lib/seo/metadata";
import { contact, settings } from "@/lib/content/site";

export const metadata: Metadata = pageMetadata({
  ...contact.seo,
  path: "/contact",
});

export default function ContactPage() {
  const form = { types: contact.enquiry.types, email: settings.emails[0]! };
  const contactLink =
    "group flex min-h-14 items-center justify-between gap-4 border-b border-ash-line py-3 text-white";
  const value =
    "mt-0.5 block text-[clamp(1.0625rem,0.98rem+0.4vw,1.25rem)] font-semibold leading-tight tracking-[-0.015em] group-hover:text-gold";
  return (
    <>
      <PageHeader title={contact.heading} photo={contact.photo}>
        {contact.intro}
      </PageHeader>

      <section aria-labelledby="reach-heading" className="on-dark bg-ash text-white">
        <Container className="grid gap-8 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <div className="lg:col-span-5">
            <h2 id="reach-heading" className="display-md">
              {contact.reach.heading}
            </h2>
            <p className="lead justified mt-3 max-w-md text-[#e4e6e6]">{contact.reach.text}</p>
          </div>
          <ul className="border-t border-ash-line lg:col-span-7">
            {settings.emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`} className={contactLink}>
                  <span>
                    <span className="block text-sm text-gold">Email</span>
                    <span className={`${value} break-all`}>{email}</span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={settings.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={contactLink}
              >
                <span>
                  <span className="block text-sm text-gold">LinkedIn</span>
                  <span className={value}>
                    {settings.name}
                    <ExternalIcon />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </Container>
      </section>

      <section
        id="enquiry"
        aria-labelledby="enquiry-heading"
        className="border-b border-line bg-ivory"
      >
        <Container className="grid gap-8 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
          <SectionHeading
            id="enquiry-heading"
            title={contact.enquiry.heading}
            className="lg:col-span-5"
          >
            {contact.enquiry.text}
          </SectionHeading>
          <div className="lg:col-span-7">
            <Suspense fallback={<EnquiryForm {...form} />}>
              <EnquiryFormFromUrl {...form} />
            </Suspense>
          </div>
        </Container>
      </section>

      <section aria-labelledby="collab-heading" className="bg-white">
        <Container className="py-10 sm:py-12 lg:py-16">
          <SectionHeading id="collab-heading" title={contact.collaboration.heading} />
          <ul className="mt-6 grid gap-7 md:mt-8 md:grid-cols-3 md:gap-0">
            {contact.collaboration.items.map((area) => (
              <li
                key={area.title}
                className="border-t border-ink/80 pt-5 md:border-l md:border-t-0 md:border-line md:px-8 md:pt-0 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
              >
                <h3 className="display-sm">{area.title}</h3>
                <p className="justified mt-3 text-[#3d4245]">{area.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
