import { ExternalIcon } from "@/components/ui/TextLink";
import type { Initiative } from "@/lib/content/site";
import { hostnameOf } from "@/lib/site";

/** One entry on the Work page. `prominent` is used for the two founded organisations. */
export function WorkCard({ item, prominent = false }: { item: Initiative; prominent?: boolean }) {
  return (
    <article
      id={item.id}
      className={`flex scroll-mt-8 flex-col ${
        prominent
          ? "border-t-2 border-forest bg-white p-6 sm:p-7 lg:p-8"
          : "border-t border-ink/80 pt-5"
      }`}
    >
      <h3 className={prominent ? "display-md" : "display-sm"}>{item.name}</h3>
      <p className={`justified mt-3 text-[#3d4245] ${prominent ? "lead" : ""}`}>
        {item.description}
      </p>
      {item.role ? (
        <p className="justified mt-4 border-l-2 border-gold pl-4">
          <span className="font-medium">My role: </span>
          {item.role}
        </p>
      ) : null}
      <p className="mt-auto pt-4">
        <a
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          className="link inline-flex min-h-11 items-center font-medium"
        >
          <span>
            <span className="sr-only">Visit {item.name} at </span>
            {hostnameOf(item.url)}
            {new URL(item.url).pathname.length > 1 ? new URL(item.url).pathname : ""}
          </span>
          <ExternalIcon />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </p>
    </article>
  );
}
