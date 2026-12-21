import { Link } from "@tanstack/react-router";

import { site } from "@/lib/content";
import { cn } from "@/lib/utils";

// When site.json › logo.image is filled in, the official logo replaces this provisional mark.
export function Logo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <Link
      to="/"
      aria-label={`${site.name}, inicio`}
      className={cn("inline-flex items-center gap-3", className)}
    >
      {site.logo.image ? (
        <img src={site.logo.image} alt={site.logo.alt} className="h-10 w-auto" />
      ) : (
        <>
          <span
            aria-hidden="true"
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-sm text-base font-extrabold tracking-tight",
              onDark ? "bg-highlight text-highlight-foreground" : "bg-primary text-highlight",
            )}
          >
            {site.shortName}
          </span>
          <span
            className={cn(
              "text-[0.8rem] leading-tight font-bold tracking-wide uppercase",
              onDark ? "text-primary-foreground" : "text-foreground",
            )}
          >
            {site.descriptor.split(" ").map((word) => (
              <span key={word} className="block">
                {word}
              </span>
            ))}
          </span>
        </>
      )}
    </Link>
  );
}
