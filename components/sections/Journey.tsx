import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/lib/content/site";

/** About page: why the two organisations were founded, and the thinking behind the work. */
export function Journey() {
  const { journey } = about;
  return (
    <section aria-labelledby="journey-heading" className="border-t border-line bg-white">
      <Container className="py-10 sm:py-12 lg:py-16">
        <SectionHeading id="journey-heading" title={journey.heading} />
        <ol className="mt-6 grid gap-7 md:mt-8 md:grid-cols-3 md:gap-8 lg:gap-10">
          {journey.steps.map((step) => (
            <li key={step.title} className="border-t-2 border-gold pt-4">
              <p className="font-display font-bold tabular-nums">{step.period}</p>
              <h3 className="display-sm mt-1">{step.title}</h3>
              <p className="mt-2 text-[#3d4245]">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-5 border-t border-line pt-8 lg:grid-cols-12 lg:gap-12">
          <p className="font-serif text-xl italic leading-snug sm:text-2xl lg:col-span-5">
            {journey.belief}
          </p>
          <p className="justified text-[#2c3033] lg:col-span-7">{journey.philosophy}</p>
        </div>

        <ul className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          {journey.identities.map((identity) => (
            <li key={identity.title} className="border-t border-ink/80 pt-4">
              <h3 className="display-sm">{identity.title}</h3>
              <p className="mt-2 text-[#3d4245]">{identity.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
