import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { areasOfWork } from "@/lib/site";

export function AreasOfWork() {
  return (
    <section aria-labelledby="areas-heading" className="bg-ivory">
      <Container className="py-16 sm:py-20 lg:py-28">
        <SectionHeading id="areas-heading" title="Areas of work" />
        <ul className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-0">
          {areasOfWork.map((area) => (
            <li
              key={area.title}
              className="border-t border-ink/80 pt-6 md:border-l md:border-t-0 md:border-line md:px-8 md:pt-0 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
            >
              <h3 className="display-sm max-w-[18ch]">{area.title}</h3>
              <p className="mt-4 max-w-md text-[#3d4245]">{area.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
