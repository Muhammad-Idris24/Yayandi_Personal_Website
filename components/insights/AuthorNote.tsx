import { OptimisedImage } from "@/components/ui/OptimisedImage";
import { TextLink } from "@/components/ui/TextLink";
import { about, settings } from "@/lib/content/site";

/** Small round headshot. Decorative: the author's name always stands beside it. */
export function AuthorPhoto({ className }: { className: string }) {
  const { src, width, height } = about.biographies.photo;
  return (
    <OptimisedImage
      src={src}
      alt=""
      width={width}
      height={height}
      sizes="5rem"
      position="50% 20%"
      className={`shrink-0 rounded-full bg-line object-cover ${className}`}
    />
  );
}

/** Who wrote the article. Shown only for Yayandi's own articles. */
export function AuthorNote() {
  return (
    <section
      aria-label="About the author"
      className="mt-10 flex flex-col gap-4 border-t border-line pt-8 xs:flex-row xs:gap-5"
    >
      <AuthorPhoto className="size-16 sm:size-20" />
      <div>
        <p className="display-sm">{settings.name}</p>
        <p className="mt-1.5 text-[#3d4245]">{about.biographies.oneLine}</p>
        <p className="mt-1">
          <TextLink href="/about" className="inline-flex min-h-11 items-center">
            More about me
          </TextLink>
        </p>
      </div>
    </section>
  );
}
