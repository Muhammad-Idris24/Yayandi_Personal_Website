import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { initiatives } from "@/lib/site";

/** "From ideas to practice": an editorial index of featured work, each row linking to the Work page. */
export function FeaturedInitiatives() {
  const featured = initiatives.filter((item) => item.featured);
  return (
    <section aria-labelledby="practice-heading" className="bg-white">
      <Container className="py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="practice-heading" title="From ideas to practice">
            Organisations and programmes where this work takes shape.
          </SectionHeading>
          <p className="shrink-0">
            <TextLink href="/work">See all selected work</TextLink>
          </p>
        </div>

        <ul className="mt-10 border-t border-ink md:mt-14">
          {featured.map((item) => (
            <li key={item.id} className="border-b border-line">
              <Link
                href={`/work#${item.id}`}
                className="group grid gap-x-8 gap-y-1.5 py-6 md:grid-cols-12 md:items-baseline md:py-7"
              >
                <span className="display-sm transition-colors duration-150 group-hover:text-forest md:col-span-5">
                  {item.name}
                </span>
                <span className="text-[#3d4245] md:col-span-6">{item.homeSummary}</span>
                <span
                  aria-hidden="true"
                  className="hidden justify-self-end text-forest transition-transform duration-150 group-hover:translate-x-1 md:col-span-1 md:block"
                >
                  <svg
                    viewBox="0 0 20 20"
                    className="size-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 10h13M11 5l5 5-5 5" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
