"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavigationItem } from "@/lib/content/site";

export function isActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop navigation links with the current page marked for sighted and screen-reader users. */
export function NavLinks({ items }: { items: NavigationItem[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex items-center gap-1 xl:gap-2">
      {items.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`relative inline-flex min-h-11 items-center px-3 text-[0.9375rem] font-medium transition-colors duration-150 xl:px-4 ${
                active ? "text-white" : "text-mist hover:text-white"
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-3 bottom-1.5 h-px bg-gold transition-opacity duration-150 xl:inset-x-4 ${
                  active ? "opacity-100" : "opacity-0"
                }`}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
