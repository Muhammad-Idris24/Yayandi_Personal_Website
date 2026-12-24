import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { GoldStroke } from "@/components/ui/GoldStroke";
import { settings } from "@/lib/content/site";

/**
 * Collaboration invitation used at the foot of most pages.
 * It is Forest Green so that it reads as its own band, clearly separate from the Deep Ash footer.
 */
export function CallToAction({
  heading = settings.callToAction.heading,
  text = settings.callToAction.text,
  href = "/contact",
  label = settings.callToAction.button,
}: {
  heading?: string;
  text?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section
      aria-labelledby="cta-heading"
      className="on-dark relative isolate overflow-hidden bg-forest text-white"
    >
      <GoldStroke
        variant="cta"
        className="inset-x-0 bottom-0 -z-10 h-32 w-full opacity-35 sm:h-44"
      />
      <Container className="grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-10 lg:py-14">
        <div className="lg:col-span-8">
          <h2 id="cta-heading" className="display-md max-w-[24ch]">
            {heading}
          </h2>
          <p className="lead mt-3 max-w-[38rem] text-white/90">{text}</p>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <Link
            href={href}
            className="inline-flex min-h-12 w-full items-center justify-center rounded-[3px] bg-white px-6 py-3 text-base font-medium leading-tight text-forest-deep transition-colors duration-150 hover:bg-ivory xs:w-auto"
          >
            {label}
          </Link>
        </div>
      </Container>
    </section>
  );
}
