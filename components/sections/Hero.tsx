import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoldStroke } from "@/components/ui/GoldStroke";
import { OptimisedImage } from "@/components/ui/OptimisedImage";
import { home, site } from "@/lib/site";

/**
 * Home page opening. Works in two modes:
 * - Without a portrait (default until a genuine photo is supplied): a typographic composition.
 * - With `site.portrait` set in lib/site.ts: headline left, portrait right.
 */
export function Hero() {
  const portrait = site.portrait;
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ash text-white">
      {/* Kept to the top-right so it never runs behind the introduction text. */}
      <GoldStroke className="-right-12 -top-4 -z-10 h-56 w-[78%] opacity-50 sm:right-0 sm:top-0 sm:h-[26rem] sm:w-[80%] sm:opacity-60 lg:h-full lg:w-[62%] lg:opacity-75" />
      <Container
        className={`grid gap-x-10 gap-y-12 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-28 lg:pt-24 ${
          portrait ? "lg:grid-cols-12 lg:items-end" : ""
        }`}
      >
        <div className={portrait ? "lg:col-span-7" : ""}>
          <p className="text-[0.9375rem] text-gold sm:text-base">{site.tagline}</p>
          <h1 className={`display-xl mt-5 ${portrait ? "max-w-[14ch]" : "max-w-[17ch]"}`}>
            {home.headline}
          </h1>
          <div
            className={`mt-8 grid gap-8 sm:mt-10 ${
              portrait ? "" : "lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-10"
            }`}
          >
            <p className={`lead max-w-[38rem] text-[#e4e6e6] ${portrait ? "" : "lg:col-span-7"}`}>
              {home.intro}
            </p>
            <div
              className={`flex flex-col gap-3 xs:flex-row xs:flex-wrap ${
                portrait ? "" : "lg:col-span-5 lg:justify-end"
              }`}
            >
              <Button href={home.primaryCta.href}>{home.primaryCta.label}</Button>
              <Button href={home.secondaryCta.href} variant="outline-light">
                {home.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>

        {portrait ? (
          <figure className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-[3px] bg-ash-line">
              <OptimisedImage
                src={portrait.src}
                alt={portrait.alt}
                width={portrait.width}
                height={portrait.height}
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 24rem, 90vw"
                priority
                position={portrait.position}
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        ) : null}
      </Container>
    </section>
  );
}
