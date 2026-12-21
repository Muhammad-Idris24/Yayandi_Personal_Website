import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";

type Props = { title: string; children?: ReactNode };

/** Opening block for inner pages: light, typographic, with a single gold rule. */
export function PageHeader({ title, children }: Props) {
  return (
    <section className="border-b border-line bg-ivory">
      <Container className="pb-12 pt-14 sm:pb-16 sm:pt-20 lg:pb-20 lg:pt-28">
        <span aria-hidden="true" className="block h-0.5 w-14 bg-gold" />
        <h1 className="display-lg mt-7 max-w-[18ch]">{title}</h1>
        {children ? <p className="lead mt-6 max-w-[40rem] text-[#3d4245]">{children}</p> : null}
      </Container>
    </section>
  );
}
