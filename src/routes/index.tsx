import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, MapPin } from "lucide-react";

import { ContactCta } from "@/components/site/ContactCta";
import { ProjectCard } from "@/components/site/ProjectCard";
import { QualificationsList } from "@/components/site/QualificationsList";
import { QuoteButton } from "@/components/site/QuoteButton";
import { Eyebrow, SectionHeading } from "@/components/site/Section";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";
import {
  projects,
  projectsContent,
  qualificationsContent,
  servicesContent,
  site,
} from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta("Electricista en Madrid", site.description),
  }),
  component: Index,
});

function Index() {
  const { hero, highlights, intro, area } = site;
  const preview = projects.slice(0, 3);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-primary text-primary-foreground">
        <img
          src={hero.image}
          srcSet={hero.imageSmall ? `${hero.imageSmall} 960w, ${hero.image} 1792w` : undefined}
          sizes="100vw"
          alt={hero.imageAlt}
          width={1792}
          height={1008}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-primary/65" />
        <div className="container-page py-12 sm:py-20 md:py-28 lg:py-36">
          <div className="max-w-3xl">
            <Eyebrow onDark>{hero.eyebrow}</Eyebrow>
            <h1 className="mt-5 text-3xl leading-[1.12] min-[375px]:text-4xl font-extrabold sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
              {hero.subtitle}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row">
              <QuoteButton />
              <WhatsAppButton variant="onDark" />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="Ámbito de trabajo" className="border-b">
        <ul className="container-page grid divide-y md:grid-cols-3 md:divide-x md:divide-y-0">
          {highlights.map((item) => (
            <li key={item.title} className="py-6 md:px-8 md:py-8 md:first:pl-0 md:last:pr-0">
              <p className="text-base font-extrabold">{item.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-20">
          <div className="reveal">
            <Eyebrow>{intro.eyebrow}</Eyebrow>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold md:text-4xl">{intro.title}</h2>
            <Button asChild variant="link" className="mt-8 h-auto p-0 text-base font-bold">
              <Link to="/sobre-ed">
                Conocer ED
                <ArrowRight aria-hidden="true" />
              </Link>
            </Button>
          </div>
          <div className="reveal">
            {intro.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mb-5 text-lg leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <ul className="mt-8 grid gap-3 border-t pt-8">
              {intro.points.map((point) => (
                <li key={point} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 font-semibold">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid size-5 place-items-center rounded-sm bg-highlight text-highlight-foreground"
                  >
                    <Check className="size-3.5" strokeWidth={3} />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-14 md:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Servicios"
            title="Catálogo de servicios"
            intro={servicesContent.intro}
            action={
              <Button asChild variant="outline" size="lg">
                <Link to="/servicios">
                  Ver todos los servicios
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            }
          />
          <div className="mt-12">
            <ServicesGrid />
          </div>
        </div>
      </section>

      <section className="bg-primary py-14 text-primary-foreground md:py-20">
        <div className="container-page">
          <SectionHeading
            onDark
            eyebrow="Cualificación"
            title={qualificationsContent.title}
            intro={qualificationsContent.intro}
          />
          <div className="mt-12">
            <QualificationsList onDark />
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-page">
          <SectionHeading
            eyebrow="Proyectos"
            title="Trabajos realizados"
            intro={projectsContent.intro}
            action={
              <Button asChild variant="outline" size="lg">
                <Link to="/proyectos">
                  Ver la galería
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            }
          />
          {preview.some((project) => project.demo) ? (
            <p className="mt-8 max-w-3xl border-l-2 border-highlight pl-4 text-sm text-muted-foreground">
              {projectsContent.demoNotice}
            </p>
          ) : null}
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {preview.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-secondary py-14 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="reveal">
            <Eyebrow>Zona de actuación</Eyebrow>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold md:text-4xl">{area.primary}</h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{area.description}</p>
          </div>
          <ul className="reveal grid gap-px overflow-hidden rounded-md border bg-border">
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 bg-card p-6">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              <div>
                <p className="font-bold">Zona habitual</p>
                <p className="mt-1 text-muted-foreground">{area.primary}</p>
              </div>
            </li>
            <li className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 bg-card p-6">
              <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              <div>
                <p className="font-bold">Resto de España</p>
                <p className="mt-1 text-muted-foreground">{area.secondary}</p>
              </div>
            </li>
          </ul>
        </div>
      </section>

      <ContactCta />
    </>
  );
}
