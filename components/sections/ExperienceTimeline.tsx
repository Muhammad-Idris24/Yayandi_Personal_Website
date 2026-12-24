import type { Experience } from "@/lib/content/site";

/** Professional experience as an ordered list; current roles are labelled in words, not colour alone. */
export function ExperienceTimeline({ items }: { items: Experience[] }) {
  return (
    <ol className="border-t border-ink">
      {items.map((item) => (
        <li
          key={`${item.role}-${item.organisation}`}
          className="grid gap-x-8 gap-y-2 border-b border-line py-5 md:grid-cols-12 md:py-6"
        >
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem] text-grey md:col-span-3 md:block">
            <span className="tabular-nums">{item.period}</span>
            {item.current ? (
              <span className="inline-flex items-center gap-1.5 font-medium text-forest md:mt-1.5 md:flex">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-forest" />
                Current role
              </span>
            ) : null}
          </p>
          <div className="md:col-span-9">
            <h3 className="display-sm">{item.role}</h3>
            <p className="mt-1 font-medium">{item.organisation}</p>
            <p className="justified mt-2 max-w-[44rem] text-[#3d4245]">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
