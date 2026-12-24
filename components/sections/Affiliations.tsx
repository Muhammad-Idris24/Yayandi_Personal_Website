import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/lib/content/site";

/** Institutions from the professional record, each with the exact relationship. No logos. */
export function Affiliations() {
  const { heading, intro, items } = home.affiliations;
  return (
    <section aria-labelledby="affiliations-heading" className="on-dark bg-ash text-white">
      <Container className="py-10 sm:py-12 lg:py-16">
        <SectionHeading id="affiliations-heading" title={heading}>
          {intro}
        </SectionHeading>
        <ul className="mt-6 grid gap-x-10 border-t border-ash-line sm:grid-cols-2 md:mt-8 lg:grid-cols-3">
          {items.map((item) => (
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
