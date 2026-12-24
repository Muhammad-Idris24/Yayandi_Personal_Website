import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { home } from "@/lib/content/site";

/** "Leadership in action": confirmed figures only (the "Show on the website" switch in the CMS). */
export function ImpactFigures() {
  const figures = home.impact.figures.filter((figure) => figure.confirmed);
  if (figures.length === 0) return null;
  return (
    <section aria-labelledby="impact-heading" className="bg-white">
      <Container className="py-10 sm:py-12 lg:py-16">
        <SectionHeading id="impact-heading" title={home.impact.heading} />
        <ul className="mt-6 grid gap-7 sm:auto-cols-fr sm:grid-flow-col md:mt-8 md:gap-10">
          {figures.map((figure) => (
            <li key={figure.label} className="flex flex-col border-t-2 border-gold pt-4">
              <p className="order-2 mt-2 text-[#3d4245]">{figure.label}</p>
              <p className="order-1 font-display text-4xl font-bold leading-none tracking-[-0.03em] lg:text-5xl">
                {figure.value}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
