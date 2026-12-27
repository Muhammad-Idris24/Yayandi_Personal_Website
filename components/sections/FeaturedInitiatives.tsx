import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { allInitiatives, home } from "@/lib/content/site";

/** "From ideas to practice": an editorial index of featured work, each row linking to the Work page. */
export function FeaturedInitiatives() {
  const featured = allInitiatives.filter((item) => item.featured);
  return (
    <section aria-labelledby="practice-heading" className="bg-white">
      <Container className="py-10 sm:py-12 lg:py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="practice-heading" title={home.practice.heading}>
            {home.practice.intro}
          </SectionHeading>
          <p className="shrink-0">
            <TextLink href="/work" className="-my-2.5 inline-block py-2.5">
              {home.practice.linkLabel}
            </TextLink>
          </p>
        </div>

        <ul className="mt-6 border-t border-ink md:mt-8">
          {featured.map((item) => (
            <li key={item.id} className="border-b border-line">
              <Link
                href={`/work#${item.id}`}
                className="group grid gap-x-8 gap-y-1.5 py-4 md:grid-cols-12 md:items-baseline md:py-5"
              >
                <span className="display-sm transition-colors duration-150 group-hover:text-forest md:col-span-5">
                  {item.name}
                </span>
                <span className="text-[#3d4245] md:col-span-6">
                  {item.homeSummary ?? item.description}
                </span>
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
