import { createFileRoute } from "@tanstack/react-router";

import { ContactCta } from "@/components/site/ContactCta";
import { QualificationsList } from "@/components/site/QualificationsList";
import { PageHeader, SectionHeading } from "@/components/site/Section";
import { qualificationsContent, site } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/sobre-ed")({
  head: () => ({
    meta: pageMeta(
      "Sobre ED",
      "ED es una actividad profesional independiente especializada en instalaciones eléctricas de baja tensión en Madrid.",
    ),
  }),
  component: AboutPage,
});

function AboutPage() {
  const { about } = site;
  return (
    <>
      <PageHeader eyebrow="Sobre ED" title={about.title} intro={about.lead} />

      <section className="py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-20">
          <div>
            <h2 className="text-3xl leading-tight font-extrabold">Cómo trabaja ED</h2>
            <div className="mt-6">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mb-5 text-lg leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-md border bg-border sm:grid-cols-2">
              {about.principles.map((principle) => (
                <li key={principle.title} className="bg-card p-6">
                  <span aria-hidden="true" className="block h-0.5 w-8 bg-highlight" />
                  <h3 className="mt-4 font-bold">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {principle.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={about.image}
            alt={about.imageAlt}
            width={1152}
            height={1440}
            loading="lazy"
            decoding="async"
            className="reveal aspect-[4/5] w-full rounded-md object-cover"
          />
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Cualificación"
            title={qualificationsContent.title}
            intro={qualificationsContent.intro}
          />
          <div className="mt-12">
            <QualificationsList />
          </div>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
