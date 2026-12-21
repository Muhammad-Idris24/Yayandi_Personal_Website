import Link from "next/link";
import type { ReactNode } from "react";

type Props = { href: string; children: ReactNode; className?: string };

/** Inline text link. External links open in a new tab with safe rel attributes and a visible cue. */
export function TextLink({ href, children, className = "" }: Props) {
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={`link ${className}`}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("mailto:")) {
    return (
      <a href={href} className={`link ${className}`}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`link ${className}`}>
      {children}
      <ExternalIcon />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

export function ExternalIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      className="ml-1 inline-block size-[0.8em] -translate-y-px"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 3h8v8M13 3 3.5 12.5" />
    </svg>
  );
}
