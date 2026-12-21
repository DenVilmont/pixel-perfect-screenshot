import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase",
        onDark ? "text-primary-foreground/70" : "text-muted-foreground",
      )}
    >
      <span aria-hidden="true" className="h-0.5 w-8 bg-highlight" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  onDark = false,
  as: Tag = "h2",
  action,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  onDark?: boolean;
  as?: "h1" | "h2";
  action?: ReactNode;
}) {
  const showEyebrow =
    eyebrow && !title.toLocaleLowerCase("es").includes(eyebrow.toLocaleLowerCase("es"));
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {showEyebrow ? <Eyebrow onDark={onDark}>{eyebrow}</Eyebrow> : null}
        <Tag className={cn("text-3xl leading-tight font-extrabold md:text-4xl", showEyebrow && "mt-4")}>
          {title}
        </Tag>
        {intro ? (
          <p
            className={cn(
              "mt-4 text-lg leading-relaxed",
              onDark ? "text-primary-foreground/75" : "text-muted-foreground",
            )}
          >
            {intro}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

/** Title band at the top of the inner pages. */
export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  const showEyebrow = eyebrow.toLocaleLowerCase("es") !== title.toLocaleLowerCase("es");
  return (
    <section className="border-b bg-secondary">
      <div className="container-page py-7 md:py-12">
        {showEyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h1
          className={cn("max-w-3xl text-3xl leading-tight sm:text-4xl font-extrabold md:text-5xl", showEyebrow && "mt-4")}
        >
          {title}
        </h1>
        {intro ? (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
        ) : null}
      </div>
    </section>
  );
}
