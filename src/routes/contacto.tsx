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
      <section className="py-10 md:py-14">
        <div className="container-page grid min-w-0 gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="order-2 grid min-w-0 content-start gap-10 lg:order-1">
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
          <div id="presupuesto" className="order-1 min-w-0 scroll-mt-24 rounded-md border p-4 sm:p-6 md:p-10 lg:order-2">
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
