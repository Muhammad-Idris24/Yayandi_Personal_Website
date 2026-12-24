import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/lib/content/site";

export function AreasOfWork() {
  return (
    <section aria-labelledby="areas-heading" className="bg-ivory">
      <Container className="py-10 sm:py-12 lg:py-16">
        <SectionHeading id="areas-heading" title={home.areas.heading} />
        <ul className="mt-6 grid gap-7 md:mt-8 md:grid-cols-3 md:gap-0">
          {home.areas.items.map((area) => (
            <li
              key={area.title}
              className="border-t border-ink/80 pt-5 md:border-l md:border-t-0 md:border-line md:px-8 md:pt-0 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <h3 className="display-sm max-w-[18ch]">{area.title}</h3>
              <p className="justified mt-3 text-[#3d4245]">{area.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
