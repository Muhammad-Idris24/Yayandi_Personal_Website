import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { InlineText } from "@/components/ui/InlineText";
import { settings } from "@/lib/content/site";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for could not be found.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="bg-ivory">
      <Container className="py-14 sm:py-16 lg:py-20">
        <span aria-hidden="true" className="block h-0.5 w-14 bg-gold" />
        <h1 className="display-lg mt-7 max-w-[16ch]">{settings.notFound.heading}</h1>
        <p className="lead mt-6 max-w-xl text-[#3d4245]">
          <InlineText text={settings.notFound.text} />
        </p>
        <div className="mt-10 flex flex-col gap-3 xs:flex-row">
          <Button href="/">Go to the home page</Button>
          <Button href="/insights" variant="outline-dark">
            Browse insights
          </Button>
        </div>
      </Container>
    </section>
  );
}
