import Image from "next/image";

/**
 * The symbol from Yayandi's logo, for dark backgrounds: the green shapes are white, because the
 * brand green is hard to see on Deep Ash. Use /brand/logo-mark.svg on light backgrounds.
 * Decorative: the name is in the label of the header link and in the footer copyright line.
 */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/brand/logo-mark-reversed.svg"
      alt=""
      width={1548}
      height={1053}
      unoptimized
      loading="eager"
      className={`w-auto shrink-0 ${className}`}
    />
  );
}
