import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { LogoMark } from "@/components/ui/LogoMark";
import { navigation, settings } from "@/lib/content/site";
import { MobileNavigation } from "./MobileNavigation";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  // Sticky: the navigation stays at the top of the screen while the page scrolls.
  return (
    <header className="on-dark sticky top-0 z-40 bg-ash text-white shadow-[0_1px_0_0_var(--color-ash-line)]">
      <Container className="flex min-h-[4.25rem] items-center justify-between gap-6 md:min-h-20">
        <Link
          href="/"
          aria-label={`${settings.name} — home`}
          className="inline-flex min-h-11 items-center"
        >
          <LogoMark className="h-9 md:h-11" />
        </Link>
        <nav aria-label="Primary" className="hidden lg:block">
          <NavLinks items={navigation} />
        </nav>
        <MobileNavigation items={navigation} />
      </Container>
    </header>
  );
}
