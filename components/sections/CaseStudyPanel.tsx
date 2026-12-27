import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";
import type { CaseStudy } from "@/lib/content/site";

/** An impact case study: challenge, contribution, results and (when supplied) lessons learned. */
export function CaseStudyPanel({ study }: { study: CaseStudy }) {
  const label = "font-sans text-base font-medium text-gold";
  return (
    <section
      id={study.id}
      aria-labelledby={`${study.id}-heading`}
      className="on-dark bg-ash text-white"
    >
      <Container className="grid gap-8 py-10 sm:py-12 lg:grid-cols-12 lg:gap-12 lg:py-16">
        <div className="lg:col-span-5">
          <p className="text-[0.9375rem] text-gold">{study.themes.join(" · ")}</p>
          <h2 id={`${study.id}-heading`} className="display-md mt-3">
            {study.title}
          </h2>
          <p className="mt-6 font-display text-5xl font-bold leading-none tracking-[-0.03em]">
            {study.figure.value}
          </p>
          <p className="mt-3 max-w-[24rem] text-mist">{study.figure.label}</p>
        </div>
        <div className="space-y-5 lg:col-span-7">
          <p className="justified text-[#e4e6e6]">{study.intro}</p>
          <div className="border-t border-ash-line pt-4">
            <h3 className={label}>The challenge</h3>
            <p className="mt-1.5 text-[#e4e6e6]">{study.challenge}</p>
          </div>
          <div className="border-t border-ash-line pt-4">
            <h3 className={label}>My contribution</h3>
            <p className="mt-1.5 text-[#e4e6e6]">{study.contribution}</p>
          </div>
          <div className="border-t border-ash-line pt-4">
            <h3 className={label}>The results</h3>
            <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[#e4e6e6] marker:text-gold">
              {study.results.map((result) => (
                <li key={result}>{result}</li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-mist">{study.source}</p>
          </div>
          {study.lessons ? (
            <div className="border-t border-ash-line pt-4">
              <h3 className={label}>Lessons learned</h3>
              <p className="mt-1.5 text-[#e4e6e6]">{study.lessons}</p>
            </div>
          ) : null}
          {study.link ? (
            <p>
              <TextLink href={study.link.href} className="-my-2.5 inline-block py-2.5">
                {study.link.label}
              </TextLink>
            </p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
