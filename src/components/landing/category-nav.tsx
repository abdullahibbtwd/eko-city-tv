"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mobileCategories, type BrandSlug } from "@/lib/landing-content";
import { cn } from "@/lib/utils";

export function CategoryNav({ activeBrand }: { activeBrand?: BrandSlug }) {
  const pathname = usePathname();

  return (
    <div className="border-hairline bg-linen/95 border-b lg:hidden">
      <nav
        aria-label="Quick categories"
        className="no-scrollbar mx-auto flex w-full max-w-[1560px] snap-x snap-mandatory items-center gap-2 overflow-x-auto px-4 py-2.5 sm:px-6"
      >
        {mobileCategories.map((category) => {
          const isBrandLink =
            category.href === "/eko" || category.href === "/city";
          const isActive = isBrandLink
            ? pathname === category.href ||
              (activeBrand && category.href === `/${activeBrand}`)
            : category.label === "All"
              ? pathname === "/"
              : false;

          return (
            <Link
              key={category.label}
              href={category.href}
              className={cn(
                "shrink-0 snap-start rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition",
                isActive
                  ? activeBrand === "city" || category.href === "/city"
                    ? "bg-city text-white shadow-xs"
                    : "bg-eko text-white shadow-xs"
                  : "border-hairline bg-canvas text-ink/80 hover:border-eko/30 hover:text-ink border",
              )}
            >
              {category.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
