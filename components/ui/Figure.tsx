import { OptimisedImage } from "@/components/ui/OptimisedImage";
import type { SitePhoto } from "@/lib/content/site";

type Props = {
  photo: SitePhoto;
  /** Tailwind aspect-ratio class for the frame, e.g. "aspect-[4/3]". */
  aspect?: string;
  sizes: string;
  priority?: boolean;
  quality?: 75 | 90;
  className?: string;
};

/** A photograph in a fixed-ratio frame with an optional caption. */
export function Figure({
  photo,
  aspect = "aspect-[4/3]",
  sizes,
  priority,
  quality,
  className = "",
}: Props) {
  return (
    <figure className={className}>
      <div className={`${aspect} overflow-hidden rounded-[3px] bg-line`}>
        <OptimisedImage
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={sizes}
          priority={priority}
          quality={quality}
          position={photo.position}
          className="h-full w-full object-cover"
        />
      </div>
      {photo.caption ? (
        <figcaption className="mt-2.5 text-[0.9375rem] leading-snug text-grey [.on-dark_&]:text-mist">
          {photo.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
