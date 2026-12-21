import type { ReactNode } from "react";

type Props = { children: ReactNode; className?: string; width?: "wide" | "text" };

/** Page gutter and maximum width. Respects notches/safe areas on phones in landscape. */
export function Container({ children, className = "", width = "wide" }: Props) {
  const max = width === "text" ? "max-w-[46rem]" : "max-w-[80rem] 3xl:max-w-[88rem]";
  return (
    <div
      className={`mx-auto w-full ${max} pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:pl-[max(2rem,env(safe-area-inset-left))] sm:pr-[max(2rem,env(safe-area-inset-right))] lg:px-12 ${className}`}
    >
      {children}
    </div>
  );
}
