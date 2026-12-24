import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ExternalIcon } from "@/components/ui/TextLink";
import { navigation, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const linkClass =
    "inline-flex min-h-9 items-center text-mist transition-colors duration-150 hover:text-white";
  return (
    <footer className="on-dark border-t-[3px] border-gold bg-ash text-white">
      <Container className="grid gap-8 py-10 md:grid-cols-12 md:gap-8 md:py-12">
        <div className="md:col-span-5">
          <p className="text-xl font-semibold leading-tight tracking-[-0.015em] sm:text-2xl">
            {site.name}
          </p>
          <p className="mt-3 max-w-sm text-mist">{site.tagline}.</p>
        </div>

        <nav aria-label="Footer" className="md:col-span-3">
          <h2 className="font-sans text-sm font-medium text-gold">Site</h2>
          <ul className="mt-3">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4">
          <h2 className="font-sans text-sm font-medium text-gold">Contact</h2>
          <ul className="mt-3">
            {site.emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
                  {email}
                </a>
              </li>
            ))}
            <li>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                LinkedIn
                <ExternalIcon />
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </Container>

      <Container className="flex flex-col gap-2 border-t border-ash-line pb-[max(1.75rem,env(safe-area-inset-bottom))] pt-7 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {site.name}. Views in personal articles are my own.
        </p>
        <ul className="flex gap-6">
          <li>
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
          </li>
          <li>
            <a href="/rss.xml" className="hover:text-white">
              RSS feed
            </a>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
