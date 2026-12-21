import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { MobileNavigation } from "./MobileNavigation";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  // Sticky: the navigation stays at the top of the screen while the page scrolls.
  return (
    <header className="on-dark sticky top-0 z-40 bg-ash text-white shadow-[0_1px_0_0_var(--color-ash-line)]">
      <Container className="flex min-h-[4.25rem] items-center justify-between gap-6 md:min-h-20">
        <Link
          href="/"
          aria-label={`${site.name} — home`}
          className="text-[1.0625rem] font-semibold leading-none tracking-[-0.015em] text-white sm:text-[1.125rem]"
        >
          <span aria-hidden="true" className="xs:hidden">
            M. B. Yayandi
          </span>
          <span aria-hidden="true" className="hidden xs:inline">
            {site.name}
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <NavLinks />
        </nav>
        <MobileNavigation />
      </Container>
    </header>
  );
}
