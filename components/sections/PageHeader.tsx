import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Figure } from "@/components/ui/Figure";
import type { SitePhoto } from "@/lib/content/site";

type Props = {
  title: string;
  children?: ReactNode;
  photo?: SitePhoto;
  /** An invitation shown beside the title, or under it on phones. Not combined with a photo. */
  action?: ReactNode;
};

/** Opening block for inner pages: light, with a single gold rule and an optional photograph. */
export function PageHeader({ title, children, photo, action }: Props) {
  return (
    <section className="border-b border-line bg-ivory">
      <Container
        className={`pb-8 pt-10 sm:pb-10 sm:pt-12 lg:pb-12 lg:pt-14 ${
          photo || action ? "grid gap-8 md:grid-cols-12 md:items-center md:gap-10" : ""
        }`}
      >
        <div className={photo || action ? "md:col-span-7" : ""}>
          <span aria-hidden="true" className="block h-0.5 w-14 bg-gold" />
          <h1 className="display-lg mt-5 max-w-[18ch]">{title}</h1>
          {children ? <p className="lead mt-4 max-w-[40rem] text-[#3d4245]">{children}</p> : null}
        </div>
        {photo ? (
          <Figure
            photo={photo}
            aspect="aspect-[3/2]"
            sizes="(min-width: 768px) 40vw, 92vw"
            priority
            className="md:col-span-5"
          />
        ) : null}
        {action ? (
          <div className="border-t border-line pt-6 md:col-span-5 md:border-l md:border-t-0 md:py-2 md:pl-8 lg:pl-10">
            {action}
          </div>
        ) : null}
      </Container>
    </section>
  );
}
