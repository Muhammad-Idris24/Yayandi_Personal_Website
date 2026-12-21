import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoldStroke } from "@/components/ui/GoldStroke";
import { home } from "@/lib/site";

/** Collaboration invitation used at the foot of most pages. */
export function CallToAction() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="on-dark relative isolate overflow-hidden bg-ash text-white"
    >
      <GoldStroke
        variant="cta"
        className="inset-x-0 bottom-0 -z-10 h-40 w-full opacity-60 sm:h-56"
      />
      <Container className="grid gap-8 py-16 sm:py-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:py-28">
        <div className="lg:col-span-8">
          <h2 id="cta-heading" className="display-lg max-w-[16ch]">
            {home.collaboration.heading}
          </h2>
          <p className="lead mt-6 max-w-[36rem] text-[#e4e6e6]">{home.collaboration.text}</p>
        </div>
        <div className="lg:col-span-4 lg:justify-self-end">
          <Button href="/contact" className="w-full xs:w-auto">
            Start a conversation
          </Button>
        </div>
      </Container>
    </section>
  );
}
