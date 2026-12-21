import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { ExternalIcon } from "@/components/ui/TextLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pageMetadata } from "@/lib/seo/metadata";
import { collaborationAreas, contactCopy, site, speakingTopics } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Mohammed Bayero Yayandi about speaking and facilitation, advisory and consultancy, research, programme design and strategic collaboration.",
  path: "/contact",
});

export default function ContactPage() {
  const contactLink =
    "group flex min-h-16 items-center justify-between gap-4 border-b border-ash-line py-4 text-white";
  return (
    <>
      <PageHeader title="Contact">{contactCopy[0]}</PageHeader>

      <section aria-labelledby="reach-heading" className="on-dark bg-ash text-white">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-5">
            <h2 id="reach-heading" className="display-md">
              Get in touch
            </h2>
            <p className="lead mt-5 max-w-md text-[#e4e6e6]">{contactCopy[1]}</p>
          </div>
          <ul className="border-t border-ash-line lg:col-span-7">
            {site.emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`} className={contactLink}>
                  <span>
                    <span className="block text-sm text-gold">Email</span>
                    <span className="mt-0.5 block break-all text-[clamp(1.0625rem,0.98rem+0.4vw,1.25rem)] font-semibold leading-tight tracking-[-0.015em] group-hover:text-gold">
                      {email}
                    </span>
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={contactLink}
              >
                <span>
                  <span className="block text-sm text-gold">LinkedIn</span>
                  <span className="mt-0.5 block text-[clamp(1.0625rem,0.98rem+0.4vw,1.25rem)] font-semibold leading-tight tracking-[-0.015em] group-hover:text-gold">
                    Mohammed Bayero Yayandi
                    <ExternalIcon />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </span>
              </a>
            </li>
          </ul>
        </Container>
      </section>

      <section aria-labelledby="collab-heading" className="bg-white">
        <Container className="py-16 sm:py-20 lg:py-24">
          <SectionHeading id="collab-heading" title="Speaking, consultancy and collaboration" />
          <ul className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-0">
            {collaborationAreas.map((area) => (
              <li
                key={area.title}
                className="border-t border-ink/80 pt-6 md:border-l md:border-t-0 md:border-line md:px-8 md:pt-0 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
              >
                <h3 className="display-sm">{area.title}</h3>
                <p className="mt-4 max-w-md text-[#3d4245]">{area.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="topics-heading" className="border-t border-line bg-ivory">
        <Container className="grid gap-10 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHeading id="topics-heading" title="Suggested speaking topics" />
          </div>
          <ul className="border-t border-ink lg:col-span-8">
            {speakingTopics.map((topic) => (
              <li key={topic} className="display-sm border-b border-line py-5">
                {topic}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
