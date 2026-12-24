import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import { pageMetadata } from "@/lib/seo/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description:
    "How yayandi.com handles information: no user accounts, no analytics, no advertising trackers, and a contact form that stores nothing.",
  path: "/privacy",
});

/**
 * Keep this page accurate. If analytics, a contact form, a newsletter or any third-party embed is
 * ever added, update this notice in the same change (docs/DECISIONS.md, ADR-007).
 */
export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="Privacy">
        Information about how this personal website handles data.
      </PageHeader>
      <section className="bg-white">
        <Container width="text" className="space-y-7 py-10 sm:py-12 lg:py-16">
          <div>
            <h2 className="display-sm">What this website collects</h2>
            <p className="justified mt-3 text-[#2c3033]">
              This website has no user accounts, no analytics and no advertising trackers. It does
              not set cookies. Fonts and images are served from this website itself.
            </p>
          </div>
          <div>
            <h2 className="display-sm">The contact form</h2>
            <p className="justified mt-3 text-[#2c3033]">
              The form on the Contact page prepares a message in your own email app. What you type
              is not sent to or stored by this website; I receive it only if you send that email.
            </p>
          </div>
          <div>
            <h2 className="display-sm">If you email me</h2>
            <p className="justified mt-3 text-[#2c3033]">
              If you contact me by email, I receive the information you choose to provide and may
              use it to respond to your inquiry.
            </p>
          </div>
          <div>
            <h2 className="display-sm">Hosting and external links</h2>
            <p className="justified mt-3 text-[#2c3033]">
              The hosting provider may process technical information, such as IP addresses, that is
              necessary to deliver the website and keep it secure. External websites linked from
              here, including LinkedIn, YandyTech Community and Navis Green, have their own privacy
              practices.
            </p>
          </div>
          <div>
            <h2 className="display-sm">Questions</h2>
            <p className="justified mt-3 text-[#2c3033]">
              For questions about this website, email{" "}
              <TextLink href={`mailto:${site.emails[0]}`}>{site.emails[0]}</TextLink>.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
