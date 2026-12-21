import { Link } from "@tanstack/react-router";

import { site } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Logo({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <Link
      to="/"
      aria-label={`${site.name}, inicio`}
      className={cn("inline-flex shrink-0 items-center gap-2 sm:gap-3", className)}
    >
      {site.logo.image ? (
        <img
          src={site.logo.image}
          alt={site.logo.alt}
          width={480}
          height={236}
          className={cn("h-9 w-auto shrink-0 object-contain sm:h-11", onDark && "rounded-sm bg-white p-1")}
        />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-sm text-base font-extrabold tracking-tight",
            onDark ? "bg-highlight text-highlight-foreground" : "bg-primary text-highlight",
          )}
        >
          {site.shortName}
        </span>
      )}
      <span
        aria-hidden="true"
        className={cn(
          "text-xs leading-tight sm:text-[0.8rem] font-bold tracking-wide uppercase",
          onDark ? "text-primary-foreground" : "text-foreground",
        )}
      >
        {site.descriptor.split(" ").map((word) => (
          <span key={word} className="block">
            {word}
          </span>
        ))}
      </span>
    </Link>
  );
}
