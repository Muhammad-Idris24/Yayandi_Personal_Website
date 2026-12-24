import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { InlineText } from "@/components/ui/InlineText";
import { pageMetadata } from "@/lib/seo/metadata";
import { privacy } from "@/lib/content/site";

export const metadata: Metadata = pageMetadata({
  ...privacy.seo,
  path: "/privacy",
});

/**
 * Keep this page accurate. If analytics, a contact form, a newsletter or any third-party embed is
 * ever added, update content/site/privacy.json in the same change (docs/DECISIONS.md, ADR-007).
 */
export default function PrivacyPage() {
  return (
    <>
      <PageHeader title={privacy.heading}>{privacy.intro}</PageHeader>
      <section className="bg-white">
        <Container width="text" className="space-y-7 py-10 sm:py-12 lg:py-16">
          {privacy.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="display-sm">{section.heading}</h2>
              {section.text.split(/\n\s*\n/).map((paragraph) => (
                <p key={paragraph} className="justified mt-3 text-[#2c3033]">
                  <InlineText text={paragraph} />
                </p>
              ))}
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
