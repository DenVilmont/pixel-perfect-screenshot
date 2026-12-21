import type { ReactNode } from "react";

import { PageHeader } from "@/components/site/Section";

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHeader eyebrow="Información legal" title={title} />
      <section className="py-16 md:py-24">
        <div className="container-page">
          <div className="grid max-w-3xl gap-10">{children}</div>
        </div>
      </section>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-extrabold">{title}</h2>
      <div className="mt-3 grid gap-3 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}
