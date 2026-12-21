import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "outline-light" | "outline-dark";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-[3px] px-6 py-3 text-base font-medium leading-tight transition-colors duration-150";

const variants: Record<Variant, string> = {
  primary: "bg-forest text-white hover:bg-forest-deep",
  // For Deep Ash backgrounds.
  "outline-light": "border border-white/45 text-white hover:border-white hover:bg-white/10",
  // For light backgrounds.
  "outline-dark": "border border-ink/35 text-ink hover:border-ink hover:bg-ink/5",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

/** A link styled as a button. Internal paths use client-side navigation; others open normally. */
export function Button({ href, children, variant = "primary", className = "" }: Props) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
