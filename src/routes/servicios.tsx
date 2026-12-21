import { createFileRoute } from "@tanstack/react-router";

import { ContactCta } from "@/components/site/ContactCta";
import { PageHeader } from "@/components/site/Section";
import { ServicesGrid } from "@/components/site/ServicesGrid";
import { servicesContent } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: pageMeta(
      "Servicios de instalaciones eléctricas en Madrid",
      "Instalaciones en viviendas, locales, oficinas e industria, cuadros eléctricos, verificaciones, puestas a tierra, mantenimiento y boletines eléctricos (CIE).",
    ),
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageHeader eyebrow="Servicios" title={servicesContent.title} intro={servicesContent.intro} />
      <section className="py-16 md:py-24">
        <div className="container-page">
          <h2 className="sr-only">Catálogo de servicios</h2>
          <ServicesGrid />
        </div>
      </section>
      <ContactCta />
    </>
  );
}
