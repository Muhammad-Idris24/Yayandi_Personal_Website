import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GoldStroke } from "@/components/ui/GoldStroke";
import { OptimisedImage } from "@/components/ui/OptimisedImage";
import { home, photos } from "@/lib/site";

/**
 * Home page opening.
 * Text on Deep Ash at the left, the hero photograph (`photos.hero` in lib/site.ts) filling the right
 * side behind a diagonal edge. On phones and tablets the photograph sits below the text.
 */
export function Hero() {
  const portrait = photos.hero;
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ash text-white">
      <GoldStroke
        className={
          portrait
            ? "-right-12 -top-4 -z-10 h-56 w-[78%] opacity-40 sm:right-0 sm:top-0 sm:h-80 sm:w-[70%] lg:right-[30%] lg:h-full lg:w-[48%] lg:opacity-50"
            : "-right-12 -top-4 -z-10 h-56 w-[78%] opacity-50 sm:right-0 sm:top-0 sm:h-[26rem] sm:w-[80%] sm:opacity-60 lg:h-full lg:w-[62%] lg:opacity-75"
        }
      />

      {portrait ? (
        // Desktop: the portrait is a full-height panel with a slanted left edge.
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 hidden w-[42%] [clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)] lg:block xl:w-[40%]"
        >
          <OptimisedImage
            src={portrait.src}
            alt=""
            width={portrait.width}
            height={portrait.height}
            sizes="(min-width: 1024px) 42vw, 1px"
            priority
            quality={90}
            position={portrait.position}
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}

      <Container className="relative">
        <div
          className={`pb-10 pt-10 sm:pb-12 sm:pt-12 lg:flex lg:flex-col lg:justify-center lg:py-14 ${
            portrait ? "lg:min-h-[31rem] lg:w-[56%] lg:pr-10 xl:min-h-[34rem]" : ""
          }`}
        >
          <span aria-hidden="true" className="block h-1 w-8 rounded-full bg-gold" />
          <p className="mt-5 font-display text-base font-bold uppercase tracking-[0.08em]">
            {home.name}
          </p>
          <p className="mt-1.5 text-[0.8125rem] font-medium uppercase leading-relaxed tracking-[0.06em] text-gold">
            {home.roles.join(" · ")}
          </p>
          <h1 className="display-lg mt-4">
            {home.headline.map((line) => (
              <span key={line} className="sm:block">
                {line}{" "}
              </span>
            ))}
          </h1>
          <p className="lead justified mt-5 max-w-[36rem] text-[#e4e6e6]">{home.intro}</p>
          <div className="mt-6 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
            <Button href={home.primaryCta.href}>{home.primaryCta.label}</Button>
            <Button href={home.secondaryCta.href} variant="outline-light">
              {home.secondaryCta.label}
            </Button>
          </div>
          <ul className="mt-6 flex flex-col gap-1 text-[0.9375rem] text-mist">
            {home.positions.map((position) => (
              <li key={position}>{position}</li>
            ))}
          </ul>
        </div>
      </Container>

      {portrait ? (
        // Phones and tablets: the portrait follows the text, full width, with the same slanted edge.
        <div className="relative lg:hidden">
          <div className="aspect-[4/3] w-full overflow-hidden [clip-path:polygon(0_14%,100%_0,100%_100%,0_100%)] sm:aspect-[4/3] md:aspect-[3/2]">
            <OptimisedImage
              src={portrait.src}
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
              sizes="(min-width: 1024px) 1px, 100vw"
              priority
              quality={90}
              position="50% 40%"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      ) : null}
    </section>
  );
}
