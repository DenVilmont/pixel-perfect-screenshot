import { ContactDetails } from "@/components/site/ContactDetails";
import { QuoteButton } from "@/components/site/QuoteButton";
import { Eyebrow } from "@/components/site/Section";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";

export function ContactCta() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-page">
        <div className="reveal grid gap-12 rounded-md bg-primary p-8 text-primary-foreground md:p-14 lg:grid-cols-2">
          <div>
            <Eyebrow onDark>Contacto</Eyebrow>
            <h2 className="mt-4 text-3xl leading-tight font-extrabold md:text-4xl">
              Cuéntanos qué instalación necesitas
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-primary-foreground/75">
              Describe el trabajo y recibirás una valoración técnica y un presupuesto detallado.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <QuoteButton />
              <WhatsAppButton variant="onDark" />
            </div>
          </div>
          <ContactDetails onDark />
        </div>
      </div>
    </section>
  );
}
