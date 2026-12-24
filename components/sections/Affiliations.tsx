import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { affiliations } from "@/lib/site";

/** Institutions from the professional record, each with the exact relationship. No logos. */
export function Affiliations() {
  return (
    <section aria-labelledby="affiliations-heading" className="on-dark bg-ash text-white">
      <Container className="py-10 sm:py-12 lg:py-16">
        <SectionHeading
          id="affiliations-heading"
          title="Selected professional affiliations and engagements"
        >
          Institutions I have worked with, trained with or been recognised by.
        </SectionHeading>
        <ul className="mt-6 grid gap-x-10 border-t border-ash-line sm:grid-cols-2 md:mt-8 lg:grid-cols-3">
          {affiliations.map((item) => (
            <li key={item.name} className="border-b border-ash-line py-4">
              <h3 className="display-sm">{item.name}</h3>
              <p className="mt-1.5 text-mist">{item.relationship}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
