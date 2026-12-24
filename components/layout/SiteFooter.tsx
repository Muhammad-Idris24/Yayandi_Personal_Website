import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ExternalIcon } from "@/components/ui/TextLink";
import { navigation, settings } from "@/lib/content/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const linkClass =
    "inline-flex min-h-8 items-center text-mist transition-colors duration-150 hover:text-white";
  return (
    <footer className="on-dark border-t-[3px] border-gold bg-ash text-white">
      <Container className="grid gap-6 py-7 md:grid-cols-[1fr_auto] md:gap-x-8 md:gap-y-5 lg:grid-cols-[1fr_auto_auto] lg:gap-x-16 md:py-8">
        <div className="md:col-span-2 lg:col-span-1">
          <p className="text-xl font-semibold leading-tight tracking-[-0.015em] sm:text-2xl">
            {settings.name}
          </p>
          <p className="mt-2 max-w-sm text-mist">{settings.tagline}.</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-sans text-sm font-medium text-gold">{settings.footer.siteHeading}</h2>
          <ul className="mt-1.5 grid grid-cols-2 gap-x-6 md:grid-cols-[auto_1fr]">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-sans text-sm font-medium text-gold">
            {settings.footer.contactHeading}
          </h2>
          <ul className="mt-1.5">
            {settings.emails.map((email) => (
              <li key={email}>
                <a href={`mailto:${email}`} className={`${linkClass} break-all`}>
                  {email}
                </a>
              </li>
            ))}
            <li>
              <a
                href={settings.linkedin}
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

      <Container className="flex flex-col gap-2 border-t border-ash-line pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {settings.name}. {settings.footer.note}
        </p>
        <Link href="/privacy" className="hover:text-white">
          Privacy
        </Link>
      </Container>
    </footer>
  );
}
