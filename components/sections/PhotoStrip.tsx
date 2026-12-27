import { Container } from "@/components/ui/Container";
import { Figure } from "@/components/ui/Figure";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import type { SitePhoto } from "@/lib/content/site";

type Props = {
  id: string;
  title: string;
  photos: SitePhoto[];
  tone?: "white" | "ivory";
  link?: { label: string; href: string };
};

/** A row of captioned photographs: one column on phones, three from tablets up. */
export function PhotoStrip({ id, title, photos, tone = "white", link }: Props) {
  return (
    <section
      aria-labelledby={id}
      className={`border-t border-line ${tone === "white" ? "bg-white" : "bg-ivory"}`}
    >
      <Container className="py-10 sm:py-12 lg:py-16">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading id={id} title={title} />
          {link ? (
            <p className="shrink-0">
              <TextLink href={link.href} className="-my-2.5 inline-block py-2.5">
                {link.label}
              </TextLink>
            </p>
          ) : null}
        </div>
        <ul className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-5 md:mt-8 lg:gap-8">
          {photos.map((photo) => (
            <li key={photo.src}>
              <Figure photo={photo} sizes="(min-width: 640px) 32vw, 92vw" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
