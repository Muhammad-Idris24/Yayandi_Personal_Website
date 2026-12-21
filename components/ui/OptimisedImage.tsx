import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Tells the browser how wide the image is at each breakpoint so it downloads the right size. */
  sizes: string;
  priority?: boolean;
  className?: string;
  /** CSS object-position, for controlling the crop inside a fixed frame. */
  position?: string;
  /** 75 (default) or 90. Both values must be listed in next.config.ts → images.qualities. */
  quality?: 75 | 90;
};

/** next/image wrapper: always sized (no layout shift), lazy by default, decorative when alt is empty. */
export function OptimisedImage({
  src,
  alt,
  width,
  height,
  sizes,
  priority,
  className,
  position,
  quality,
}: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
