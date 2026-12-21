import { createFileRoute } from "@tanstack/react-router";

import { Announcements } from "@/components/site/Announcements";
import { ContactDetails } from "@/components/site/ContactDetails";
import { QuoteForm } from "@/components/site/QuoteForm";
import { ScheduleTable } from "@/components/site/ScheduleTable";
import { PageHeader } from "@/components/site/Section";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { whatsappHref } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: pageMeta(
      "Contacto y solicitud de presupuesto",
      "Solicita presupuesto para tu instalación eléctrica en Madrid y la Comunidad de Madrid. Teléfono, WhatsApp, correo electrónico y horario de atención.",
    ),
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contacto"
        title="Contacto"
        intro="Explica qué instalación necesitas y recibirás una valoración técnica y un presupuesto."
      />
      <section className="py-16 md:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="grid content-start gap-12">
            <div>
              <h2 className="mb-6 text-2xl font-extrabold">Datos de contacto</h2>
              <ContactDetails />
              {whatsappHref ? <WhatsAppButton className="mt-8" /> : null}
            </div>
            <div>
              <h2 className="mb-4 text-2xl font-extrabold">Horario de atención</h2>
              <div className="mb-4 empty:hidden">
                <Announcements variant="card" />
              </div>
              <ScheduleTable />
            </div>
          </div>
          <div id="presupuesto" className="scroll-mt-28 rounded-md border p-6 md:p-10">
            <h2 className="text-2xl font-extrabold">Solicitar presupuesto</h2>
            <p className="mt-2 mb-8 text-muted-foreground">
              Indica el tipo de trabajo y los datos básicos de la instalación.
            </p>
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
