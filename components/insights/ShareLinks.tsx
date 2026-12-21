import { ExternalIcon } from "@/components/ui/TextLink";

/**
 * Plain share links: ordinary URLs with no scripts, embeds or tracking.
 * Nothing is sent to LinkedIn or X unless the reader chooses to follow a link.
 */
export function ShareLinks({ title, url }: { title: string; url: string }) {
  const links = [
    {
      label: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      label: "X",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
    },
    {
      label: "Email",
      href: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`,
    },
  ];
  return (
    <div className="no-print mt-8">
      <h2 className="font-sans text-sm font-medium text-grey">Share this article</h2>
      <ul className="mt-2 flex flex-wrap gap-x-6">
        {links.map((link) => {
          const external = link.href.startsWith("http");
          return (
            <li key={link.label}>
              <a
                href={link.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="link inline-flex min-h-11 items-center"
              >
                <span className="sr-only">Share on </span>
                {link.label}
                {external ? (
                  <>
                    <ExternalIcon />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </>
                ) : null}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
